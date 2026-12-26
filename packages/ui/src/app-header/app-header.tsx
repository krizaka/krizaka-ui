// Server-safe: no hook, no context. The family's top bar (#640): the product's NAME as text (the mark is the rail's), optional
// chips, then the session's controls in a fixed order — search, language, the host's actions (a theme toggle), messages,
// notifications, the primary action, the account. Every slot is the host's; a slot left empty draws nothing. Where the
// rail is a bottom tab bar (a phone) it has no room for the mark, so the header shows it there and only there: exactly
// one brand mark is visible at every width. Beside its mark the name is whole or absent, never cut: when the bar has no
// room for it, the mark stands alone and the link still says the name. The controls keep their size; only a primary
// action made of words shrinks, with an ellipsis, so the bar never pushes the account off the screen.
import * as React from "react";
import { tv } from "tailwind-variants";

export const appHeader = tv({
  slots: {
    root: "sticky top-0 z-30 flex h-14 w-full min-w-0 shrink-0 items-center gap-3 border-b border-border-subtle bg-surface-1 px-4 md:bg-surface-1 md:pl-3 md:pr-5",
    // The brand and its chips take what the controls leave, and never less than the mark and the chips.
    start: "flex min-w-min flex-1 items-center gap-3",
    // The rail's mark is 56 px tall and so is this bar: the word shares the mark's line, right after the rail.
    brand: "grid grid-cols-[auto_minmax(0,1fr)] items-center font-display text-sm font-bold tracking-tight text-fg no-underline",
    mark: "inline-flex md:hidden",
    // One line of a wrapping row, the rest hidden.
    room: "col-start-2 flex h-5 flex-wrap overflow-hidden",
    name: "min-w-0 truncate leading-5",
    chips: "flex shrink-0 items-center gap-2 empty:hidden",
    // The controls: one row at the right, in the order of the slots. They keep their size; the name gives way first.
    actions: "ml-auto flex min-w-0 items-center gap-1 sm:gap-2",
    // Words alone (no icon, no child) become a block, the only box CSS cuts with an ellipsis; never under a small button.
    primary: "flex min-w-8 shrink-[999] [&>:not(:has(*))]:block [&>:not(:has(*))]:content-center [&>:not(:has(*))]:truncate",
    search: "flex min-w-0 shrink-0",
  },
  variants: {
    // Beside its mark, the name follows an empty first item, one line tall: with no room it wraps to the second line, out of sight, whole
    // for a screen reader. From `md` the mark is the rail's and the item goes: the name is first, so it truncates instead.
    marked: { true: { room: "before:h-5 before:content-[''] md:before:hidden", name: "pl-2 md:pl-0" } },
  },
});

export type AppHeaderProps = Omit<React.ComponentProps<"header">, "children"> & {
  /** The product's name, as text (`Sovkora`): the only brand element on a desktop. */
  name: string;
  /** The product's mark (`<ProductLogo id="sovkora" size={22} />`): shown below `md` only, where the rail (which carries it) is a bottom bar. */
  mark?: React.ReactNode;
  /** Makes the name (and the mark) a link home: pass your router's link as `homeLink` or give a `href`. */
  href?: string;
  /** Your router's link element for the home link; it receives the name and the mark as children. */
  homeLink?: React.ReactElement<{ className?: string; children?: React.ReactNode }>;
  /** Classes added to the home link (from `href` or `homeLink`), e.g. a 44 px floor; the header fills the link itself. */
  homeClassName?: string;
  /** Status chips beside the name (`Badge`): « Local · Sovereign », « Dev », a version. */
  chips?: React.ReactNode;
  /** The search trigger, first of the controls: `AppHeaderSearch` (`@krizaka/ui/app-header/search`) — a field from `md`, an icon below, ⌘K. */
  search?: React.ReactNode;
  /** The language: `LanguageSwitch` (`@krizaka/ui/language-switch`) — a globe and « FR », labelled. */
  language?: React.ReactNode;
  /** The host's own controls, after the language (a theme toggle). Alone, it is the whole right side, as before. */
  actions?: React.ReactNode;
  /** Messages: an `AppHeaderCount` (an icon button or link with its unread count). Empty: hidden. */
  messages?: React.ReactNode;
  /** Notifications: an `AppHeaderCount` (or the trigger of the host's popover). Empty: hidden. */
  notifications?: React.ReactNode;
  /**
   * The one primary action of the app (« New check », #588), before the account. On a phone it is one short word or an icon
   * with its accessible name: the bar also holds the search, the help and the account, and longer words end in an ellipsis.
   */
  primary?: React.ReactNode;
  /** The account, last: `AccountMenu` with `showName` (the name from `sm`), or the visitor's Sign in. */
  account?: React.ReactNode;
};

/** The app's top bar: the name next to the rail, the mark on a phone, chips, then search · language · actions · messages · notifications · primary · account. */
export function AppHeader({ name, mark, href, homeLink, homeClassName, chips, search, language, actions, messages, notifications, primary, account, className, ...props }: Readonly<AppHeaderProps>) {
  const s = appHeader({ marked: Boolean(mark) });
  const brand = (
    <>
      {mark && <span data-brand-mark className={s.mark()}>{mark}</span>}
      <span className={s.room()}>
        <span className={s.name()}>{name}</span>
      </span>
    </>
  );
  let home: React.ReactNode = <div className={s.brand()}>{brand}</div>;
  if (homeLink) home = React.cloneElement(homeLink, { className: s.brand({ className: [homeLink.props.className, homeClassName] }) }, brand);
  else if (href) home = <a href={href} className={s.brand({ className: homeClassName })}>{brand}</a>;
  const hasControls = [search, language, actions, messages, notifications, primary, account].some(Boolean);
  return (
    <header className={s.root({ className })} {...props}>
      <div className={s.start()}>
        {home}
        {chips && <div data-slot="chips" className={s.chips()}>{chips}</div>}
      </div>
      {/* The order is the family's, not the host's: the same bar in every product. */}
      {hasControls && (
        <div className={s.actions()}>
          {search && <div data-slot="search" className={s.search()}>{search}</div>}
          {language}
          {actions}
          {messages}
          {notifications}
          {primary && <div data-slot="primary" className={s.primary()}>{primary}</div>}
          {account}
        </div>
      )}
    </header>
  );
}
