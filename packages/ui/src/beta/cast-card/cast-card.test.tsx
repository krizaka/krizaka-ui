import { cleanup, render, screen } from "@testing-library/react";

import CastExample from "../../../registry/examples/beta/cast-card/cast";
import RolesExample from "../../../registry/examples/beta/cast-card/roles";
import { axeViolations } from "../../test/axe";
import { CastCard } from "./cast-card";

afterEach(cleanup);

describe("CastCard", () => {
  it("the picture carries its mark, spelled out", () => {
    render(<CastExample />);
    const caption = screen.getByRole("figure");
    expect(caption.querySelector("figcaption abbr")).toBeNull();
    expect(caption.querySelector("abbr")!.textContent).toBe("AI");
    expect(caption.querySelector("abbr")!.title).toBe("Artificial intelligence");
    expect(caption.textContent).toContain("The revieweron the gantryIt reads what another one wrote.");
  });

  it("the quote is optional, the picture keeps its own words", () => {
    const { container } = render(<CastCard picture={<img src="data:," alt="A hoopoe on the platform." />} mark="AI" markLabel="Artificial intelligence" name="Henri" place="on the platform" does="He helps to choose." />);
    expect(container.querySelector("q")).toBeNull();
    expect(screen.getByRole("img", { name: "A hoopoe on the platform." })).toBeTruthy();
  });

  it("the roles are read in order, each verb a heading, and a drawing says nothing", () => {
    const { container } = render(<RolesExample />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((verb) => verb.textContent)).toEqual(["Decides.", "Prepares.", "Writes.", "Refuses."]);
    const [decides, prepares, , refuses] = [...container.querySelectorAll<HTMLElement>(".kz-roles > article")];
    expect(decides!.dataset.look).toBe("night");
    expect(prepares!.querySelectorAll("figure")).toHaveLength(2);
    expect(refuses!.dataset.look).toBe("wide");
    expect(decides!.querySelector("svg")!.closest("[aria-hidden]")).not.toBeNull();
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<CastExample />).container)).toEqual([]);
    cleanup();
    expect(await axeViolations(render(<RolesExample />).container)).toEqual([]);
  });
});
