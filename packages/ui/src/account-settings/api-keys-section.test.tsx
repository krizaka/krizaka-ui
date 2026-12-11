import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { axeViolations } from "../test/axe";
import { type ApiKeyRow, ApiKeysSection, type ApiKeysSectionLabels } from "./index";

const labels: ApiKeysSectionLabels = {
  title: "API keys",
  description: "Keys let a program act for your account.",
  empty: "No API keys yet.",
  nameLabel: "Key name",
  create: "Create a key",
  creating: "Creating…",
  revoke: "Revoke",
  rotate: "Rotate",
  copy: "Copy",
  done: "I have copied it",
  tokenTitle: "Copy your key now",
  tokenHelp: "It is shown once and cannot be read again.",
  tokenLabel: "Your new key",
  createFailed: "Could not create the key.",
  status: { active: "Active", rotated: "Rotated", expired: "Expired", revoked: "Revoked" },
  createdOn: (date) => `Created ${date}`,
  lastUsed: (date) => (date ? `Last used ${date}` : "Never used"),
  expiresOn: (date) => `Expires ${date}`,
  revokeLabel: (name) => `Revoke ${name}`,
  rotateLabel: (name) => `Rotate ${name}`,
};

const base = { scopes: ["read"], expiresAt: null, createdAt: "2026-11-01T00:00:00Z", lastUsedAt: null, revokedAt: null };
const keys: ApiKeyRow[] = [
  { ...base, id: "1", name: "CI", hint: "yzk_aaaa1111", status: "active" },
  { ...base, id: "2", name: "Old CI", hint: "yzk_bbbb2222", status: "rotated" },
  { ...base, id: "3", name: "Backup", hint: "yzk_cccc3333", status: "expired", expiresAt: "2026-12-01T00:00:00Z" },
  { ...base, id: "4", name: "Leaked", hint: "yzk_dddd4444", status: "revoked", revokedAt: "2026-11-20T00:00:00Z" },
];
const formatDate = (iso: string) => iso.slice(0, 10);

describe("ApiKeysSection", () => {
  it("says it is empty", () => {
    render(<ApiKeysSection keys={[]} labels={labels} formatDate={formatDate} onCreate={vi.fn()} />);
    expect(screen.getByText("No API keys yet.")).toBeTruthy();
  });

  it("shows every state with its label, hint and dates; only a usable key can be revoked", async () => {
    const { container } = render(<ApiKeysSection keys={keys} labels={labels} formatDate={formatDate} onCreate={vi.fn()} onRevoke={vi.fn()} onRotate={vi.fn()} />);
    for (const label of ["Active", "Rotated", "Expired", "Revoked"]) expect(screen.getByText(label)).toBeTruthy();
    expect(screen.getByText("yzk_aaaa1111")).toBeTruthy();
    expect(screen.getAllByText(/Never used/)[0]).toBeTruthy();
    expect(screen.getByText(/Expires 2026-12-01/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Revoke CI" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Revoke Old CI" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Revoke Backup" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Revoke Leaked" })).toBeNull();
    expect(screen.getByRole("button", { name: "Rotate CI" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Rotate Old CI" })).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("calls onRevoke and onRotate with the key id", () => {
    const onRevoke = vi.fn();
    const onRotate = vi.fn();
    render(<ApiKeysSection keys={keys} labels={labels} formatDate={formatDate} onCreate={vi.fn()} onRevoke={onRevoke} onRotate={onRotate} />);
    fireEvent.click(screen.getByRole("button", { name: "Revoke CI" }));
    fireEvent.click(screen.getByRole("button", { name: "Rotate CI" }));
    expect(onRevoke).toHaveBeenCalledWith("1");
    expect(onRotate).toHaveBeenCalledWith("1");
  });

  it("shows the token once after onCreate, and never again once dismissed", async () => {
    const onCreate = vi.fn().mockResolvedValue({ token: "yzk_SECRET-TOKEN" });
    render(<ApiKeysSection keys={[]} labels={labels} formatDate={formatDate} onCreate={onCreate} />);
    fireEvent.change(screen.getByLabelText("Key name"), { target: { value: "Deploy" } });
    fireEvent.click(screen.getByRole("button", { name: "Create a key" }));
    expect(onCreate).toHaveBeenCalledWith("Deploy");
    const token = await screen.findByLabelText("Your new key");
    expect((token as HTMLInputElement).value).toBe("yzk_SECRET-TOKEN");
    fireEvent.click(screen.getByRole("button", { name: "I have copied it" }));
    await waitFor(() => expect(screen.queryByText("yzk_SECRET-TOKEN")).toBeNull());
    expect(screen.queryByLabelText("Your new key")).toBeNull();
  });

  it("says when the creation fails, and shows no token", async () => {
    const onCreate = vi.fn().mockRejectedValue(new Error("no"));
    render(<ApiKeysSection keys={[]} labels={labels} formatDate={formatDate} onCreate={onCreate} />);
    fireEvent.change(screen.getByLabelText("Key name"), { target: { value: "Deploy" } });
    fireEvent.click(screen.getByRole("button", { name: "Create a key" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Could not create the key.");
    expect(screen.queryByLabelText("Your new key")).toBeNull();
  });

  it("needs a name to create", () => {
    const onCreate = vi.fn();
    render(<ApiKeysSection keys={[]} labels={labels} formatDate={formatDate} onCreate={onCreate} />);
    fireEvent.click(screen.getByRole("button", { name: "Create a key" }));
    expect(onCreate).not.toHaveBeenCalled();
  });
});
