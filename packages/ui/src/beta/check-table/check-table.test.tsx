import { act, cleanup, render, screen } from "@testing-library/react";

import ChecksExample from "../../../registry/examples/beta/check-table/checks";
import MistakesExample from "../../../registry/examples/beta/gate-lane/mistakes";
import { axeViolations } from "../../test/axe";
import { stubClock } from "../../test/frames";
import { stubMotion } from "../../test/motion";
import { sendLaneCase } from "../gate-lane/lane-event";
import { CheckTable } from "./check-table";

beforeEach(() => {
  stubMotion();
  stubClock();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.kzLaneCase;
});

const columns = [
  { id: "a", title: "Hand-in", when: "When it says done", lines: ["The ticket is named", "A proof for each result"] },
  { id: "b", title: "A person", when: "Before the start", lines: ["Money"], person: true },
];
const hits = { proof: { column: "a", line: 1 }, money: { column: "b", line: 0 } };
const lit = () => screen.queryAllByRole("listitem", { current: true }).map((line) => line.textContent);

describe("CheckTable", () => {
  it("names the line that stops the case the page gives it", () => {
    render(<ChecksExample />);
    expect(lit()).toEqual(["A proof for each promised result"]);
    expect(screen.getByRole("status").textContent).toBe("Hand-in : A proof for each promised result");
  });

  it("follows the lane of the page, and a case with no line lights nothing", () => {
    render(<CheckTable label="Checks" columns={columns} hits={hits} />);
    expect(lit()).toEqual([]);
    act(() => sendLaneCase("money"));
    expect(lit()).toEqual(["Money"]);
    act(() => sendLaneCase("unknown"));
    expect(lit()).toEqual([]);
  });

  it("mounted after the lane, it lights the case the lane already shows", () => {
    render(
      <>
        <MistakesExample />
        <CheckTable label="Checks" columns={columns} hits={{ secret: { column: "a", line: 0 } }} />
      </>,
    );
    expect(lit()).toEqual(["The ticket is named"]);
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<ChecksExample />).container)).toEqual([]);
  });
});
