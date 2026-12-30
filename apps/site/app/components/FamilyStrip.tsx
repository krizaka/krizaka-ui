import { org } from "@krizaka/org";
import { type MarkId, ProductLogo } from "@krizaka/ui";

import type { TranslationDictionary } from "@/lib/i18n";

/* A stand-in (it ends with krizaka-internal#8092): the library lists the family as text groups, the boards as marks. The members that
   have a mark of their own, in the org's order, then one line of text for the sites that wear the Krizaka mark. Names and addresses
   are `org.family`'s; the site being read is plain ink. No status, no repository, no GitHub entry. */
const MARKS: readonly MarkId[] = ["krizaka", "sovkora", "verikora", "folioviv", "kridoc", "agents"];
const WEAR_THE_KRIZAKA_MARK: ReadonlySet<string> = new Set(["krizaka", "open-source"]);

type Member = (typeof org.family)[number];
const hasMark = (member: Member): member is Member & { id: MarkId } => (MARKS as readonly string[]).includes(member.id);
const marked = org.family.filter(hasMark);
const lettered = org.family.filter((member) => !hasMark(member) && WEAR_THE_KRIZAKA_MARK.has(member.group));

const ITEM = "inline-flex min-h-11 min-w-11 items-center gap-2 text-body-sm";
const LINK = `${ITEM} rounded-sm text-fg-secondary no-underline hover:text-fg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-3 focus-visible:ring-offset-surface-0`;

export function FamilyStrip({ words }: Readonly<{ words: TranslationDictionary["site"]["footer"] }>) {
  return (
    <nav aria-label={words.family} className="col-span-full -mt-6 w-full border-t border-border-default pt-6 pb-2 max-lg:pb-5" data-family-strip="">
      <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-0 p-0">
        {marked.map((member) => (
          <li key={member.id}>
            <a href={member.url} className={LINK}>
              <ProductLogo id={member.id} size={20} animated={false} aria-hidden />
              {member.name}
            </a>
          </li>
        ))}
      </ul>
      <ul aria-label={words.sites} className="m-0 flex list-none flex-wrap gap-x-6 gap-y-0 p-0">
        {lettered.map((member) => (
          <li key={member.id}>
            {member.id === "ui" ? (
              <span aria-current="page" className={`${ITEM} text-fg`}>
                {member.name}
              </span>
            ) : (
              <a href={member.url} className={LINK}>
                {member.id === "blog" ? words.blog : member.name}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
