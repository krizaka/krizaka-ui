import { type QueryClient, useQuery } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";

import { clearSession, createQueryClient } from "../src/client";
import { KrizakaQueryProvider } from "../src/react";
import { SessionBoundary } from "../src/session-boundary";

function Secret({ load }: { load: () => Promise<string> }) {
  const { data } = useQuery({ queryKey: ["secret"], queryFn: load, staleTime: Infinity });
  return <p>secret {data ?? "…"}</p>;
}

const tree = (client: QueryClient, sessionId: string | null, load: () => Promise<string>) => (
  <KrizakaQueryProvider client={client}>
    <SessionBoundary sessionId={sessionId}>
      <Secret load={load} />
    </SessionBoundary>
  </KrizakaQueryProvider>
);

describe("clearSession", () => {
  it("empties the query and mutation caches", () => {
    const client = createQueryClient();
    client.setQueryData(["a"], 1);
    clearSession(client);
    expect(client.getQueryCache().getAll()).toHaveLength(0);
    expect(client.getMutationCache().getAll()).toHaveLength(0);
  });

  it("cancels a request in flight", () => {
    const client = createQueryClient();
    let aborted = false;
    void client.fetchQuery({
      queryKey: ["slow"],
      queryFn: ({ signal }) =>
        new Promise((_resolve, reject) => {
          signal.addEventListener("abort", () => {
            aborted = true;
            reject(new Error("aborted"));
          });
        }),
    }).catch(() => undefined);
    clearSession(client);
    expect(aborted).toBe(true);
    expect(client.getQueryCache().getAll()).toHaveLength(0);
  });
});

describe("SessionBoundary", () => {
  it("shows no cached entry of the previous account after switching", async () => {
    const client = createQueryClient();
    const { rerender } = render(tree(client, "account-a", async () => "for A"));
    await screen.findByText("secret for A");

    let release: (value: string) => void = () => undefined;
    rerender(tree(client, "account-b", () => new Promise<string>((resolve) => (release = resolve))));
    expect(screen.queryByText("secret for A")).toBeNull();
    expect(client.getQueryData(["secret"])).toBeUndefined();
    release("for B");
    await screen.findByText("secret for B");
  });

  it("keeps the cache while the session does not change", async () => {
    const client = createQueryClient();
    const { rerender } = render(tree(client, "account-a", async () => "for A"));
    await screen.findByText("secret for A");
    rerender(tree(client, "account-a", async () => "other"));
    expect(screen.getByText("secret for A")).toBeTruthy();
  });

  it("clears on sign-out (no session)", async () => {
    const client = createQueryClient();
    const { rerender } = render(tree(client, "account-a", async () => "for A"));
    await screen.findByText("secret for A");
    rerender(tree(client, null, async () => "anon"));
    expect(client.getQueryData(["secret"])).toBeUndefined();
  });
});
