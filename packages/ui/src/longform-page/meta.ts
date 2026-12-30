import type { ComponentMeta } from "../meta";

export const meta = {
  title: "Longform page",
  summary: "A long read — a story, an essay, a case: numbered chapters in a reading column, pull quotes in the margin, figures that break out.",
  status: "deprecated",
  deprecated: {
    since: "5.17.0",
    removedIn: "7.0.0",
    use: "docs-article-page",
    reason: "No long read was built with it. No live repository imports it (read on 2026-12-30).",
  },
  category: "templates",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A whole page of a public site; a phone app's screens are built from Screen, Header and the native primitives." }, desktop: { status: "n/a", reason: "A public site's page, not a window of the Mac app." } },
  whenToUse: ["A company's story, a case study, an essay.", "Any text read from the top, chapter by chapter."],
  whenNotToUse: [
    { when: "For a documentation article.", use: "docs-article-page" },
    { when: "For a policy.", use: "legal-page" },
  ],
  bestPractices: ["Chapters of three to six paragraphs; one pull quote at most each.", "Figures carry a promise (a bird's quote, a schema), never decoration.", "Words and content arrive as props; the motion is the platform's (`[data-reveal]`, still under reduced motion)."],
  accessibility: {
    keyboard: [],
    notes: ["Each chapter is a `section` named by its `h2`; the numbers are decorative.", "The pull quote repeats the text: it adds nothing a reader would miss."],
  },
  related: ["mascot-quote", "page-hero", "legal-page"],
  web: {
    imports: ["LongformPage"],
    examples: [
      { name: "story", title: "Our story", description: "Krizaka's story in chapters, a pull quote and the flamingo's rule.", template: true, purpose: "show", why: "A reader follows a story in chapters, at their own pace, with a break for the key line." },
      { name: "case-study", title: "Case study", description: "A customer's situation, what changed and the figures that prove it, in chapters.", template: true, purpose: "show", why: "A prospect trusts a result they can read: the before, the change, the proof in numbers." },
    ],
  },
} satisfies ComponentMeta;
