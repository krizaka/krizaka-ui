"use client";

import { Button } from "@krizaka/ui/button";
import { EmptyState } from "@krizaka/ui/empty-state";

export interface EmptyTemplateProps {
  title: string;
  description: string;
  action: { label: string; onAction: () => void };
}

// TEMPLATE — a page with nothing to show yet: what is empty, why, and the one thing to do next.
export function EmptyTemplate({ title, description, action }: Readonly<EmptyTemplateProps>) {
  return (
    <EmptyState title={title} description={description} action={<Button variant="primary" size="sm" onClick={action.onAction}>{action.label}</Button>} />
  );
}

export default function EmptyPageTemplate() {
  return <EmptyTemplate title="No videos yet" description="The videos you publish appear here." action={{ label: "Publish a video", onAction: () => undefined }} />;
}
