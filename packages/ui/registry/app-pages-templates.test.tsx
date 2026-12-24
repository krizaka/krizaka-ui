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
});
