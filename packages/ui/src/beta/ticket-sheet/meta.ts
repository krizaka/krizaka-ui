import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Ticket sheet",
  summary: "The sheet of one ticket: what it promises, and where each promise stands (done, being done, refused, not started).",
  status: "beta",
  trial: { screen: "agents.krizaka.com · home and method", issue: "krizaka-internal#8808", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Beside a story or a demonstration, to say in words what the picture shows.",
  ],
  whenNotToUse: [
    { when: "The fields of a real record, with actions.", use: "description-list" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Four rows or fewer; each value is a short sentence.",
    "Say that it is an example with `tag`.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "A definition list: each state is said by the words of its row, the mark only repeats it.",
      "`live` announces a row that changes; turn it off while a story plays by itself.",
    ],
  },
  related: ["description-list", "mascots"],
  web: {
    imports: ["TicketSheet"],
    examples: [
      { name: "sheet", title: "A ticket and its promises", description: "One row of each state." },
    ],
  },
} satisfies ComponentMeta;
