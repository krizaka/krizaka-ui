import { type ApiKeyRow,ApiKeysSection } from "@krizaka/ui/account-settings";
import * as React from "react";

const base = { scopes: ["read"], expiresAt: null, lastUsedAt: null, revokedAt: null };
const KEYS: ApiKeyRow[] = [
  { ...base, id: "1", name: "Intégration comptable", hint: "yzk_1a2b3c4d5e6f", createdAt: "2026-10-02T00:00:00Z", lastUsedAt: "2026-12-08T00:00:00Z", status: "active" },
  { ...base, id: "2", name: "Ancien script", hint: "yzk_7a8b9c0d1e2f", createdAt: "2026-08-14T00:00:00Z", status: "rotated" },
  { ...base, id: "3", name: "Essai", hint: "yzk_3f4e5d6c7b8a", createdAt: "2026-06-01T00:00:00Z", expiresAt: "2026-09-01T00:00:00Z", status: "expired" },
  { ...base, id: "4", name: "Poste perdu", hint: "yzk_9z8y7x6w5v4u", createdAt: "2026-07-20T00:00:00Z", revokedAt: "2026-11-02T00:00:00Z", status: "revoked" },
];
const LABELS = {
  title: "Clés d'API", description: "Une clé laisse un programme agir pour votre compte.", empty: "Aucune clé pour l'instant.",
  nameLabel: "Nom de la clé", create: "Créer une clé", creating: "Création…", revoke: "Révoquer", rotate: "Renouveler", copy: "Copier",
  done: "Je l'ai copiée", tokenTitle: "Copiez votre clé maintenant", tokenHelp: "Elle n'est affichée qu'une fois.", tokenLabel: "Votre nouvelle clé",
  createFailed: "Impossible de créer la clé.", status: { active: "Active", rotated: "Renouvelée", expired: "Expirée", revoked: "Révoquée" },
  createdOn: (date: string) => `Créée le ${date}`, lastUsed: (date: string | null) => (date ? `Utilisée le ${date}` : "Jamais utilisée"),
  expiresOn: (date: string) => `Expire le ${date}`, revokeLabel: (name: string) => `Révoquer ${name}`, rotateLabel: (name: string) => `Renouveler ${name}`,
};
const formatDate = (iso: string) => new Intl.DateTimeFormat("fr-CA", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(iso));

export default function ApiKeys() {
  const [keys, setKeys] = React.useState(KEYS);
  const change = (id: string, status: ApiKeyRow["status"]) => setKeys((all) => all.map((key) => (key.id === id ? { ...key, status } : key)));
  const onCreate = async (name: string) => {
    setKeys((all) => [{ ...base, id: String(all.length + 1), name, hint: "yzk_0d1e2f3a4b5c", createdAt: "2026-12-10T00:00:00Z", status: "active" }, ...all]);
    return { token: "yzk_0d1e2f3a4b5c.demo-token-shown-once" };
  };
  return <ApiKeysSection keys={keys} labels={LABELS} formatDate={formatDate} onCreate={onCreate} onRevoke={(id) => change(id, "revoked")} onRotate={(id) => change(id, "rotated")} />;
}
