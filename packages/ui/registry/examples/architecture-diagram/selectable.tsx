"use client";

import { ArchitectureDiagram, layerView } from "@krizaka/ui/architecture-diagram";
import { useState } from "react";

/** Rows by layer, tones and a selection: the host keeps the selected id, the diagram lights its links. */
const view = layerView({
  id: "shop_target",
  title: "The shop · target",
  layers: [
    { id: "people", title: "People", items: [{ id: "customer", title: "Customer", shape: "person" }, { id: "owner", title: "Owner", shape: "person" }] },
    { id: "apps", title: "Apps", items: [{ id: "web", title: "Storefront", technology: "Next.js", shape: "browser" }, { id: "phone", title: "Owner's app", technology: "Expo", shape: "mobile" }, { id: "legacy", title: "Old back office", technology: "PHP", shape: "browser" }] },
    { id: "services", title: "Services", items: [{ id: "orders", title: "Orders", technology: "Java" }, { id: "jobs", title: "Booking jobs", technology: "AMQP", shape: "queue" }] },
    { id: "data", title: "Data", items: [{ id: "db", title: "Database", technology: "PostgreSQL", shape: "storage" }] },
  ],
  links: [
    { source: "customer", target: "web", label: "orders from" },
    { source: "owner", target: "phone", label: "confirms on" },
    { source: "owner", target: "legacy", label: "edits prices in" },
    { source: "web", target: "orders", label: "sends the order to" },
    { source: "phone", target: "orders", label: "reads the day from" },
    { source: "orders", target: "jobs", label: "enqueues" },
    { source: "orders", target: "db", label: "reads and writes" },
    { source: "legacy", target: "db", label: "writes" },
  ],
});

export default function SelectableExample() {
  const [selected, setSelected] = useState<string | null>("orders");
  return (
    <ArchitectureDiagram view={view} subtitle="C4 · level 2" tones={{ phone: "missing", legacy: "retiring", jobs: "unverified" }} selectedId={selected} onSelect={(id) => setSelected(id === selected ? null : id)} />
  );
}
