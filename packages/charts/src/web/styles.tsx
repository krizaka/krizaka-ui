// The charts' stylesheet in the page: rendered once per document through React 19's stylesheet hoisting
// (`<style href precedence>`, deduplicated, server-rendered in <head>) — unless the app imports
// `@krizaka/charts/charts.css` and sets `ChartsProvider styles="external"` (a `style-src 'self'` policy refuses
// inline styles).
import { useChartStylesMode } from "./context";
import { CSS } from "./css";

export { CSS } from "./css";

/** The stylesheet, once per document (React 19 hoists and deduplicates it, on the server too); nothing when external. */
export function ChartStyles() {
  if (useChartStylesMode() === "external") {
    return null;
  }
  return (
    <style href="krizaka-charts" precedence="default">
      {CSS}
    </style>
  );
}
