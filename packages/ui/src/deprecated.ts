// The development warning of a deprecated entry (ADR-006 §7, krizaka-ui#674). An entry is deprecated in a minor and
// removed in the next major; until then it works exactly as before and says so once per page, in development only —
// never in production, never twice. The same facts live in the entry's `meta.ts` (`status: "deprecated"`), which
// ui.krizaka.com reads for its badge.

/** The release that deprecated the batch. */
export const DEPRECATED_SINCE = "3.55.0";
/** The major that removes an entry, unless the entry names another one (`tree-view`, which the cockpit still imports). */
export const REMOVED_IN = "7.0.0";

const warned = new Set<string>();

/**
 * Warns once per page, in development, that `@krizaka/ui/<entry>` is deprecated. Call it at the top of the entry's
 * components; it costs a `Set` lookup and nothing in production.
 * @param entry the entry's name as imported: `tree-view` for `@krizaka/ui/tree-view`.
 * @param since the release that deprecated it, when it is not this batch's.
 * @param removedIn the major that removes it, when it is not this batch's.
 */
export function warnDeprecated(entry: string, since: string = DEPRECATED_SINCE, removedIn: string = REMOVED_IN): void {
  if (typeof process === "undefined" || process.env.NODE_ENV === "production" || warned.has(entry)) return;
  warned.add(entry);
  console.warn(
    `@krizaka/ui/${entry} is deprecated since ${since} and is removed in ${removedIn} (ADR-006): no product uses it. ` +
      `Keep it? Comment on krizaka-ui#674 with the issue that needs it. https://ui.krizaka.com/components/${entry.replace(/^native\//, "")}`,
  );
}

/**
 * A copy of `props` without the named keys: for props kept in a type only to not break a caller (`@deprecated`, ignored),
 * so they never reach the DOM and the component never names them.
 */
export function withoutIgnoredProps<T extends object>(props: T, keys: readonly string[]): T {
  return Object.fromEntries(Object.entries(props).filter(([key]) => !keys.includes(key))) as T;
}

/** Forgets what was warned (tests only). */
export function resetDeprecationWarnings(): void {
  warned.clear();
}

/**
 * The five former starters of a shop page (krizaka-internal#8243), each with the base page of its trade: the old id still
 * reads one, for one minor, then leaves in the next major.
 */
export const DEPRECATED_SHOP_STARTERS = {
  salonCompact: "baseStudio",
  salonEditorial: "baseStudio",
  salonGallery: "baseStudio",
  petsRoute: "baseAtHome",
  petsJournal: "baseAtHome",
} as const;
export type DeprecatedShopStarterId = keyof typeof DEPRECATED_SHOP_STARTERS;
