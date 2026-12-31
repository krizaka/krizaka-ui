import { cleanup, render, screen } from "@testing-library/react";

import ClaimsExample from "../../../registry/examples/beta/word-marks/claims";
import TitleExample from "../../../registry/examples/beta/word-marks/title";
import { axeViolations } from "../../test/axe";

afterEach(cleanup);

describe("the word marks", () => {
  it("a struck claim says it is struck", () => {
    render(<ClaimsExample />);
    const [first] = screen.getAllByRole("listitem");
    expect(first!.textContent).toMatch(/^We do not say: Twice as fast\./);
    expect(first!.querySelector("s")!.textContent).toBe("Twice as fast.");
    expect(first!.textContent).toContain("We measured nothing.");
  });

  it("the zigzag adds nothing to the title's name", () => {
    render(<TitleExample />);
    expect(screen.getByRole("heading", { name: "Agents that ship. A person who decides." })).toBeTruthy();
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<ClaimsExample />).container)).toEqual([]);
  });
});
