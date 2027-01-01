import { cleanup, render, screen, within } from "@testing-library/react";

import ExchangesExample from "../../../registry/examples/beta/exchange-line/exchanges";
import { axeViolations } from "../../test/axe";

afterEach(cleanup);

describe("ExchangeLine", () => {
  it("each place has its heading, both lines and its verdict, in order", () => {
    render(<ExchangesExample />);
    const places = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(places.map((place) => within(place).getByRole("heading").textContent)).toEqual(["At every step.", "On GitHub.", "And now it passes."]);
    expect(places[0]!.textContent).toContain("The agent> printing the key to check.");
    expect(places[0]!.textContent).toContain("The check> no. use it without showing it.Not like that.");
  });

  it("only the exchange that passes is marked so", () => {
    render(<ExchangesExample />);
    expect(screen.getAllByRole("listitem").map((place) => place.hasAttribute("data-passed"))).toEqual([false, false, true]);
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<ExchangesExample />).container)).toEqual([]);
  });
});
