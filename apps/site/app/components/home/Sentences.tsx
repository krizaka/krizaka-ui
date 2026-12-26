"use client";

import { List } from "@krizaka/ui/list";

/** Whole sentences between hairlines. Client: `List` takes its rows by functions, which a server page cannot hand over. */
export const Sentences = ({ rows, label }: Readonly<{ rows: readonly string[]; label: string }>) => <List variant="plain" aria-label={label} items={rows} getId={(row) => row} row={(title) => ({ title })} />;
