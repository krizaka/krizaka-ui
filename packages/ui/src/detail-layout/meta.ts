import type { ComponentMeta } from "../meta";

export const meta = {
  title: "Detail layout",
  summary: "One object's page: the way back, its media, name, status, facts and actions, its tabs, the content and a side panel that goes under the content on a phone.",
  status: "beta",
  category: "layouts",
  domain: "navigation-shell",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A phone shows one object per screen, under its header.", use: "screen" }, desktop: "web" },
  whenToUse: ["A video, a job, an account, a pack, an order.", "Any object reached from a list."],
  whenNotToUse: [
    { when: "For a list and its item side by side.", use: "split-view" },
    { when: "For a screen of figures.", use: "dashboard-layout" },
  ],
  bestPractices: ["The status beside the name, in words (a Badge), not only a colour.", "Two or three actions at most in the header; the rest in a DropdownMenu.", "Put the tabs' `Tabs.Root` around the layout so the content follows the tab."],
  accessibility: {
    keyboard: [],
    notes: ["The name is the page's `h1`.", "The side panel is an `aside`; on a phone it comes after the content in reading order."],
  },
  related: ["tabs", "badge", "split-view"],
  web: {
    imports: ["DetailLayout", "DetailSection", "DetailNotes", "FormSteps", "FormTotals"],
    examples: [
      { name: "detail-template", title: "Detail page from props", description: "One object's header (back, name, status, facts, one action) and its sections, all from props.", template: true, purpose: "show", why: "A person sees the object and what concerns it first, with the one action that matters." },
      { name: "video", title: "A video", description: "A video page: thumbnail, status, facts, tabs and the sales beside.", template: true, purpose: "show", why: "A viewer sees the object itself first, with its facts and the actions that concern it beside it." },
      { name: "checkout", title: "Tip checkout", description: "Who is paid, the amount in one tap, an optional word, the total beside the pay button.", template: true, purpose: "act", why: "A person pays in a few taps and sees the exact total before committing." },
      { name: "client", title: "A client", description: "The profile banner, binder sections (`DetailSection`) and the notes column (`notes`, `DetailNotes`) (#653).", template: true, purpose: "show", why: "An owner reads who the client is, what is open with them, and what they noted, on one page." },
      { name: "new-invoice", title: "A new invoice", description: "`FormSteps` numbered, `FormTotals` sticky beside them, and the `StickyAction` in task mode with the total (#653).", template: true, purpose: "act", why: "A person fills a long form in order and always sees the total and the one action that commits it." },
      { name: "job", title: "A job", description: "An engine job without tabs or side panel." },
      { name: "profile", title: "A person's page", description: "`cover`: the header becomes a ProfileBanner — the cover, the avatar over its edge, the name, the actions (#650)." },
    ],
  },
} satisfies ComponentMeta;
