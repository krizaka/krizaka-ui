// Which rows changed since the page was first read: counted while rendering (React's « information from previous renders »),
// never in an effect. Pure React: no timer, no ref.
import * as React from "react";

type Signatures = ReadonlyMap<string, string>;
type Changes = ReadonlyMap<string, number>;

const same = (a: Signatures, b: Signatures) => a.size === b.size && [...a].every(([id, signature]) => b.get(id) === signature);

/** The counts after a new read: one more for each row that is new or whose signature moved; a row that left is forgotten. */
function countChanges(before: Signatures, now: Signatures, changes: Changes): Changes {
  const counted = [...now].map(([id, signature]) => [id, (changes.get(id) ?? 0) + (before.get(id) === signature ? 0 : 1)] as const);
  return new Map(counted.filter(([, count]) => count > 0));
}

/**
 * Row id → how many times the row changed, or was added, since the page was first read; the first read counts for nothing.
 * `signature` is what makes a row different for the reader (its state, its amount). Give the count to `changedMark`, or to `Agenda`.
 *
 * Call it once the data is there, in a component `key`ed by what the list shows (the page, the day): rows that load after an
 * empty first read, and the rows of another page, would all count as added.
 */
export function useChangedRows<T>(rows: readonly T[], key: (row: T) => string, signature: (row: T) => string): ReadonlyMap<string, number> {
  const signatures: Signatures = new Map(rows.map((row) => [key(row), signature(row)]));
  const [seen, setSeen] = React.useState<{ signatures: Signatures; changes: Changes }>(() => ({ signatures, changes: new Map() }));
  if (same(seen.signatures, signatures)) {
    return seen.changes;
  }
  const changes = countChanges(seen.signatures, signatures, seen.changes);
  setSeen({ signatures, changes });
  return changes;
}
