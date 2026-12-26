/* The browser half of the one door to Fumadocs UI (ADR-008 §7): the root provider and what the layout says of itself, which
   client components import from here. tests/fumadocs-adapter.test.mjs refuses a `fumadocs-ui` import outside app/components/docs/fumadocs/. */
export { useDocsLayout } from "fumadocs-ui/layouts/docs";
export { RootProvider } from "fumadocs-ui/provider/next";
