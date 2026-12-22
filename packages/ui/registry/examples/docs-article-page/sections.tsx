import { DocsArticlePage } from "@krizaka/ui/docs-article-page";

// TEMPLATE — an article whose content sits in <section> elements: headings, paragraphs and numbered steps keep their spacing.
export default function DocsArticlePageSections() {
  return (
    <DocsArticlePage
      className="brand-sovkora pt-6"
      sidebarLabel="Pages of the documentation"
      sidebar={<nav aria-label="Sovkora documentation"><a href="#start">Getting started</a></nav>}
      title="Getting started"
      lead="From nothing to a first job."
      toc={{ label: "On this page", items: [{ id: "install", label: "Install" }, { id: "run", label: "Run" }] }}
    >
      <section aria-labelledby="install">
        <h2 id="install">Install</h2>
        <p>Install the CLI once; it updates itself.</p>
        <ol aria-label="Steps">
          <li>Download the installer.</li>
          <li>Run it and sign in.</li>
          <li>Check the version.</li>
        </ol>
      </section>
      <section aria-labelledby="run">
        <h2 id="run">Run</h2>
        <p>Start a job from the terminal.</p>
      </section>
    </DocsArticlePage>
  );
}
