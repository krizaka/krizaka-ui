import { act, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, vi } from "vitest";

import { axeViolations } from "../../test/axe";
import { type Animated, stubMotion } from "../../test/motion";
import { StepTransition } from "./index";

let played: Animated[];
let motion: ReturnType<typeof stubMotion>;
beforeEach(() => {
  motion = stubMotion();
  played = motion.played;
});
afterEach(() => vi.unstubAllGlobals());

const Card = ({ title, children }: Readonly<{ title: string; children?: ReactNode }>) => (
  <section>
    <h2>{title}</h2>
    {children}
  </section>
);
const Booking = ({ step, focusHeading }: Readonly<{ step: number; focusHeading?: boolean }>) => (
  <StepTransition step={step} focusHeading={focusHeading} data-testid="stage">
    {step === 1 ? <Card key="details" title="Your details" /> : <Card key="code" title={`The code ${step}`} />}
  </StepTransition>
);
const slides = () => played.filter((a) => a.frames.some((f) => "translate" in f));

describe("StepTransition", () => {
  it("arrives from the right going forward and from the left going back, and ends at rest", () => {
    const { rerender } = render(<Booking step={1} />);
    rerender(<Booking step={2} />);
    expect(slides()).toHaveLength(1);
    expect(slides()[0]!.frames).toEqual([{ opacity: 0, translate: "24px" }, { opacity: 1, translate: "0px" }]);
    expect(slides()[0]!.target.textContent).toBe("The code 2");
    rerender(<Booking step={1} />);
    expect(slides()[1]!.frames[0]).toEqual({ opacity: 0, translate: "-24px" });
  });

  it("moves the focus to the heading of the new step, which stays out of the Tab order", async () => {
    const { container, rerender } = render(<Booking step={1} />);
    rerender(<Booking step={2} />);
    const heading = screen.getByRole("heading", { name: "The code 2" });
    expect(document.activeElement).toBe(heading);
    expect(heading.tabIndex).toBe(-1);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("moves nothing and takes no focus at the first render, nor when the same step renders again", () => {
    const { rerender } = render(<Booking step={1} />);
    rerender(<Booking step={1} />);
    expect(played).toEqual([]);
    expect(document.activeElement).toBe(document.body);
  });

  it("the height follows from the old step to the new one, cut on the sides only, and only while it plays", () => {
    const { rerender } = render(<Booking step={1} />);
    const stage = screen.getByTestId("stage");
    motion.resize(stage, 400);
    motion.setHeight(stage, 180);
    rerender(<Booking step={2} />);
    const height = played.find((a) => a.target === stage)!;
    expect(height.frames[0]).toMatchObject({ height: "400px", overflowX: "clip", overflowY: "visible" });
    expect(height.frames[1]).toMatchObject({ height: "180px", overflowX: "clip", overflowY: "visible" });
    expect(stage.getAttribute("style"), "nothing is left on the element").toBeNull();
  });

  it("shows the final step at once under reduced motion, and the focus still goes to its heading", () => {
    motion.reduce();
    const { rerender } = render(<Booking step={1} />);
    rerender(<Booking step={2} />);
    expect(played).toEqual([]);
    expect(document.activeElement).toBe(screen.getByRole("heading", { name: "The code 2" }));
  });

  it("a second change stops the first: the newest step wins", () => {
    const { rerender } = render(<Booking step={1} />);
    rerender(<Booking step={2} />);
    const first = slides()[0]!;
    rerender(<Booking step={3} />);
    expect(first.cancelled).toBe(true);
    expect(slides().at(-1)!.target.textContent).toBe("The code 3");
  });

  it("moves only the part asked for, and leaves the focus where the reader has it", () => {
    const Week = ({ step }: Readonly<{ step: number }>) => (
      <StepTransition step={step} moves="ul" focusHeading={false}>
        <button type="button">Next week</button>
        <ul>
          <li>
            Morning {step}
            <ul>
              <li>9:00</li>
            </ul>
          </li>
        </ul>
      </StepTransition>
    );
    const { rerender } = render(<Week step={1} />);
    const next = screen.getByRole("button");
    act(() => next.focus());
    rerender(<Week step={2} />);
    expect(slides(), "the list, not the list inside it").toHaveLength(1);
    expect(slides()[0]!.target.textContent).toContain("Morning 2");
    expect(document.activeElement).toBe(next);
  });

  it("a step without a heading takes the focus itself: it is never lost on the page", () => {
    const { rerender } = render(<StepTransition step={1}>One</StepTransition>);
    rerender(<StepTransition step={2}>Two</StepTransition>);
    expect(document.activeElement?.textContent).toBe("Two");
    expect(document.activeElement).not.toBe(document.body);
  });
});
