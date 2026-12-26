import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import AdminExample from "../../registry/examples/app-frame/admin";
import AppExample from "../../registry/examples/app-frame/app";
import HelpExample from "../../registry/examples/app-frame/help";
import TouchExample from "../../registry/examples/app-frame/touch";
import { Button } from "../button";

/** App frame — the one signed-in frame. Each story renders a named example; the phone story is the tab bar. */
const meta = { title: "Layouts/AppFrame", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const App: Story = { render: () => <AppExample /> };
/** The same frame on a phone (390 × 844): the rail is the tab bar, the top bar carries the mark and the account. */
export const AppPhone: Story = { render: () => <AppExample />, parameters: { phone: true } };
export const Admin: Story = { render: () => <AdminExample /> };
export const AdminPhone: Story = { render: () => <AdminExample />, parameters: { phone: true } };
/** `touchTargets`: every control of the frame at 44 x 44 px or more. */
export const TouchTargets: Story = { render: () => <TouchExample /> };
export const TouchTargetsPhone: Story = { render: () => <TouchExample />, parameters: { phone: true } };
/** `help`: « ? Aide » in the top bar from 1024 px, the same link in the account menu. */
export const Help: Story = { render: () => <HelpExample /> };
/** What a person sees of the name in the bar. */
function shown(word: HTMLElement): "whole" | "cut" | "absent" {
  if (word.getBoundingClientRect().top >= word.parentElement!.getBoundingClientRect().bottom) {
    return "absent";
  }
  return word.scrollWidth > word.clientWidth ? "cut" : "whole";
}

/** `name`: what the width leaves of it, said only where the letters of any font give the same answer. `floor`: the least side of the links, the 44 px of `touchTargets`; 0 for a frame without it. */
type Bar = { name?: "whole" | "absent"; floor?: number };

/** The bar on a phone: every control whole and on screen, the product's name whole or absent (never cut), the mark always whole. */
async function expectBar(canvasElement: HTMLElement, { name, floor = 44 }: Bar = {}) {
  const banner = within(canvasElement).getByRole("banner");
  const bar = within(banner);
  const home = bar.getByRole("link", { name: "Folioviv" });
  for (const link of [bar.getByRole("link", { name: "Aide (nouvel onglet)" }), home]) {
    const { width, height } = link.getBoundingClientRect();
    await expect(Math.min(width, height)).toBeGreaterThanOrEqual(floor);
  }
  const word = shown(within(home).getByText("Folioviv"));
  await expect(word).not.toBe("cut");
  if (name) {
    await expect(word).toBe(name);
  }
  const mark = home.querySelector("[data-brand-mark]")!.getBoundingClientRect();
  await expect(home.getBoundingClientRect().right).toBeGreaterThanOrEqual(mark.right);
  const edges = [...banner.querySelectorAll("a, button, [data-slot=chips] > *")].map((el) => el.getBoundingClientRect());
  await expect(edges.every((edge, at) => at === 0 || edge.left >= edges[at - 1]!.right)).toBe(true);
}

const phone = (viewportWidth: number) => ({ viewportWidth, noOverflow: true });
const NO_CHIP = { chips: null };

/** 360 px with a chip, the search, « ? » and a primary action: the name has no room, so the mark stands alone. */
export const HelpPhone360: Story = {
  render: () => <HelpExample />,
  parameters: phone(360),
  play: ({ canvasElement }) => expectBar(canvasElement, { name: "absent" }),
};
/** 390 px is the edge: a few pixels of the font decide between whole and absent. */
export const HelpPhone390: Story = {
  render: () => <HelpExample />,
  parameters: phone(390),
  play: ({ canvasElement }) => expectBar(canvasElement),
};
/** The same bar with no chip, as in production: the name keeps its place. */
export const HelpPhone360NoChip: Story = {
  render: () => <HelpExample {...NO_CHIP} />,
  parameters: phone(360),
  play: ({ canvasElement }) => expectBar(canvasElement, { name: "whole" }),
};
export const HelpPhone390NoChip: Story = {
  render: () => <HelpExample {...NO_CHIP} />,
  parameters: phone(390),
  play: ({ canvasElement }) => expectBar(canvasElement, { name: "whole" }),
};
const Plus = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const ShopSwitcher = () => (
  <Button variant="ghost" size="sm" className="max-w-28">
    <span className="truncate">Toilettage Saint-Henri</span>
  </Button>
);
/** A chip that holds a name a person chose (a shop's switcher), with an icon as the action: the chip keeps its own ellipsis and its room. */
export const ShopChipPhone360: Story = {
  render: () => <HelpExample chips={<ShopSwitcher />} primary={<Button size="sm" aria-label="Nouvelle facture"><Plus /></Button>} touchTargets={false} />,
  parameters: phone(360),
  play: ({ canvasElement }) => expectBar(canvasElement, { name: "absent", floor: 0 }),
};
/** A primary action too long for a phone is cut with an ellipsis: the bar never pushes the account off the screen. */
export const LongActionPhone360: Story = {
  render: () => <HelpExample primary={<Button size="sm">Vérifier un document</Button>} />,
  parameters: phone(360),
  play: async ({ canvasElement }) => {
    await expectBar(canvasElement, { name: "absent" });
    const action = within(canvasElement).getByRole("button", { name: "Vérifier un document" });
    await expect(action.scrollWidth).toBeGreaterThan(action.clientWidth);
    await expect(getComputedStyle(action).textOverflow).toBe("ellipsis");
  },
};
