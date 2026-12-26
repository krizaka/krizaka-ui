import { readFileSync } from "node:fs";
import path from "node:path";

import { getSource, pageText } from "@/lib/docs-source";
import { getDictionary } from "@/lib/i18n";
import { KRIZAKA_JAVA_URL, KRIZAKA_UI_REPO_URL, KRIZAKA_URL, SITE_URL } from "@/lib/site";
import { importLineOf } from "@/lib/ui-catalog";
import { getRegistryItems } from "@/lib/ui-registry";
import { absoluteUrl, barePath } from "@/lib/urls";

/** The packages documented here, with the version this site was built from (the workspace packages). */
const PACKAGES = ["ui", "tokens", "tailwind", "icons", "fonts", "charts", "intl", "i18n", "query", "realtime", "push", "app-config"];

function packageLine(name: string): string {
  // The workspace package itself (packages/<name>): the version of this commit.
  const file = path.join(process.cwd(), "..", "..", "packages", name, "package.json");
  const pkg = JSON.parse(readFileSync(file, "utf8")) as { name: string; version: string; description?: string };
  const about = pkg.description?.split(/(?<=\.)\s/)[0] ?? "";
  const aboutText = about ? ` — ${about}` : "";
  return `- ${pkg.name}@${pkg.version}${aboutText}: https://www.npmjs.com/package/${pkg.name}`;
}

/** llms.txt (https://llmstxt.org) of ui.krizaka.com, rendered at build from the same source as the pages. */
export function renderLlms(): string {
  const t = getDictionary("en");
  const pages = getSource("en").getPages();
  const written = pages
    .filter((page) => !(page.data as { component?: string }).component)
    .sort((a, b) => a.url.localeCompare(b.url))
    .map((page) => {
      const { title, description } = pageText(page, t);
      return `- [${title}](${absoluteUrl("en", barePath(page.url))}): ${description}`;
    });
  const components = getRegistryItems().map((item) => {
    const line = importLineOf(item.name);
    const url = absoluteUrl("en", `/components/${item.name}`);
    const importText = line ? " `" + line + "`" : "";
    const summary = item.summary.replaceAll("`", "");
    return `- [${item.title}](${url}): ${summary}${importText}`;
  });
  return [
    "# Krizaka UI",
    "",
    `> ${t.site.meta.description}`,
    "",
    `Every page is generated from the code of the packages in ${KRIZAKA_UI_REPO_URL} (apps/site), at every change: a component's page comes from its meta.ts, its named examples and the JSDoc of its props. Each component line ends with its import, from the catalogue the package ships (@krizaka/ui/catalog.json, krizaka-catalog/v1). French: ${absoluteUrl("fr", "/")}.`,
    `Krizaka UI is an open-source project of Krizaka (${KRIZAKA_URL}); its Java half is Krizaka Java (${KRIZAKA_JAVA_URL}).`,
    "",
    "## Guides",
    "",
    ...written,
    "",
    "## Demo",
    "",
    `- [${t.site.builder.metaTitle}](${absoluteUrl("en", "/builder")}): ${t.site.builder.metaDescription}`,
    "",
    "## Components",
    "",
    ...components,
    "",
    "## Packages",
    "",
    ...PACKAGES.map(packageLine),
    "",
  ].join("\n");
}
