// An account's API keys: the list in every state, a form to create one, and the new token shown once. No `@krizaka/api-keys`
// import: a row is the shape of its `ApiKeyView`, so a server view is passed as it is. Every word comes in `labels`.
import * as React from "react";

import { Badge, type BadgeProps } from "../badge/badge";
import { Button } from "../button/button";
import { cn } from "../cn";
import { Field, Input } from "../field";

export const API_KEY_STATUS = ["active", "rotated", "expired", "revoked"] as const;
export type ApiKeyStatus = (typeof API_KEY_STATUS)[number];

/** What the section shows of a key: the shape of `ApiKeyView` of `@krizaka/api-keys` (never the hash, never the secret). */
export interface ApiKeyRow {
  id: string;
  name: string;
  /** The first characters of the key: enough to recognise it. */
  hint: string;
  scopes: readonly string[];
  expiresAt: string | null;
  createdAt: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
  status: ApiKeyStatus;
}

export interface ApiKeysSectionLabels {
  title: string;
  description: string;
  empty: string;
  nameLabel: string;
  create: string;
  creating: string;
  revoke: string;
  rotate: string;
  copy: string;
  /** Closes the token panel: “I have copied it”. */
  done: string;
  tokenTitle: string;
  tokenHelp: string;
  tokenLabel: string;
  createFailed: string;
  status: Record<ApiKeyStatus, string>;
  createdOn: (date: string) => string;
  /** `null`: the key was never used. */
  lastUsed: (date: string | null) => string;
  expiresOn: (date: string) => string;
  revokeLabel: (name: string) => string;
  rotateLabel: (name: string) => string;
}

export interface ApiKeysSectionProps {
  /** The account's keys, as `@krizaka/api-keys` views them. */
  keys: readonly ApiKeyRow[];
  /** Every word, translated by the app. */
  labels: ApiKeysSectionLabels;
  /** Formats an ISO date in the viewer's language (the app owns the locale). */
  formatDate: (iso: string) => string;
  /** Creates a key; resolves with its token, which the block shows once. */
  onCreate: (name: string) => Promise<{ token: string }>;
  /** Without it, no revoke button. */
  onRevoke?: (id: string) => void;
  /** Without it, no rotate button. */
  onRotate?: (id: string) => void;
  /** Merged onto the section. */
  className?: string;
}

const TONE: Record<ApiKeyStatus, NonNullable<BadgeProps["tone"]>> = { active: "success", rotated: "warning", expired: "neutral", revoked: "danger" };
const CAN_ROTATE: ReadonlySet<ApiKeyStatus> = new Set(["active"]);
/** A rotated key still works until its grace ends, so it can still be revoked. */
const CAN_REVOKE: ReadonlySet<ApiKeyStatus> = new Set(["active", "rotated"]);

function dates({ key, labels, formatDate }: Readonly<{ key: ApiKeyRow; labels: ApiKeysSectionLabels; formatDate: (iso: string) => string }>): string[] {
  const parts = [labels.createdOn(formatDate(key.createdAt)), labels.lastUsed(key.lastUsedAt ? formatDate(key.lastUsedAt) : null)];
  if (key.expiresAt) parts.push(labels.expiresOn(formatDate(key.expiresAt)));
  return parts;
}

function KeyItem({ item, labels, formatDate, onRevoke, onRotate }: Readonly<Pick<ApiKeysSectionProps, "labels" | "formatDate" | "onRevoke" | "onRotate"> & { item: ApiKeyRow }>) {
  return (
    <li className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="flex min-w-0 flex-col gap-1">
        <p className="m-0 flex flex-wrap items-center gap-2 text-sm font-medium text-fg">
          <span className="min-w-0 truncate">{item.name}</span>
          <Badge tone={TONE[item.status]} dot>
            {labels.status[item.status]}
          </Badge>
        </p>
        <p className="m-0 font-mono text-xs text-fg-secondary">{item.hint}</p>
        <p className="m-0 text-xs text-fg-secondary">{dates({ key: item, labels, formatDate }).join(" · ")}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        {onRotate && CAN_ROTATE.has(item.status) ? (
          <Button size="sm" variant="secondary" aria-label={labels.rotateLabel(item.name)} onClick={() => onRotate(item.id)}>
            {labels.rotate}
          </Button>
        ) : null}
        {onRevoke && CAN_REVOKE.has(item.status) ? (
          <Button size="sm" variant="ghost" aria-label={labels.revokeLabel(item.name)} onClick={() => onRevoke(item.id)}>
            {labels.revoke}
          </Button>
        ) : null}
      </div>
    </li>
  );
}

/** The new token, in a field to copy from. It lives only in the parent's state: closing the panel drops it. */
function TokenPanel({ token, labels, onDone }: Readonly<{ token: string; labels: ApiKeysSectionLabels; onDone: () => void }>) {
  const id = React.useId();
  const copy = () => void navigator.clipboard?.writeText(token);
  return (
    <fieldset aria-label={labels.tokenTitle} className="m-0 flex min-w-0 flex-col gap-2 border border-border-default bg-surface-2 p-4">
      <p className="m-0 text-sm font-medium text-fg">{labels.tokenTitle}</p>
      <p className="m-0 text-sm text-fg-secondary">{labels.tokenHelp}</p>
      <Field.Root>
        <Field.Label htmlFor={id}>{labels.tokenLabel}</Field.Label>
        <Input id={id} readOnly value={token} className="font-mono" onFocus={(event) => event.currentTarget.select()} />
      </Field.Root>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={copy}>
          {labels.copy}
        </Button>
        <Button size="sm" variant="primary" onClick={onDone}>
          {labels.done}
        </Button>
      </div>
    </fieldset>
  );
}

function CreateForm({ labels, onCreate }: Readonly<Pick<ApiKeysSectionProps, "labels" | "onCreate">>) {
  const id = React.useId();
  const [name, setName] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [token, setToken] = React.useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || pending) return;
    setPending(true);
    setFailed(false);
    try {
      setToken((await onCreate(trimmed)).token);
      setName("");
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <form onSubmit={(event) => void submit(event)} className="flex flex-col gap-2 sm:flex-row sm:items-end">
        <Field.Root className="min-w-0 flex-1">
          <Field.Label htmlFor={id}>{labels.nameLabel}</Field.Label>
          <Input id={id} value={name} invalid={failed} onChange={(event) => setName(event.target.value)} />
        </Field.Root>
        <Button type="submit" variant="primary" loading={pending}>
          {pending ? labels.creating : labels.create}
        </Button>
      </form>
      {failed ? <Field.Error>{labels.createFailed}</Field.Error> : null}
      {token ? <TokenPanel token={token} labels={labels} onDone={() => setToken(null)} /> : null}
    </div>
  );
}

/** The API keys section of an account page: the keys, one form to create, the token once. */
export function ApiKeysSection({ keys, labels, formatDate, onCreate, onRevoke, onRotate, className }: Readonly<ApiKeysSectionProps>) {
  return (
    <section aria-label={labels.title} className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-col gap-0.5">
        <h2 className="m-0 text-base font-bold text-fg">{labels.title}</h2>
        <p className="m-0 text-sm text-fg-secondary">{labels.description}</p>
      </div>
      <CreateForm labels={labels} onCreate={onCreate} />
      {keys.length === 0 ? (
        <p className="m-0 text-sm text-fg-secondary">{labels.empty}</p>
      ) : (
        <ul className="m-0 flex list-none flex-col divide-y divide-border-subtle border-y border-border-subtle p-0">
          {keys.map((item) => (
            <KeyItem key={item.id} item={item} labels={labels} formatDate={formatDate} onRevoke={onRevoke} onRotate={onRotate} />
          ))}
        </ul>
      )}
    </section>
  );
}
