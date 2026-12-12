import type { ComponentMeta } from "./types";

export const meta = {
  title: "Charts provider",
  summary: "The locale, the brand palette and the words of every chart below it, set once; plus the sliding window for live data.",
  status: "beta",
  tier: "core",
  category: "charts",
  platforms: "both",
  parity: { desktop: "web" },
  whenToUse: [
    "Once near the root of an app: its locale (`fr-FR`), its brand (`sovkora`), its translated words.",
    "An app that loads a brand stylesheet on `:root` rather than a `.brand-<id>` class: set `brand` here.",
    "A page whose content security policy refuses inline styles (`style-src 'self'`): set `styles=\"external\"` and import `@krizaka/charts/charts.css` once.",
  ],
  whenNotToUse: [{ when: "To change one chart only: every chart takes `locale`, `brand` and `labels` itself.", use: "line-chart" }],
  bestPractices: [
    "Translate `labels` from the app's catalogue; the summary templates take `{placeholders}`.",
    "In React Native, pass `scheme` and `theme` from @krizaka/ui/native's `useTheme()` so the charts follow the app's theme and brand.",
  ],
  accessibility: { keyboard: [], notes: ["The words it sets are what screen readers hear: the summary, the role description, the keyboard hint."] },
  related: ["line-chart", "chart", "bar-chart"],
  web: {
    entry: "provider",
    imports: ["ChartsProvider", "useSlidingWindow"],
    examples: [{ name: "french-sovkora", title: "French, Sovkora", description: "Figures and dates in French, the Sovkora palette, the words translated." }],
  },
  native: {
    imports: ["ChartsProvider"],
    differences: ["Also takes `scheme` and `theme` (the app's roles); no `useSlidingWindow` export and no `styles` (no stylesheet) on native."],
    examples: [{ name: "french-sovkora", title: "French, Sovkora", description: "French figures, the Sovkora palette." }],
  },
} satisfies ComponentMeta;
