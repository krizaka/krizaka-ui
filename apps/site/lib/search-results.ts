/* What the search dialog lists: the guides and the components before a word is typed, then the pages the index answers, in the same
   two groups. Pure: no I/O, no React (tests/search.test.mjs). */
import type { SearchResultItem, SearchResultRecord } from "fumadocs-core/search/client";

import { barePath } from "./urls";

export type GroupId = "guides" | "components";

export interface Proposal {
  label: string;
  url: string;
}

export interface ProposalGroup {
  id: GroupId;
  items: readonly Proposal[];
}

type Node = SearchResultRecord["hastContent"]["children"][number];

/** The words of a result, without the Markdown the index keeps. */
function textOf(node: Node): string {
  if ("children" in node) {return node.children.map(textOf).join("");}
  return "value" in node ? node.value : "";
}

/** The page of a component is under « Composants »; every other page, a guide. */
const groupOf = (url: string): GroupId => (/^\/components\/[^/]+/.test(barePath(url)) ? "components" : "guides");

/** The pages the index found, best first: the group that holds the best one comes first, so Enter opens it. */
export function foundPages(items: readonly SearchResultItem[]): ProposalGroup[] {
  const groups = new Map<GroupId, Proposal[]>();
  for (const item of items) {
    if (item.type !== "page") {continue;}
    const id = groupOf(item.url);
    groups.set(id, [...(groups.get(id) ?? []), { label: item.hastContent.children.map(textOf).join("").trim(), url: item.url }]);
  }
  return [...groups].map(([id, found]) => ({ id, items: found }));
}

/** The proposals whose name has the word: what is left when the index cannot be read. */
export function namesWith(groups: readonly ProposalGroup[], word: string): ProposalGroup[] {
  const wanted = word.trim().toLowerCase();
  return groups.map((group) => ({ ...group, items: group.items.filter((item) => item.label.toLowerCase().includes(wanted)) })).filter((group) => group.items.length > 0);
}
