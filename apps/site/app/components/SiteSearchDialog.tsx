"use client";

import { Command, CommandDialog } from "@krizaka/ui/command";
import { useStaticSearch } from "fumadocs-core/search/client";
import { staticClient } from "fumadocs-core/search/client/orama-static";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import type { TranslationDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locales";
import { foundPages, namesWith, type ProposalGroup } from "@/lib/search-results";
import { localePath } from "@/lib/urls";

type SiteSearchDialogProps = Readonly<{
  locale: Locale;
  words: TranslationDictionary["site"]["bar"];
  proposals: readonly ProposalGroup[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}>;

/** The library's palette over the index this site builds (lib/search-index.ts), in the reader's language. Empty, it proposes the guides
    and the components; when the index cannot be read, the proposals are still searched by name. */
export default function SiteSearchDialog({ locale, words, proposals, open, onOpenChange }: Readonly<SiteSearchDialogProps>) {
  const router = useRouter();
  const from = localePath(locale, "/search.json");
  // The index is asked for as the dialog opens, so the first word does not wait for it; the client keeps one copy per address.
  useEffect(() => {
    const warm = async () => staticClient({ from }).search("");
    warm().catch(() => undefined); // the first word says it, when the index cannot be read
  }, [from]);
  const { search, onSearchChange, isLoading, data, error } = useStaticSearch({ from });
  const typed = error ? namesWith(proposals, search) : foundPages(data?.items ?? []);
  const groups = search ? typed : proposals;
  const headings = { guides: words.searchGuides, components: words.components };
  const go = (url: string) => {
    onOpenChange(false);
    onSearchChange("");
    router.push(url);
  };
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} label={words.searchLabel} shouldFilter={false}>
      <Command.Input placeholder={words.searchPlaceholder} value={search} onValueChange={onSearchChange} />
      <Command.List label={words.searchResults} emptyLabel={isLoading ? "" : words.searchEmpty}>
        {groups.map((group) => (
          <Command.Group key={group.id} heading={headings[group.id]}>
            {group.items.map((item) => (
              <Command.Item key={item.url} value={item.url} onSelect={() => go(item.url)}>
                {item.label}
              </Command.Item>
            ))}
          </Command.Group>
        ))}
      </Command.List>
    </CommandDialog>
  );
}
