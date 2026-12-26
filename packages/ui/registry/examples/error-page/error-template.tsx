"use client";

import { Button } from "@krizaka/ui/button";
import { ErrorPage } from "@krizaka/ui/error-page";
import type * as React from "react";

export interface ErrorTemplateProps {
  code: string;
  title: string;
  text: string;
  retry: { label: string; onAction: () => void };
  home: { label: string; href: string };
  /** The product's mascot beside the code. */
  mascot?: React.ReactNode;
}

// TEMPLATE — an error page, from props only: what happened, a retry and a way back; never a dead end.
export function ErrorTemplate({ code, title, text, retry, home, mascot }: Readonly<ErrorTemplateProps>) {
  return (
    <ErrorPage
      code={code}
      mascot={mascot}
      title={title}
      text={text}
      actions={
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="primary" onClick={retry.onAction}>{retry.label}</Button>
          <a href={home.href} className="inline-flex items-center px-3 text-sm text-fg underline">{home.label}</a>
        </div>
      }
    />
  );
}

export default function ErrorPageTemplate() {
  return <ErrorTemplate code="500" title="Something went wrong on our side" text="Try again in a moment, or go back home." retry={{ label: "Try again", onAction: () => undefined }} home={{ label: "Home", href: "#home" }} />;
}
