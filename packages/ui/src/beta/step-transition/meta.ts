import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Step transition",
  summary: "One place, several steps: the next step arrives in the direction of travel, the height follows, the focus goes to its heading.",
  status: "beta",
  trial: { screen: "Folioviv · guest booking and free hours by week", issue: "krizaka-internal#8349", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "navigation",
  domain: "feedback",
  platforms: "web",
  parity: { native: { status: "gap", issue: "krizaka/krizaka-internal#7400", reason: "The native twin is decided with the motion of the phone apps." }, desktop: "web" },
  whenToUse: ["A card replaced by the next one: details, then the code received by e-mail.", "A period that moves forward or back in place: the free hours of the next week."],
  whenNotToUse: [
    { when: "Between two pages: `PageTransition` of `@krizaka/ui/motion`." },
    { when: "Views side by side with no order between them.", use: "tabs" },
    { when: "To say where the reader is in the steps.", use: "stepper" },
  ],
  bestPractices: [
    "`step` is a position: 1, 2, 3, or `Date.parse(week)`. The direction comes from it.",
    "Controls that stay on screen stay still: `moves` names the part that moves, `focusHeading={false}` leaves the focus on the button.",
    "No `key` on it: a new component each time would move nothing.",
  ],
  accessibility: {
    keyboard: [{ keys: "Tab", action: "After a change, goes on from the heading of the new step." }],
    notes: [
      "The focus goes to the first heading of the new step, so a screen reader says where the reader is; give each step a real heading.",
      "Under `prefers-reduced-motion` the final step is there at once; the focus still moves.",
      "The old step leaves the page at once: nothing covers the new one, no click is delayed.",
    ],
  },
  related: ["stepper", "step-progress", "slot-picker", "tabs"],
  web: {
    imports: ["StepTransition"],
    examples: [
      { name: "booking", title: "A step replaces another", description: "The details, then the code: forward arrives from the right, back from the left, and the card's height follows." },
      { name: "week", title: "Controls that stay", description: "Only the hours move; the buttons stay under the pointer and keep the focus." },
    ],
  },
} satisfies ComponentMeta;
