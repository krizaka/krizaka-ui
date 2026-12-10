import { AccountMenu } from "@krizaka/ui/account-menu";
import { AppShell } from "@krizaka/ui/app-shell";

export interface AppMenuTemplateProps {
  name: string;
  title: string;
  sections: readonly { id: string; label: string; href: string; current?: boolean }[];
  account: { label: string; name: string; email: string; signOut: string; onSignOut: () => void };
  children?: React.ReactNode;
}

const dot = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="12" r="7" /></svg>;

// TEMPLATE — the shell of an app with its account menu in the header, from props only: sections, account, content.
export function AppMenuTemplate({ name, title, sections, account, children }: Readonly<AppMenuTemplateProps>) {
  const { onSignOut, signOut, ...who } = account;
  return (
    <AppShell.Root className="min-h-[32rem]">
      <AppShell.Sidebar label={name} brand={name} collapseLabels={["−", "+"]} closeLabel="×">
        {sections.map((s) => <AppShell.Item key={s.id} href={s.href} icon={dot} label={s.label} current={s.current} />)}
      </AppShell.Sidebar>
      <AppShell.Body>
        <AppShell.Header title={title} menuLabel="☰" actions={<AccountMenu {...who} signOut={{ label: signOut, onSelect: onSignOut }} />} />
        <AppShell.Main>{children}</AppShell.Main>
      </AppShell.Body>
    </AppShell.Root>
  );
}

export default function AppShellMenuTemplate() {
  return <AppMenuTemplate name="Kridoc" title="Documents" sections={[{ id: "docs", label: "Documents", href: "#docs", current: true }, { id: "share", label: "Shared", href: "#share" }]} account={{ label: "Account", name: "Nadia Bouzid", email: "nadia@example.com", signOut: "Sign out", onSignOut: () => undefined }} />;
}
