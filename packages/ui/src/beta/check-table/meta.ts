import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Check table",
  summary: "A column for each check and the lines it reads; when the page’s `GateLane` shows a case, the line that stops it lights up.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · home and method", issue: "krizaka-internal#8808", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Under a `GateLane`, to list what each of its gates looks at.",
  ],
  whenNotToUse: [
    { when: "Rows of data to sort or filter.", use: "data-table" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Four lines or fewer in a column.",
    "`hits` maps each case of the lane to its column and its line.",
    "One column may be a person’s (`person`): it stands apart.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "A group of sections with headings; the lit line is `aria-current` and is announced.",
      "The lit line is bold and red, never a colour alone; it does not blink.",
    ],
  },
  related: ["data-table"],
  web: {
    imports: ["CheckTable"],
    examples: [
      { name: "checks", title: "What each check looks at", description: "Four columns, one lit line." },
    ],
  },
} satisfies ComponentMeta;
