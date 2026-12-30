import { getSource, pageText } from "./docs-source";
import { getDictionary, type Locale } from "./i18n";
import type { Proposal, ProposalGroup } from "./search-results";
import { SHOWN_COMPONENTS } from "./shown-components";

const GUIDES = ["installation", "theming"] as const;

/** What the search proposes before a word is typed, in one language: the guides, then the components this site is made of. */
export function searchProposals(locale: Locale): ProposalGroup[] {
  const t = getDictionary(locale);
  const proposal = (...slugs: string[]): Proposal => {
    const page = getSource(locale).getPage(slugs);
    if (!page) {throw new Error(`the search proposes /${slugs.join("/")}, which this site does not have`);}
    return { label: pageText(page, t).title, url: page.url };
  };
  return [
    { id: "guides", items: GUIDES.map((guide) => proposal(guide)) },
    { id: "components", items: SHOWN_COMPONENTS.map((name) => proposal("components", name)) },
  ];
}
