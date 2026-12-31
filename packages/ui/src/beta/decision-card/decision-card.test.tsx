import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import OnHoldExample from "../../../registry/examples/beta/decision-card/on-hold";
import { axeViolations } from "../../test/axe";

afterEach(cleanup);
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

describe("DecisionCard", () => {
  it("an answer is said and can be taken back", () => {
    render(<OnHoldExample />);
    const said = screen.getByRole("status");
    expect(said.textContent).toContain("It waits.");
    press("Say yes");
    expect(said.textContent).toContain("It starts.");
    expect(screen.queryByRole("button", { name: "Say yes" })).toBeNull();
    press("Put back on hold");
    expect(said.textContent).toContain("It waits.");
    press("Say no");
    expect(said.textContent).toContain("Nothing was touched.");
  });

  it("the focus follows the buttons, and is not taken at the start", () => {
    render(<OnHoldExample />);
    expect(document.activeElement).toBe(document.body);
    press("Say no");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Put back on hold" }));
    press("Put back on hold");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Say yes" }));
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<OnHoldExample />).container)).toEqual([]);
  });
});
