/* What the home shows of the library, in the order of its tabs: a component and one example of its registry. */
export const SHOWN_EXAMPLES = [
  { component: "button", example: "save-flow" },
  { component: "tabs", example: "underline" },
  { component: "code-block", example: "annotated" },
  { component: "alert", example: "info" },
] as const;

export type ShownComponent = (typeof SHOWN_EXAMPLES)[number]["component"];
