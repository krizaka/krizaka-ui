// The frame's one help entry, at the same two places in every product: « ? » in the top bar, a row in the account menu.
// Both are the same link, to the product's own help, in a new tab: the person keeps the screen they need help with.
import { DropdownMenu } from "@krizaka/ui/dropdown-menu";
import { Tooltip } from "@krizaka/ui/tooltip";
import { tv } from "tailwind-variants";

import type { NavWords } from "./vocabulary";

export interface AppFrameHelp {
  /** Where the product's help is (its documentation, in the person's language). */
  href: string;
}

type HelpEntryProps = AppFrameHelp & { words: Pick<NavWords, "help" | "newTab"> };

const helpLink = tv({
  base:
    "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg text-sm font-medium text-fg-secondary no-underline " +
    "transition-colors hover:bg-surface-2 hover:text-fg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none lg:px-2.5",
  // The same height as the search beside it, with and without the frame's `touchTargets`.
  variants: { touch: { true: "h-11 min-w-11", false: "h-9 min-w-9" } },
});

const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;

/** « ? » in the top bar at every width, « ? Help » from `lg`. The name is the same at every width: the words are only hidden. */
export function HeaderHelp({ href, words, touch }: Readonly<HelpEntryProps & { touch: boolean }>) {
  return (
    <Tooltip content={`${words.help} (${words.newTab})`}>
      <a
        href={href}
        {...NEW_TAB}
        className={helpLink({ touch })}
      >
        <span aria-hidden className="text-base font-semibold">?</span>
        <span className="sr-only lg:not-sr-only">{words.help}</span>
        <span className="sr-only">{` (${words.newTab})`}</span>
      </a>
    </Tooltip>
  );
}

/** The same link as a row of the account menu, before Sign out. */
export function MenuHelp({ href, words }: Readonly<HelpEntryProps>) {
  return (
    <DropdownMenu.Item asChild>
      <a href={href} {...NEW_TAB}>{`${words.help} (${words.newTab})`}</a>
    </DropdownMenu.Item>
  );
}
