"use client";

import { Button } from "@krizaka/ui/button";
import { EmptyState } from "@krizaka/ui/empty-state";
import type * as React from "react";

export interface EmptyTemplateProps {
  title: string;
  description: string;
  action: { label: string; onAction: () => void };
  /** The product's mark (its mascot or icon), decorative. */
  icon?: React.ReactNode;
}

// TEMPLATE — a page with nothing to show yet: what is empty, why, and the one thing to do next.
export function EmptyTemplate({ title, description, action, icon }: Readonly<EmptyTemplateProps>) {
  return (
    <EmptyState icon={icon} title={title} description={description} action={<Button variant="primary" size="sm" onClick={action.onAction}>{action.label}</Button>} />
  );
}

export default function EmptyPageTemplate() {
  return <EmptyTemplate title="No videos yet" description="The videos you publish appear here." action={{ label: "Publish a video", onAction: () => undefined }} />;
}
