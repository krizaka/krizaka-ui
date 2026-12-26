import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import BulletinBanner from "../../registry/examples/shop/bulletin-banner";
import BulletinBoard from "../../registry/examples/shop/bulletin-board";
import Faq from "../../registry/examples/shop/faq";
import Policies from "../../registry/examples/shop/policies";
import PoliciesSteps from "../../registry/examples/shop/policies-steps";
import ReviewsQuote from "../../registry/examples/shop/reviews-quote";
import ReviewsStrip from "../../registry/examples/shop/reviews-strip";
import ReviewsSummaryCards from "../../registry/examples/shop/reviews-summary-cards";
import SocialFacade from "../../registry/examples/shop/social-facade";
import SocialLinks from "../../registry/examples/shop/social-links";
import StoryOwner from "../../registry/examples/shop/story-owner";
import StoryQuote from "../../registry/examples/shop/story-quote";
import TeamCards from "../../registry/examples/shop/team-cards";
import TeamRow from "../../registry/examples/shop/team-row";
import VideoShorts from "../../registry/examples/shop/video-shorts";
import VideoTv from "../../registry/examples/shop/video-tv";
import VisitAreas from "../../registry/examples/shop/visit-areas";
import VisitCard from "../../registry/examples/shop/visit-card";
import VisitMap from "../../registry/examples/shop/visit-map";
import VisitSplit from "../../registry/examples/shop/visit-split";
import { expectInScreen, expectOneRow, expectRingInSight, expectThumbTargets } from "../test/measures";

/** Shop page, the rest of the catalogue (U2). Each story renders a named example of the registry. */
const meta = { title: "Primitives/ShopSections", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const VideoTv_: Story = { name: "Video · tv", render: () => <VideoTv />, parameters: { screenshot: false } };
export const VideoShorts_: Story = { name: "Video · shorts", render: () => <VideoShorts />, parameters: { screenshot: false } };
export const ReviewsSummaryCards_: Story = { name: "Reviews · score and cards", render: () => <ReviewsSummaryCards /> };
export const ReviewsQuote_: Story = { name: "Reviews · quote", render: () => <ReviewsQuote /> };
export const ReviewsStrip_: Story = { name: "Reviews · strip", render: () => <ReviewsStrip /> };
export const BulletinBoard_: Story = { name: "Bulletin · board", render: () => <BulletinBoard /> };
export const BulletinBanner_: Story = { name: "Bulletin · banner", render: () => <BulletinBanner /> };
export const TeamRow_: Story = { name: "Team · row", render: () => <TeamRow /> };
export const TeamCards_: Story = { name: "Team · cards", render: () => <TeamCards /> };
export const VisitCard_: Story = { name: "Visit · card", render: () => <VisitCard /> };
export const VisitMap_: Story = { name: "Visit · map", render: () => <VisitMap />, parameters: { screenshot: false } };
export const VisitSplit_: Story = { name: "Visit · split", render: () => <VisitSplit />, parameters: { screenshot: false } };
export const StoryQuote_: Story = { name: "Story · quote", render: () => <StoryQuote /> };
export const StoryOwner_: Story = { name: "Story · owner", render: () => <StoryOwner /> };
export const SocialLinks_: Story = { name: "Social · links", render: () => <SocialLinks /> };
export const SocialFacade_: Story = { name: "Social · facade", render: () => <SocialFacade /> };
export const Faq_: Story = { name: "Questions", render: () => <Faq /> };
export const Policies_: Story = { name: "Policies", render: () => <Policies /> };
export const VisitMapPhone: Story = { name: "Visit · map (phone)", render: () => <VisitMap />, parameters: { phone: true, noOverflow: true } };

/** On a phone: the names, one button, and no map (krizaka-internal#7387). */
export const VisitAreasPhone: Story = {
  name: "Visit · the areas in words (phone)",
  render: () => <VisitAreas />,
  parameters: { phone: true, noOverflow: true },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(390);
    const canvas = within(canvasElement);
    const names = within(canvas.getByRole("list", { name: "Quartiers desservis" })).getAllByRole("listitem");
    await expect(names).toHaveLength(3);
    await expectInScreen(names);
    await expectThumbTargets(canvas.getAllByRole("button"));
    await expect(canvas.getAllByRole("button")).toHaveLength(1);
    await expect(canvasElement.querySelector("[data-map-frame]")!.getBoundingClientRect().height).toBe(0);
    await expect(canvasElement.querySelector("[data-live]")).toBeNull();
  },
};
/** The keyboard opens the map: the focus goes to it, and its ring is seen whole around the frame that clips the map (WCAG 2.4.7). */
export const VisitAreasKeyboard: Story = {
  name: "Visit · the map opened by the keyboard (phone)",
  render: () => <VisitAreas />,
  parameters: { phone: true, noOverflow: true, screenshot: false },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Voir la carte" });
    const frame = canvasElement.querySelector("[data-map-frame]")!;
    await expect(getComputedStyle(frame).outlineStyle).toBe("none");
    await userEvent.tab();
    await expect(document.activeElement).toBe(button);
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(document.activeElement).toBe(frame.querySelector("section")), { timeout: 10000 });
    await expect(document.activeElement!.matches(":focus-visible")).toBe(true);
    await expectRingInSight(frame);
  },
};
/** From 40 rem: a small map of the areas is there at once, 320 × 240 px at most, beside the names in words, and the button is gone (krizaka-internal#8240). */
const smallMap = (width: number): Story["play"] => async ({ canvasElement }) => {
  await expect(window.innerWidth).toBe(width);
  const shown = canvasElement.querySelector("[data-map-frame]")!;
  await expectOneRow(within(canvasElement).getByRole("list", { name: "Quartiers desservis" }), shown);
  const frame = shown.getBoundingClientRect();
  await expect(frame.height).toBeGreaterThan(0);
  await expect(frame.height).toBeLessThanOrEqual(240);
  await expect(frame.width).toBeLessThanOrEqual(320);
  await expect(within(canvasElement).queryByRole("button", { name: "Voir la carte" })).toBeNull();
  await within(canvasElement).findByRole("region", { name: "Carte des secteurs desservis (Saint-Henri, Griffintown et Pointe-Saint-Charles)" }, { timeout: 10_000 });
};
// The tiles come from the CDN: the map itself is not screenshot-compared, its frame is measured.
export const VisitAreasTablet: Story = { name: "Visit · the areas in words (tablet)", render: () => <VisitAreas />, parameters: { viewportWidth: 768, screenshot: false }, play: smallMap(768) };
export const VisitAreasLaptop: Story = { name: "Visit · the areas in words (laptop)", render: () => <VisitAreas />, parameters: { viewportWidth: 1440, screenshot: false }, play: smallMap(1440) };
/**
 * Without an engine, in the widest frame a phone's map has (more than 384 px, under 40 rem): the drawing keeps its own ratio, so
 * each name is on its circle (krizaka-internal#8240).
 */
export const VisitAreasStill: Story = {
  name: "Visit · the areas without an engine (600 px)",
  beforeEach: () => {
    const { getContext } = HTMLCanvasElement.prototype;
    HTMLCanvasElement.prototype.getContext = () => null;
    return () => {
      HTMLCanvasElement.prototype.getContext = getContext;
    };
  },
  render: () => <VisitAreas />,
  parameters: { viewportWidth: 600, noOverflow: true, screenshot: false },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(600);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Voir la carte" }));
    const frame = canvasElement.querySelector("[data-map-frame]")!;
    await waitFor(() => expect(frame.querySelectorAll("path")).toHaveLength(3), { timeout: 10_000 });
    await expect(frame.getBoundingClientRect().width).toBeGreaterThan(384);
    const middle = (el: Element) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      return [left + width / 2, top + height / 2] as const;
    };
    const names = [...frame.querySelectorAll("svg ~ span")];
    await expect(names).toHaveLength(3);
    for (const [i, circle] of [...frame.querySelectorAll("path")].entries()) {
      const [[x, y], [nameX, nameY]] = [middle(circle), middle(names[i]!)];
      await expect(Math.abs(x - nameX)).toBeLessThanOrEqual(2);
      await expect(Math.abs(y - nameY)).toBeLessThanOrEqual(2);
    }
  },
};
/** The steps and the rules: one under the other on a phone, side by side from 40 rem, nothing sticking out (krizaka-internal#8247). */
const stepsAndRules = (width: number, sideBySide: boolean): Story["play"] => async ({ canvasElement }) => {
  await expect(window.innerWidth).toBe(width);
  const [steps, rules] = [canvasElement.querySelector("ol")!, canvasElement.querySelector("dl")!];
  await expectInScreen(canvasElement.querySelectorAll("ol, ol *, dl, dl *"));
  if (sideBySide) {
    await expectOneRow(steps, rules);
  } else {
    await expect(rules.getBoundingClientRect().top).toBeGreaterThanOrEqual(steps.getBoundingClientRect().bottom);
  }
};
export const PoliciesStepsPhone: Story = { name: "Policies · steps (phone)", render: () => <PoliciesSteps />, parameters: { phone: true, noOverflow: true }, play: stepsAndRules(390, false) };
export const PoliciesStepsLaptop: Story = { name: "Policies · steps (laptop)", render: () => <PoliciesSteps />, parameters: { viewportWidth: 1440 }, play: stepsAndRules(1440, true) };
export const ReviewsSummaryCardsPhone: Story = { name: "Reviews · score and cards (phone)", render: () => <ReviewsSummaryCards />, parameters: { phone: true, noOverflow: true } };
export const FaqPhone: Story = { name: "Questions (phone)", render: () => <Faq />, parameters: { phone: true, noOverflow: true } };
export const BulletinBoardPhone: Story = { name: "Bulletin · board (phone)", render: () => <BulletinBoard />, parameters: { phone: true, noOverflow: true } };
