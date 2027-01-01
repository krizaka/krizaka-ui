import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";

import DeparturesExample from "../../../registry/examples/beta/departures-board/departures";
import { axeViolations } from "../../test/axe";
import { JOURNEY_STEP_EVENT, type JourneyStepEvent, type JourneyStepId } from "../journey-scene/journey-step";
import { DeparturesBoard, type DeparturesBoardProps } from "./departures-board";

afterEach(cleanup);

const scene = (step: JourneyStepId, running = true) => act(() => void document.dispatchEvent(new CustomEvent<JourneyStepEvent>(JOURNEY_STEP_EVENT, { detail: { step, settled: false, running } })));
const rows = () => screen.getAllByRole("button").map((row) => row.textContent);

describe("DeparturesBoard", () => {
  it("says it is a demonstration, and names each column for a reader who does not see them", () => {
    render(<DeparturesExample />);
    expect(screen.getByRole("region", { name: "Departures" }).textContent).toContain("Demonstration");
    expect(rows()[3]).toBe("Train : Close the old accountsStation : At the startState : Waits for a person");
  });

  it("cannot be written without its demonstration label", () => {
    const given = {} as Omit<DeparturesBoardProps, "demo">;
    // @ts-expect-error the label that says it is a demonstration is mandatory
    const board = <DeparturesBoard {...given} />;
    expect(board.props).not.toHaveProperty("demo");
  });

  it("has no clock: nothing changes until the scene changes step", () => {
    vi.useFakeTimers();
    render(<DeparturesExample />);
    const before = rows();
    act(() => vi.advanceTimersByTime(60_000));
    expect(rows()).toEqual(before);
    vi.useRealTimers();
  });

  it("the scene's own train follows it, and one other train goes a state further at each step", () => {
    render(<DeparturesExample />);
    scene("refuse");
    expect(rows()[0]).toContain("Refused, sent back");
    expect(rows()[1]).toContain("Accepted");
    scene("fix");
    expect(rows()[0]).toContain("Being fixed");
    expect(rows()[2]).toContain("Being fixed");
    expect(rows()[3]).toContain("Waits for a person");
  });

  it("a train that arrived leaves again with the next example ticket", () => {
    render(<DeparturesExample />);
    scene("write");
    scene("refuse");
    scene("fix");
    expect(rows()[1]).toContain("Fix a broken link");
    expect(rows()[1]).toContain("On its way");
  });

  it("a paused scene that repeats its step moves nothing", () => {
    render(<DeparturesExample />);
    scene("write");
    const before = rows();
    scene("write", false);
    scene("refuse", false);
    expect(rows()).toEqual(before);
  });

  it("a picked row says why it is there", () => {
    render(<DeparturesExample />);
    const why = screen.getByRole("region").querySelector(".kz-board-why")!;
    expect(why.textContent).toContain("It is the train of the scene above.");
    fireEvent.click(screen.getAllByRole("button")[3]!);
    expect(why.textContent).toBe("This cannot be undone. Nobody will do it for you.");
    expect(screen.getAllByRole("button")[3]!.getAttribute("aria-pressed")).toBe("true");
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<DeparturesExample />).container)).toEqual([]);
  });
});
