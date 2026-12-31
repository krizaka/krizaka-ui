import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Answer board",
  summary: "Hard questions one at a time: a large answer, and a stamp on a record that says how sure it is.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · proof", issue: "krizaka-internal#8666", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "A page that says what is proven and what is not.",
  ],
  whenNotToUse: [
    { when: "Many questions, or long answers.", use: "shop/faq" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Three to seven questions; the answer in one to three words.",
    "Say « not measured » where nobody measured: the stamp is the point.",
  ],
  accessibility: {
    keyboard: [{ keys: "Tab / Shift+Tab", action: "Moves between the questions." }, { keys: "Enter / Space", action: "Shows the answer and stops the rotation." }],
    notes: [
      "The stamp's words are in the text, never the colour alone.",
      "The rotation is silent; a pressed question is announced.",
      "Under `prefers-reduced-motion` nothing turns and the first answer stays.",
    ],
  },
  related: ["shop/faq", "mascots"],
  web: {
    imports: ["AnswerBoard"],
    examples: [
      { name: "questions", title: "The hard questions", description: "Three answers, one of each stamp." },
    ],
  },
} satisfies ComponentMeta;
