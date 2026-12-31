import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "ZoomPane",
  summary: "A viewport over a drawing larger than its box: zoom at the pointer or between two fingers, drag to move, the same from the keyboard and named buttons, with a minimap when the drawing is large.",
  status: "beta",
  trial: { screen: "the console of the factory · the map", issue: "krizaka-internal#7125", owner: "ui-builder", reviewBy: "2027-03-25" },
  category: "data-display",
  domain: "data-display",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "On a phone the platform's own zoomable views do this (the image viewer, the map); no product needs a zoomed drawing in its app yet." }, desktop: "web" },
  whenToUse: ["A diagram, a plan or a map of systems that is unreadable at the size of its box.", "A drawing whose detail grows with the zoom: read `useZoomLevel()` in the content."],
  whenNotToUse: [
    { when: "A place on Earth, with streets.", use: "map" },
    { when: "The pages of a PDF.", use: "document-viewer" },
  ],
  bestPractices: [
    "Give the pane a height (`className=\"h-96\"`): the content keeps its own size inside.",
    "Do: call `focusOn(rect)` when the reader picks something elsewhere, a search result or a row.",
    "Do: pass a light drawing to `minimap` (outlines, no text); `true` draws the outline of the content only.",
    "Don't: put a short drawing that fits in one, or a second scroll area inside: the wheel zooms.",
    "Don't: keep the only copy of a fact inside the drawing. Say it in words beside it too.",
  ],
  accessibility: {
    keyboard: [
      { keys: "+ and -", action: "Zoom in and out on the centre, when the pane has the focus." },
      { keys: "0", action: "Back to the actual size." },
      { keys: "F", action: "Shows the whole content." },
      { keys: "Arrows", action: "Move the view." },
    ],
    notes: [
      "The pane is a region named by `label`, so two on a page need two names; each control is a named button and the zoom is said in an `output`.",
      "The minimap is for the pointer and hidden from assistive technology: the arrows do the same.",
      "Under `prefers-reduced-motion` a zoom or a move is instant; the level still says where the view stands.",
    ],
  },
  related: ["map", "document-viewer"],
  web: {
    imports: ["ZoomPane", "useZoomLevel"],
    examples: [
      { name: "plan", title: "A plan with its minimap", description: "Services and their links, larger than the box. The names of the parts appear once there is room to read them." },
      { name: "focus", title: "Go to one part", description: "Buttons outside the pane centre it on a part with `focusOn`, and `fit` shows it all again." },
    ],
  },
} satisfies ComponentMeta;
