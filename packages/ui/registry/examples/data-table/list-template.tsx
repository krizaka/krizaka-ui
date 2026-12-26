"use client";

import { Button } from "@krizaka/ui/button";
import { DataTable, type DataTableColumn } from "@krizaka/ui/data-table";
import { EmptyState } from "@krizaka/ui/empty-state";
import { PageHeader } from "@krizaka/ui/page-header";
import type * as React from "react";

export interface ListRow {
  id: string;
  name: string;
  status: string;
  amount: string;
}

export interface ListTemplateProps {
  copy: {
    title: string;
    caption: string;
    columns: { name: string; status: string; amount: string };
    create: string;
    empty: { title: string; description: string };
    error: { message: string; retry: string };
  };
  rows: readonly ListRow[];
  /** The request failed: the table says so, in place of the rows. */
  failed?: boolean;
  /** The product's mark in the empty state (its mascot or icon). */
  emptyIcon?: React.ReactNode;
  onCreate: () => void;
  onRetry: () => void;
}

// TEMPLATE — a list page, from props only: the title and its one primary action, the table, and its empty and error states.
export function ListTemplate({ copy, rows, failed, emptyIcon, onCreate, onRetry }: Readonly<ListTemplateProps>) {
  const columns: DataTableColumn<ListRow>[] = [
    { id: "name", header: copy.columns.name, type: "title" },
    { id: "status", header: copy.columns.status, type: "status" },
    { id: "amount", header: copy.columns.amount, type: "number" },
  ];
  const error = failed ? (
    <div className="flex flex-col items-center gap-3">
      <p className="m-0 text-sm text-fg">{copy.error.message}</p>
      <Button size="sm" variant="outline" onClick={onRetry}>{copy.error.retry}</Button>
    </div>
  ) : undefined;
  const create = <Button variant="primary" size="sm" onClick={onCreate}>{copy.create}</Button>;
  return (
    <section className="flex w-full flex-col gap-4">
      <PageHeader title={copy.title} actions={create} />
      <DataTable caption={copy.caption} rows={rows} columns={columns} getRowId={(r) => r.id} error={error} empty={<EmptyState icon={emptyIcon} title={copy.empty.title} description={copy.empty.description} action={create} />} />
    </section>
  );
}

export default function ListPageTemplate() {
  return (
    <ListTemplate
      copy={{ title: "Invoices", caption: "Invoices", columns: { name: "Invoice", status: "Status", amount: "Amount" }, create: "New invoice", empty: { title: "No invoice yet", description: "Your first invoice appears after your first payout." }, error: { message: "The invoices could not be loaded.", retry: "Try again" } }}
      rows={[{ id: "a", name: "INV-2026-0142", status: "Open", amount: "$4,280" }, { id: "b", name: "INV-2026-0137", status: "Paid", amount: "$640" }]}
      onCreate={() => undefined}
      onRetry={() => undefined}
    />
  );
}
