import { cleanup, render, screen, within } from "@testing-library/react";

import NoticesExample from "../../../registry/examples/beta/plain-figures/notices";
import PlacesExample from "../../../registry/examples/beta/plain-figures/places";
import { axeViolations } from "../../test/axe";

afterEach(cleanup);

describe("the plain figures", () => {
  it("one notice stays, and says what became of it", () => {
    render(<NoticesExample />);
    const kept = screen.getAllByRole("listitem").filter((row) => row.hasAttribute("data-kept"));
    expect(kept.map((row) => row.textContent)).toEqual(["A check stopped answeringTaken on"]);
  });

  it("the three places are read in order, the helpers under the middle one", () => {
    const { container } = render(<PlacesExample />);
    const places = [...container.querySelectorAll<HTMLElement>("ol > li")];
    expect(places.map((place) => within(place).queryAllByRole("listitem").length)).toEqual([0, 2, 0]);
    expect(places.map((place) => place.querySelector("strong")!.textContent)).toEqual(["Those who decide", "Krizaka Agents", "GitHub"]);
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<PlacesExample />).container)).toEqual([]);
    cleanup();
    expect(await axeViolations(render(<NoticesExample />).container)).toEqual([]);
  });
});
