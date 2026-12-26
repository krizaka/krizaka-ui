import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { axeViolations } from "../../test/axe";

// The television's file, whose download fails until `online`: what an old tab meets after a deployment.
const network = vi.hoisted(() => ({ online: false, asked: 0 }));
vi.mock("@krizaka/ui/retro-tv", () => ({
  get RetroTv() {
    network.asked += 1;
    if (!network.online) {
      throw new TypeError("Failed to fetch dynamically imported module");
    }
    return ({ title }: { title: string }) => <section className="kz-rtv" aria-label={title} />;
  },
}));

import { HeroSection } from "../hero";

const hero = <HeroSection variant="tv" title="The shop" tv={{ src: "/clip.mp4", title: "Latest video" }} />;

beforeEach(() => {
  network.online = false;
  network.asked = 0;
});

describe("the television when its file cannot be downloaded (krizaka-internal#8263)", () => {
  it("keeps the page, and the box of the television's own size", async () => {
    const { container } = render(hero);
    await vi.waitFor(() => expect(network.asked).toBe(1));
    // Long enough for the refusal to reach the page, were it thrown at it (React waits up to 300 ms before it draws again).
    await act(() => new Promise((resolve) => setTimeout(resolve, 500)));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("The shop");
    expect(container.querySelector("[data-tv-box]")).toBeTruthy();
    expect(container.querySelector(".kz-rtv")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("draws the television the next time one is on the page, once the file can be read", async () => {
    const { unmount } = render(hero);
    await vi.waitFor(() => expect(network.asked).toBe(1));
    unmount();
    network.online = true;
    render(hero);
    expect(await screen.findByRole("region", { name: "Latest video" })).toBeTruthy();
  });
});
