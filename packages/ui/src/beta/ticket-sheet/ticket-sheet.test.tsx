import { cleanup, render, screen } from "@testing-library/react";

import SheetExample from "../../../registry/examples/beta/ticket-sheet/sheet";
import { axeViolations } from "../../test/axe";
import { TicketSheet } from "./ticket-sheet";

afterEach(cleanup);

describe("TicketSheet", () => {
  it("each promise is a term with its words and its state", () => {
    const { container } = render(<SheetExample />);
    expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual(["Done when", "The change", "The proof", "The review"]);
    expect([...container.querySelectorAll<HTMLElement>("[data-state]")].map((row) => row.dataset.state)).toEqual(["done", "now", "refused", "todo"]);
    expect(container.textContent).toContain("None. Nothing shows the result.");
    expect(container.textContent).toContain("example");
  });

  it("a row that changes is announced, unless the story plays by itself", () => {
    const rows = [{ label: "The proof", value: "Not asked yet.", state: "todo" as const }];
    const live = (value?: "off" | "polite") => render(<TicketSheet eyebrow="The ticket" title="A ticket" rows={rows} live={value} />).container.querySelector("dl")!.getAttribute("aria-live");
    expect(live("polite")).toBe("polite");
    expect(live("off")).toBe("off");
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<SheetExample />).container)).toEqual([]);
  });
});
