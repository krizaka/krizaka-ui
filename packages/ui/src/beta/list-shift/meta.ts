import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "List shift",
  summary: "A list or a table that changes shows it: a new row fades in, one that left fades out, the others slide to their place.",
  status: "beta",
  trial: { screen: "Sovkora · runs in progress, Kridoc · documents, Folioviv · invoices", issue: "krizaka-internal#8350", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "data-display",
  domain: "data-display",
  platforms: "web",
  parity: { native: { status: "gap", issue: "krizaka/krizaka-internal#7400", reason: "The native twin is decided with the motion of the phone apps." }, desktop: "web" },
  whenToUse: ["A list refreshed while the reader looks at it: runs that end, documents that arrive.", "A table the reader sorts: each row is followed to its new place."],
  whenNotToUse: [
    { when: "A long list drawn by what is in view: its rows come and go with the scroll.", use: "virtual" },
    { when: "Another page of results: nothing moved, the list is another one.", use: "pagination" },
    { when: "One row that changed in place, with no move: `changedMark` alone." },
  ],
  bestPractices: [
    "Give each row a stable key (`getRowId` for `DataTable`), never its index.",
    "Keep it mounted around the list, also when the list is empty.",
    "Count the changes with `useChangedRows`, and put `changedMark` in the row: it washes once per change, never at a sort.",
    "Call `useChangedRows` once the data is there, in a component `key`ed by the page or the day: else every row that loads counts as added.",
    "Let the list scroll, or the page: never the `ListShift` element itself.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "A row that left is out of the page at once: its fading image is `aria-hidden` and `inert`.",
      "Under `prefers-reduced-motion`, and above 100 rows, the final list is there at once.",
      "The movement is a hint for the eye: say an important change in words too (a status, a toast).",
    ],
  },
  related: ["data-table", "list", "agenda", "activity-feed"],
  web: {
    imports: ["ListShift", "useChangedRows", "changedMark"],
    examples: [
      { name: "documents", title: "A sorted table", description: "The rows of a `DataTable` slide to their new place when the reader sorts it." },
      { name: "runs", title: "A list that changes", description: "A run starts, changes or ends: it arrives, washes once, or leaves, and the others close the gap." },
    ],
  },
} satisfies ComponentMeta;
