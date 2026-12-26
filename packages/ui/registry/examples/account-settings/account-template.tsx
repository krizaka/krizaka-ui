"use client";

import { AccountProfileCard, LanguagePicker } from "@krizaka/ui/account-settings";
import { Field, Input } from "@krizaka/ui/field";
import { SettingsLayout, SettingsRow, SettingsSection } from "@krizaka/ui/settings-layout";
import * as React from "react";

type SectionSaveLabels = NonNullable<React.ComponentProps<typeof SettingsSection>["save"]>["labels"];

export interface AccountTemplateProps {
  name: string;
  email: string;
  language: string;
  languages: readonly { code: string; name: string }[];
  copy: { title: string; nameLabel: string; languageLabel: string; verified: string; save: SectionSaveLabels };
  onSave: (values: { name: string; language: string }) => void;
}

// TEMPLATE — an account page, from props only: the person, the words, what saving does.
export function AccountTemplate({ name, email, language, languages, copy, onSave }: Readonly<AccountTemplateProps>) {
  const [draft, setDraft] = React.useState({ name, language });
  const save = { dirty: true, status: "idle" as const, labels: copy.save, onSave: () => onSave(draft), onDiscard: () => setDraft({ name, language }), onUndo: () => undefined };
  return (
    <SettingsLayout variant="flat" className="w-full" title={copy.title} nav={[]} navLabel={copy.title}>
      <SettingsSection variant="flat" title={copy.title} save={save}>
        <SettingsRow label={<AccountProfileCard compact name={draft.name} email={email} verified verifiedLabel={copy.verified} unverifiedLabel={copy.verified} />} />
        <SettingsRow label={copy.nameLabel} htmlFor="account-name">
          <Field.Root><Input id="account-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></Field.Root>
        </SettingsRow>
        <SettingsRow label={copy.languageLabel}>
          <LanguagePicker showLabel={false} label={copy.languageLabel} value={draft.language} onValueChange={(next) => setDraft({ ...draft, language: next })} languages={languages} />
        </SettingsRow>
      </SettingsSection>
    </SettingsLayout>
  );
}

export default function AccountSettingsTemplate() {
  return <AccountTemplate name="Nadia Bouzid" email="nadia@example.com" language="en" languages={[{ code: "en", name: "English" }, { code: "fr", name: "Français" }]} copy={{ title: "Settings", nameLabel: "Name", languageLabel: "Language", verified: "Verified address", save: { save: "Save", saving: "Saving…", saved: "Saved", error: "Could not save.", undo: "Undo", discard: "Discard" } }} onSave={() => undefined} />;
}
