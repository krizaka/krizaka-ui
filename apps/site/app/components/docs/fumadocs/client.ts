/* The browser half of the one door to Fumadocs UI (ADR-008 §7): the root provider, the contents of a page and what the layout
   says of itself, which client components import from here. tests/fumadocs-adapter.test.mjs refuses a `fumadocs-ui` import outside app/components/docs/fumadocs/. */
export { useDocsLayout } from "fumadocs-ui/layouts/docs";
export { TOC as TableOfContents, TOCPopover } from "fumadocs-ui/layouts/docs/page/slots/toc";
export { RootProvider } from "fumadocs-ui/provider/next";
