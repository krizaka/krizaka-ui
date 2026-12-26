"use client";

import { ProductLogo } from "@krizaka/ui";
import { AppFrame, type AppFrameProps } from "@krizaka/ui/app-frame";
import { Badge } from "@krizaka/ui/badge";
import { Button } from "@krizaka/ui/button";

// One address, `help`: « ? » in the top bar at every width (« ? Aide » from 1024 px) and the same link in the account menu.
export default function AppFrameHelp(props: Readonly<Partial<AppFrameProps>>) {
  return (
    <AppFrame
      name="Folioviv"
      accent="folioviv"
      mark={<ProductLogo id="folioviv" size={22} animated={false} />}
      homeHref="#home"
      locale="fr"
      help={{ href: "https://docs.example.com/fr" }}
      sections={[
        { id: "home", label: "Accueil", href: "#home", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M4 11 12 4l8 7v9H4z" /></svg> },
        { id: "agenda", label: "Agenda", href: "#agenda", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" /></svg> },
      ]}
      currentId="home"
      chips={<Badge>Dev</Badge>}
      search={{ label: "Rechercher un client", onOpen: () => {} }}
      primary={<Button size="sm" shape="cut">Réserver</Button>}
      account={{ name: "Nadia", email: "nadia@example.com", links: { settings: { href: "#settings" } }, onSignOut: () => {} }}
      theme={false}
      touchTargets
      {...props}
    >
      <main id="content" tabIndex={-1} className="p-4 text-sm text-fg-secondary md:p-6">Les réservations du jour.</main>
    </AppFrame>
  );
}
