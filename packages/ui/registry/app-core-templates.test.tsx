import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { axeViolations } from "../src/test/axe";
import { AccountTemplate } from "./examples/account-settings/account-template";
import { AppMenuTemplate } from "./examples/app-shell/app-menu-template";
import { EntryTemplate } from "./examples/auth-layout/entry-template";

const entry = {
  brand: "Kridoc",
  title: "Bon retour",
  description: "Connectez-vous.",
  emailLabel: "Courriel",
  passwordLabel: "Mot de passe",
  submitLabel: "Entrer",
  footer: "Pas de compte ?",
};

describe("the app-core templates render from their props only", () => {
  it("the entry screen shows the words it is given and hands the values to onSubmit", async () => {
    const onSubmit = vi.fn();
    const { container } = render(<EntryTemplate {...entry} onSubmit={onSubmit} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Bon retour");
    await userEvent.type(screen.getByLabelText("Courriel"), "a@b.co");
    await userEvent.type(screen.getByLabelText("Mot de passe"), "secret-1");
    await userEvent.click(screen.getByRole("button", { name: "Entrer" }));
    expect(onSubmit).toHaveBeenCalledWith({ email: "a@b.co", password: "secret-1" });
    expect(container.textContent).not.toContain("Welcome back");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("the account page shows the person it is given and saves the edited name", async () => {
    const onSave = vi.fn();
    const { container } = render(
      <AccountTemplate name="Nadia" email="nadia@example.com" language="fr" languages={[{ code: "fr", name: "Français" }, { code: "en", name: "English" }]} copy={{ title: "Compte", nameLabel: "Votre nom", languageLabel: "Langue", verified: "Adresse vérifiée", save: { save: "Enregistrer", saving: "…", saved: "Enregistré", error: "Échec", undo: "Annuler", discard: "Rétablir" } }} onSave={onSave} />,
    );
    expect(screen.getByText("nadia@example.com")).toBeTruthy();
    const name = screen.getByLabelText("Votre nom");
    await userEvent.clear(name);
    await userEvent.type(name, "Nadia B");
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer" }));
    expect(onSave).toHaveBeenCalledWith({ name: "Nadia B", language: "fr" });
    expect(await axeViolations(container)).toEqual([]);
  });

  it("the app shell lists the sections it is given and puts the account menu in the header", async () => {
    const onSignOut = vi.fn();
    const { container } = render(
      <AppMenuTemplate
        name="Kridoc"
        sections={[{ id: "docs", label: "Documents", href: "#docs", current: true }, { id: "share", label: "Partages", href: "#share" }]}
        account={{ label: "Compte", name: "Nadia", email: "nadia@example.com", signOut: "Se déconnecter", onSignOut }}
        title="Documents"
      />,
    );
    expect(screen.getByRole("link", { name: /Documents/ }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: /Partages/ })).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: /Compte/ }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Se déconnecter" }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
    expect(await axeViolations(container)).toEqual([]);
  });
});
