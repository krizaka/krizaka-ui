"use client";

import { AuthLayout } from "@krizaka/ui/auth-layout";
import { Button } from "@krizaka/ui/button";
import { Field, Input } from "@krizaka/ui/field";
import * as React from "react";

export interface EntryTemplateProps {
  brand: React.ReactNode;
  title: string;
  description?: string;
  emailLabel: string;
  passwordLabel: string;
  submitLabel: string;
  footer?: React.ReactNode;
  legal?: React.ReactNode;
  promise?: React.ReactNode;
  onSubmit: (values: { email: string; password: string }) => void;
}

// TEMPLATE — the entry screen of an app, from props only: its words, its brand, what happens on submit.
export function EntryTemplate({ emailLabel, passwordLabel, submitLabel, onSubmit, ...layout }: Readonly<EntryTemplateProps>) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  return (
    <AuthLayout {...layout}>
      <form className="flex flex-col gap-4" onSubmit={(event) => { event.preventDefault(); onSubmit({ email, password }); }}>
        <Field.Root>
          <Field.Label htmlFor="entry-email">{emailLabel}</Field.Label>
          <Input id="entry-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field.Root>
        <Field.Root>
          <Field.Label htmlFor="entry-password">{passwordLabel}</Field.Label>
          <Input id="entry-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </Field.Root>
        <Button type="submit" variant="primary" size="lg" className="w-full">{submitLabel}</Button>
      </form>
    </AuthLayout>
  );
}

export default function AuthLayoutEntryTemplate() {
  return <EntryTemplate brand="Kridoc" promise="Your documents, in order." title="Welcome back" description="Sign in." emailLabel="Email" passwordLabel="Password" submitLabel="Sign in" footer="No account yet? Create one" onSubmit={() => undefined} />;
}
