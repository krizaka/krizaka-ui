import { Facts } from "@krizaka/ui/page";

// A measured fact: the figure always comes with its measurement date and its source (a link, or plain text without one).
// A value without `measuredAt` is refused. The words around it (`Measured`, `Mesuré le`) come from the app's catalogue.
export default function PageFactsMeasured() {
  return (
    <div className="grid max-w-xl gap-4">
      <Facts
        aria-label="Measures"
        items={[
          { label: "Uptime", measure: { value: "99.95", unit: "%", measuredAt: "2026-11-03", measuredLabel: "Measured", source: { label: "Status page", href: "https://status.krizaka.com" } } },
          { label: "Bundle", measure: { value: 12.4, unit: "kB", measuredAt: "2026-11-03", measuredLabel: "Measured", source: { label: "size-limit run" } } },
        ]}
      />
      <Facts
        aria-label="Mesures"
        lang="fr"
        items={[{ label: "Disponibilité", measure: { value: "99,95", unit: "%", measuredAt: "2026-11-03", measuredLabel: "Mesuré le", source: { label: "Page d'état", href: "https://status.krizaka.com" } } }]}
      />
    </div>
  );
}
