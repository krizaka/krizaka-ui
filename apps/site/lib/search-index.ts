import { tokens } from "@krizaka/tokens";
import { createSearchAPI } from "fumadocs-core/search/server";

import { type ComponentPageData, getSource, pageText } from "@/lib/docs-source";
import { getDictionary, type Locale } from "@/lib/i18n";
import { componentSearchContents, type SearchContent, tokenSearchContents } from "@/lib/search-extra";
import { getRegistryItem } from "@/lib/ui-registry";
import { BUILDER_PATH, localePath } from "@/lib/urls";

type StructuredData = { headings: { id: string; content: string }[]; contents: { heading: string | undefined; content: string }[] };

const TOKENS_PAGE = "foundations/tokens";

/** A page's prose (its MDX, if any) plus the words the search reads beyond it (lib/search-extra.ts). */
function withExtra(data: StructuredData | undefined, extra: SearchContent[]): StructuredData {
  return { headings: data?.headings ?? [], contents: [...(data?.contents ?? []), ...extra.map((c) => ({ heading: c.heading, content: c.content }))] };
}

/** A component page is found by its synonyms, props and examples; the tokens page by every --kz-* name. */
function extraContents(component: string | undefined, slug: string) {
  if (component) {return componentSearchContents(getRegistryItem(component));}
  return slug === TOKENS_PAGE ? tokenSearchContents(tokens) : [];
}

/** The pages built outside the documentation's source: the builder's demo and the changelog, by their own words. */
function otherPages(locale: Locale) {
  const { builder, changelog } = getDictionary(locale).site;
  const page = (path: string, { metaTitle, metaDescription }: Readonly<{ metaTitle: string; metaDescription: string }>) => {
    const url = localePath(locale, path);
    return { id: url, title: metaTitle, description: metaDescription, url, structuredData: withExtra(undefined, []) };
  };
  return [page(BUILDER_PATH, builder), page("/changelog", changelog)];
}

/** The search index of one language, every page of the site in it, built once at build time and downloaded by the search dialog (no
    server). */
export function searchIndex(locale: Locale) {
  const t = getDictionary(locale);
  const documented = getSource(locale)
    .getPages()
    .map((page) => {
      const { title, description } = pageText(page, t);
      const { component } = page.data as ComponentPageData;
      const own = (page.data as { structuredData?: StructuredData }).structuredData;
      const extra = extraContents(component, page.slugs.join("/"));
      return { id: page.url, title, description, url: page.url, structuredData: withExtra(own, extra) };
    });
  return createSearchAPI("advanced", { language: "english", indexes: [...documented, ...otherPages(locale)] });
}
