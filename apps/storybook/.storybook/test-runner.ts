import { existsSync, readFileSync } from "node:fs";
import { platform } from "node:os";
import { join } from "node:path";

import { getStoryContext, type TestRunnerConfig, waitForPageReady } from "@storybook/test-runner";
import { checkA11y, configureAxe, injectAxe } from "axe-playwright";
import { toMatchImageSnapshot } from "jest-image-snapshot";

/**
 * Every story, in dark then in light: an axe audit (a violation fails the run, as `a11y.test: "error"` asks) and a
 * screenshot compared with the committed one (0.1 % of the pixels may differ). Baselines are per platform, because
 * fonts and anti-aliasing differ between macOS and the Linux CI.
 *
 * A story that opens something in a portal (dialog, sheet, popover, menu, tooltip, toasts) renders it outside
 * `#storybook-root`: it sets `parameters.capture = "viewport"`, and the audit (without the layout's "region" rule) and the screenshot cover
 * the whole page.
 */
const SCREENSHOTS = join(process.cwd(), "__screenshots__", platform());
/**
 * The stories never touch the network (krizaka-ui#115 follow-up: a poster from www.krizaka.com that did not arrive in
 * time made a native story 88 % different on CI). A request to another host is answered from `fixtures/<host>/<path>`
 * when the file exists (the tour's posters and clips, copied from krizaka.com), and refused otherwise — the example
 * hosts (`example.com`, `api.example.com`…) are unreachable on purpose. A refused krizaka.com asset fails the story:
 * add its fixture. The guard is for every host: a story that asks for anything else than a fixture or a reserved
 * example name fails (krizaka-ui "primitives-retrotv" flake: posters and clips from the CDN, with no fixture).
 */
const FIXTURES = join(process.cwd(), "fixtures");
// Reserved names (RFC 2606/6761) that can never resolve: a story may name them as a stand-in, and they are refused.
const UNREACHABLE = /(^|\.)(example(\.(com|org|net))?|test|invalid|localhost)$/;
// Requests the stories already made before this guard, refused as before (fixtures/outbound-baseline.json: it only goes down).
const BASELINE = new Set<string>((JSON.parse(readFileSync(join(FIXTURES, "outbound-baseline.json"), "utf8")) as { urls: string[] }).urls);
const routed = new WeakSet<object>();
const missing: string[] = [];
// The viewport every story starts from: a failed story must not leave the next one at a phone's width.
let startViewport: { width: number; height: number } | null = null;
const THEMES = ["dark", "light"] as const;
// Flake policy (krizaka/.github#423): a flaky screenshot is quarantined with an issue, never rerun in silence. Only the
// screenshot comparison is skipped (the axe audit still runs). Capped: a second entry fails the run.
const QUARANTINE = [
  { id: "primitives-retrotv--playlist-channel", theme: "dark", issue: "krizaka-ui#878", reason: "poster/timer paint differs between runs (65 698 B vs 79 291 B baseline)" },
] as const;
const QUARANTINE_MAX = 1;

type Page = Parameters<NonNullable<TestRunnerConfig["postVisit"]>>[0];
type Story = Awaited<ReturnType<typeof getStoryContext>>;

/**
 * `parameters.noOverflow`: nothing of the page sticks out sideways at this width (a bar whose labels are too long).
 */
async function checkNoOverflow(page: Page, story: Story) {
  if (!story.parameters?.noOverflow) return;
  const out = await page.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const bad = [...document.querySelectorAll<HTMLElement>("a,button")]
      .filter((el) => el.getClientRects().length > 0 && el.getBoundingClientRect().right > w + 0.5)
      .map((el) => el.textContent?.trim() ?? "");
    return { pageOverflow: document.documentElement.scrollWidth > w, bad };
  });
  expect(out).toEqual({ pageOverflow: false, bad: [] });
}

/**
 * `parameters.maxHeight`: a section is at most so high at this width (a layout budget: ADR-007's compact price board).
 */
async function checkMaxHeight(page: Page, story: Story) {
  if (!story.parameters?.maxHeight) return;
  const { selector, px } = story.parameters.maxHeight as { selector: string; px: number };
  await page.waitForFunction((sel: string) => document.querySelector(sel) !== null, selector);
  const height = await page.evaluate((sel: string) => document.querySelector(sel)!.getBoundingClientRect().height, selector);
  expect({ selector, height: Math.ceil(height), within: Math.ceil(height) <= px }).toEqual({ selector, height: Math.ceil(height), within: true });
}

/**
 * `parameters.contain`: nothing sticks out of its room (krizaka-ui#753). Every element lies inside the horizontal
 * bounds of the story, and inside the room of the grid, columns or pane it belongs to (`[data-columns]`,
 * `[data-layout]`, `[data-panes]`), unless a scrolling or clipping ancestor holds it — the same containment rule as
 * the site's page audit (`crawl-check`), at the width of the story. It reads the layout, so it holds at 200 % text
 * and in right-to-left as in the default.
 */
async function checkContain(page: Page, story: Story) {
  if (!story.parameters?.contain) return;
  const out = await page.evaluate(() => {
    const root = document.querySelector<HTMLElement>("#storybook-root");
    if (!root) return { bad: ["no #storybook-root"] };
    const holds = (el: Element) => {
      for (let p = el.parentElement; p && p !== root.parentElement; p = p.parentElement) {
        if (/(hidden|auto|scroll|clip)/.test(getComputedStyle(p).overflowX)) return true;
      }
      return false;
    };
    const rooms = [root, ...root.querySelectorAll<HTMLElement>("[data-columns],[data-layout],[data-panes]")];
    const bad: string[] = [];
    for (const room of rooms) {
      const box = room.getBoundingClientRect();
      for (const el of room.querySelectorAll<HTMLElement>("*")) {
        if (el.getClientRects().length === 0 || holds(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.left < box.left - 1 || r.right > box.right + 1)) bad.push(`${el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 24)}" ${Math.round(r.left)}–${Math.round(r.right)} outside ${Math.round(box.left)}–${Math.round(box.right)}`);
      }
    }
    return { bad: [...new Set(bad)].slice(0, 8) };
  });
  expect(out).toEqual({ bad: [] });
}

/**
 * A visual run is deterministic: the on-screen display of a player (RetroTv's bar, shown by the pointer, focus or a
 * 2.5 s timer) is pinned at its resting state, reduced motion is set by the runner's context, and nothing leaves the
 * machine (fixtures above). The video's frame/poster paint is decoder- and timing-bound (the same story drew its poster in
 * the baselines run and a black glass in CI, krizaka-ui#875): the screen is captured as its glass, the picture is not compared.
 */
async function pinPlayerChrome(page: Page) {
  await page.addStyleTag({ content: ".kz-rtv-bar{opacity:0!important;transition:none!important}.kz-rtv video{opacity:0!important}" });
}

/**
 * A video's poster is not an <img>: it paints when the browser has decoded it, after the checks on the pictures. Load it the same
 * way, then let two frames paint it (the RetroTv screens were black on a loaded runner, krizaka-ui#875).
 */
async function decodePosters(page: Page) {
  await page.evaluate(async () => {
    const posters = [...document.querySelectorAll<HTMLVideoElement>("video[poster]")].filter((v) => v.getClientRects().length > 0).map((v) => v.poster);
    await Promise.all(posters.map((src) => { const img = new Image(); img.src = src; return img.decode().catch(() => undefined); }));
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

/** A story-and-theme listed in QUARANTINE has its screenshot comparison skipped (capped at one entry). */
function isQuarantined(storyId: string, theme: (typeof THEMES)[number]): boolean {
  if (QUARANTINE.length > QUARANTINE_MAX) throw new Error(`Quarantine is capped at ${QUARANTINE_MAX} story: fix a flake, do not list it.`);
  return QUARANTINE.some((q) => q.id === storyId && q.theme === theme);
}

/** One theme of a story: the axe audit, the pictures decoded, then the screenshot compared with its baseline. */
async function auditTheme(page: Page, story: Story, context: { id: string }, theme: (typeof THEMES)[number], viewport: boolean) {
  await page.evaluate((light) => document.documentElement.classList.toggle("light", light), theme === "light");
  // The native frame follows `html.light` through a MutationObserver and a React state: let it re-render.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  // A canvas or ECharts chart re-reads its colours after a theme switch (a MutationObserver, then its own frame).
  if (await page.locator("[data-kzc] .kzc-host").count()) await page.waitForTimeout(250);
  await waitForPageReady(page);
  if (story.parameters?.a11y?.test !== "off" && !story.parameters?.a11y?.disable) {
    // A page-level audit: "region" (all content inside landmarks) belongs to the app's layout, not to a portal.
    const rules = [...(story.parameters?.a11y?.config?.rules ?? []), ...(viewport ? [{ id: "region", enabled: false }] : [])];
    await configureAxe(page, { rules });
    await checkA11y(page, viewport ? "body" : "#storybook-root", {
      detailedReport: true,
      detailedReportOptions: { html: true },
      verbose: false,
      axeOptions: story.parameters?.a11y?.options,
    });
  }
  // Remote pictures (a poster, a filmstrip) are in the screenshot only once loaded and decoded; a lazy picture that is
  // not displayed (a mosaic's hidden tiles) never loads and is not in the screenshot: not waited for.
  await page
    .waitForFunction(() => [...document.images].every((img) => img.complete || img.getClientRects().length === 0), undefined, { timeout: 15_000 })
    .catch(() => undefined);
  await page.evaluate(() => Promise.all([...document.images].filter((img) => img.getClientRects().length > 0).map((img) => img.decode().catch(() => undefined))));
  await decodePosters(page);
  // A video with a source that preloads its metadata shows its length once it has it: wait for it, as for the pictures.
  await page
    .waitForFunction(() => [...document.querySelectorAll("video")].every((v) => !v.currentSrc || v.preload === "none" || v.readyState >= 1 || v.error), undefined, { timeout: 15_000 })
    .catch(() => undefined);
  // A story whose picture depends on a media decoder (a video frame) is audited but not screenshot-compared:
  // `parameters: { screenshot: false }`, with the reason beside it — exceptional, reviewed.
  if (story.parameters?.screenshot === false) return;
  if (isQuarantined(context.id, theme)) return;
  const image = viewport
    ? await page.screenshot({ animations: "disabled" })
    : await page.locator("#storybook-root").screenshot({ animations: "disabled" });
  expect(image).toMatchImageSnapshot({
    customSnapshotsDir: SCREENSHOTS,
    customSnapshotIdentifier: `${context.id}--${theme}`,
    failureThreshold: 0.001,
    failureThresholdType: "percent",
    customDiffDir: join(process.cwd(), "__screenshots__", "__diff__"),
  });
}

/** krizaka-ui#393: the quiet hover of a card or a button. */
async function checkQuietHover(page: Page) {
  // krizaka-ui#393 — the quiet hover: a card or a button under a real pointer does not move (its transform, translate
  // and scale are the same as at rest — a control may be centred by a translate) and no light layer appears.
  const target = page.locator("#storybook-root :is(.kz-block-card, .kz-glow, button[data-variant])").first();
  if ((await target.count()) && (await target.isVisible())) {
    const read = () =>
      target.evaluate((el) => {
        const s = getComputedStyle(el);
        return {
          transform: s.transform,
          translate: s.translate,
          scale: s.scale,
          light: el.classList.contains("kz-block-card") ? getComputedStyle(el, "::after").content : "none",
          pointer: el.style.getPropertyValue("--kz-pointer-x") || el.style.getPropertyValue("--kz-glow-x"),
        };
      });
    const rest = await read();
    await target.hover({ timeout: 2_000 }).catch(() => undefined);
    await page.waitForTimeout(200);
    expect(await read()).toEqual({ ...rest, light: "none", pointer: "" });
    await page.mouse.move(0, 0);
  }
}

type PlayWatch = Window & { __kzPlayErrors?: string[]; __kzPlayWatched?: boolean };

/**
 * The runner does not fail a story whose `play` threw (Storybook 10 emits `playFunctionThrewException` and the story
 * still renders): every `play` passed in CI whatever it asserted (krizaka-internal#7385). The errors are collected
 * from the story's channel and checked in postVisit.
 */
async function watchPlay(page: Page) {
  await page.evaluate(() => {
    const win = globalThis as unknown as PlayWatch & { __STORYBOOK_ADDONS_CHANNEL__?: { on: (event: string, listener: (error: { message?: string }) => void) => void } };
    win.__kzPlayErrors = [];
    const channel = win.__STORYBOOK_ADDONS_CHANNEL__;
    if (win.__kzPlayWatched || !channel) return;
    win.__kzPlayWatched = true;
    channel.on("playFunctionThrewException", (error) => win.__kzPlayErrors?.push(error.message ?? String(error)));
  });
}

async function playErrors(page: Page): Promise<string[]> {
  return page.evaluate(() => (globalThis as unknown as PlayWatch).__kzPlayErrors ?? []);
}

/** `parameters.viewportWidth` (a tablet's 768, a laptop's 1440), or a phone's 390 for `parameters.phone`. */
function storyWidth(story: Story): number | undefined {
  return story.parameters?.viewportWidth ?? (story.parameters?.phone ? 390 : undefined);
}
/** `parameters.viewportHeight`: a short phone's 740, for a story that says what is on the first screen. A phone's 844 otherwise. */
const storyHeight = (story: Story): number => story.parameters?.viewportHeight ?? 844;

const config: TestRunnerConfig = {
  setup() {
    expect.extend({ toMatchImageSnapshot });
  },
  async preVisit(page, context) {
    startViewport ??= page.viewportSize();
    // A story with its own width is drawn and played at it: a `play` that measures a layout measures it at the width
    // it names (krizaka-internal#7385), not at the runner's default.
    const story = await getStoryContext(page, context);
    const width = storyWidth(story);
    if (startViewport) await page.setViewportSize(width ? { width, height: storyHeight(story) } : startViewport);
    // Every story starts in dark: the previous story's light pass must not leak into the next one (the page is reused,
    // and the native frame reads `html.light` when it mounts).
    await page.evaluate(() => document.documentElement.classList.remove("light"));
    if (!routed.has(page)) {
      routed.add(page);
      await page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) => {
        const url = new URL(route.request().url());
        const file = join(FIXTURES, url.host, decodeURIComponent(url.pathname));
        if (existsSync(file)) return route.fulfill({ path: file });
        if (!UNREACHABLE.test(url.hostname) && !BASELINE.has(url.href)) missing.push(url.href);
        return route.abort("blockedbyclient");
      });
    }
    missing.length = 0;
    // The pointer left by the previous story must not hover this one (a RetroTv's control bar shows under it, then a
    // 2.5 s timer hides it): park it in a corner and drop the focus; the bar's resting state is pinned in postVisit.
    await page.mouse.move(0, 0);
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur?.());
    await injectAxe(page);
    await watchPlay(page);
  },
  async postVisit(page, context) {
    const story = await getStoryContext(page, context);
    expect({ playErrors: await playErrors(page) }).toEqual({ playErrors: [] });
    // A first-party asset without its fixture in apps/storybook/fixtures.
    expect({ missingFixtures: missing }).toEqual({ missingFixtures: [] });
    const viewport = story.parameters?.capture === "viewport";
    // A template's phone story (`parameters.phone`): the page is laid out and captured at a phone's width, then the
    // viewport is put back for the next story.
    const before = page.viewportSize();
    const width = storyWidth(story);
    if (width) {
      await page.setViewportSize({ width, height: storyHeight(story) });
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    }
    await checkNoOverflow(page, story);
    await checkMaxHeight(page, story);
    await checkContain(page, story);
    await pinPlayerChrome(page);
    // @krizaka/charts: an ECharts engine and the world's countries load lazily (`data-pending` until drawn).
    await page.waitForFunction(() => !document.querySelector("[data-pending]"), undefined, { timeout: 15_000 });
    // A RetroTv's playlist screen is a lazy chunk behind `Suspense fallback={null}`: on a loaded runner the glass was
    // photographed before its layers mounted (krizaka-ui#878, dark then light). Scoped to the RetroTv playlist stories (the others have no lazy screen; a global wait broke ShopComposer).
    if (context.id.startsWith("primitives-retrotv--playlist")) {
      await page.waitForFunction(() => !document.querySelector(".kz-rtv") || document.querySelector(".kz-rtv-layer") !== null, undefined, { timeout: 15_000 });
    }
    for (const theme of THEMES) await auditTheme(page, story, context, theme, viewport);
    await checkQuietHover(page);
    // Requests made while the screenshots were taken (a lazy clip, a late picture) count too.
    expect({ missingFixtures: missing }).toEqual({ missingFixtures: [] });
    if (width && before) await page.setViewportSize(before);
  },
};

export default config;
