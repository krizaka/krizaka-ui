"use client";

import { Badge, type BadgeVariants } from "@krizaka/ui/badge";
import { Button } from "@krizaka/ui/button";
import { DetailLayout, DetailSection } from "@krizaka/ui/detail-layout";

export interface DetailTemplateProps {
  back: { label: string; href: string };
  eyebrow: string;
  title: string;
  status: { label: string; tone: NonNullable<BadgeVariants["tone"]> };
  meta: string;
  action: { label: string; onAction: () => void };
  sections: readonly { id: string; title: string; body: string }[];
}

// TEMPLATE — a detail page, from props only: the object's header (back, name, status, facts, one action) and its sections.
export function DetailTemplate({ back, eyebrow, title, status, meta, action, sections }: Readonly<DetailTemplateProps>) {
  return (
    <DetailLayout
      className="w-full"
      back={<a href={back.href}>{back.label}</a>}
      eyebrow={eyebrow}
      title={title}
      status={<Badge tone={status.tone}>{status.label}</Badge>}
      meta={meta}
      actions={<Button size="sm" variant="primary" onClick={action.onAction}>{action.label}</Button>}
    >
      {sections.map((section) => (
        <DetailSection key={section.id} title={section.title}>
          <p className="m-0 text-sm text-fg-secondary">{section.body}</p>
        </DetailSection>
      ))}
    </DetailLayout>
  );
}

export default function DetailPageTemplate() {
  return (
    <DetailTemplate
      back={{ label: "← Clients", href: "#clients" }}
      eyebrow="Client"
      title="Gagnon & fils"
      status={{ label: "To follow up", tone: "warning" }}
      meta="Laval · client since 2024"
      action={{ label: "New invoice", onAction: () => undefined }}
      sections={[{ id: "inv", title: "Invoices", body: "One invoice is waiting for payment: $640, 9 days late." }, { id: "visits", title: "Visits", body: "Next visit: Thursday at 2:00 PM." }]}
    />
  );
}
