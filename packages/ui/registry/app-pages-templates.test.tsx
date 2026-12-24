import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { axeViolations } from "../src/test/axe";
import { ListTemplate } from "./examples/data-table/list-template";
import { DetailTemplate } from "./examples/detail-layout/detail-template";
import { EmptyTemplate } from "./examples/empty-state/empty-template";
import { ErrorTemplate } from "./examples/error-page/error-template";

const listCopy = {
  title: "Factures",
  caption: "Factures",
  columns: { name: "Facture", status: "Statut", amount: "Montant" },
  create: "Nouvelle facture",
  empty: { title: "Aucune facture", description: "Elle apparaît après votre premier paiement." },
  error: { message: "Le chargement a échoué.", retry: "Réessayer" },
};
const rows = [
  { id: "a", name: "INV-1", status: "Payée", amount: "640 $" },
  { id: "b", name: "INV-2", status: "Ouverte", amount: "2 200 $" },
];

describe("the work-page templates render from their props only", () => {
  it("the list shows its rows, its words and hands the create click to onCreate", async () => {
    const onCreate = vi.fn();
    const { container } = render(<ListTemplate copy={listCopy} rows={rows} onCreate={onCreate} onRetry={vi.fn()} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Factures");
    expect(screen.getAllByText("INV-2").length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole("button", { name: "Nouvelle facture" }));
    expect(onCreate).toHaveBeenCalledTimes(1);
    expect(container.textContent).not.toContain("Invoice");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("the list says what to do when empty and offers a retry when it failed", async () => {
    const onRetry = vi.fn();
    const empty = render(<ListTemplate copy={listCopy} rows={[]} onCreate={vi.fn()} onRetry={onRetry} />);
    expect(screen.getByText("Aucune facture")).toBeTruthy();
    expect(await axeViolations(empty.container)).toEqual([]);
    empty.unmount();
    render(<ListTemplate copy={listCopy} rows={[]} failed onCreate={vi.fn()} onRetry={onRetry} />);
    expect(screen.getByText("Le chargement a échoué.")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Réessayer" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("the detail page shows the object it is given, its sections and its action", async () => {
    const onAction = vi.fn();
    const { container } = render(
      <DetailTemplate
        back={{ label: "← Clients", href: "#clients" }}
        eyebrow="Client"
        title="Gagnon & fils"
        status={{ label: "À relancer", tone: "warning" }}
        meta="Laval"
        action={{ label: "Nouvelle facture", onAction }}
        sections={[{ id: "inv", title: "Factures", body: "Une facture attend." }]}
      />,
    );
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Gagnon & fils");
    expect(screen.getByText("À relancer")).toBeTruthy();
    expect(screen.getByText("Une facture attend.")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Nouvelle facture" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("the empty state says its words and runs its action", async () => {
    const onAction = vi.fn();
    const { container } = render(<EmptyTemplate title="Aucune vidéo" description="Elles apparaissent ici." action={{ label: "Publier", onAction }} />);
    expect(screen.getByText("Aucune vidéo")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Publier" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("the error page names what happened and offers a retry and a way back", async () => {
    const onRetry = vi.fn();
    const { container } = render(<ErrorTemplate code="500" title="Un souci de notre côté" text="Réessayez." retry={{ label: "Réessayer", onAction: onRetry }} home={{ label: "Accueil", href: "#home" }} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Un souci de notre côté");
    expect(screen.getByRole("link", { name: "Accueil" })).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Réessayer" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("the list's empty state offers the create action, and the empty and error pages wear the product's mark", async () => {
    const onCreate = vi.fn();
    const list = render(<ListTemplate copy={listCopy} rows={[]} emptyIcon={<svg data-testid="owl" />} onCreate={onCreate} onRetry={vi.fn()} />);
    const creates = screen.getAllByRole("button", { name: "Nouvelle facture" });
    expect(creates).toHaveLength(2);
    await userEvent.click(creates[1]!);
    expect(onCreate).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("owl")).toBeTruthy();
    list.unmount();
    const empty = render(<EmptyTemplate title="Aucune vidéo" description="Elles apparaissent ici." icon={<svg data-testid="beaver" />} action={{ label: "Publier", onAction: vi.fn() }} />);
    expect(screen.getByTestId("beaver")).toBeTruthy();
    empty.unmount();
    render(<ErrorTemplate code="404" mascot={<svg data-testid="bird" />} title="Introuvable" text="Revenez à l'accueil." retry={{ label: "Réessayer", onAction: vi.fn() }} home={{ label: "Accueil", href: "#home" }} />);
    expect(screen.getByTestId("bird")).toBeTruthy();
  });
});

// krizaka-internal#6300 review of #1173: the list template hand-wrote its page title (a second title style beside
// PageHeader's), and the detail template handed click handlers without « use client » (an App Router page refuses it).
describe("every page template is built from the library and runs in a Next page", () => {
  const dir = join(import.meta.dirname, "examples");
  const templates = readdirSync(dir, { recursive: true })
    .map(String)
    .filter((file) => file.endsWith("-template.tsx"))
    .map((file) => [file, readFileSync(join(dir, file), "utf8")] as const);

  it("no template hand-writes its page title: the h1 comes from PageHeader, DetailLayout or ErrorPage", () => {
    expect(templates.length).toBeGreaterThanOrEqual(7);
    expect(templates.filter(([, code]) => /<h1[\s>]/.test(code)).map(([file]) => file)).toEqual([]);
  });

  it("a template that hands an event handler declares « use client »", () => {
    const handing = templates.filter(([, code]) => /\bon[A-Z]\w*=\{/.test(code));
    expect(handing.length).toBeGreaterThan(0);
    expect(handing.filter(([, code]) => !code.startsWith('"use client";')).map(([file]) => file)).toEqual([]);
  });
});
