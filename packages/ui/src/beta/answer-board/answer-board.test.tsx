import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import QuestionsExample from "../../../registry/examples/beta/answer-board/questions";
import { axeViolations } from "../../test/axe";
import { type Clock, stubClock } from "../../test/frames";
import { stubMotion } from "../../test/motion";

let clock: Clock;
let motion: ReturnType<typeof stubMotion>;
beforeEach(() => {
  vi.useFakeTimers();
  motion = stubMotion();
  clock = stubClock();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const pressed = () => screen.getAllByRole("button", { pressed: true }).map((one) => one.textContent);

describe("AnswerBoard", () => {
  it("goes from one question to the next while it is seen, in silence", () => {
    render(<QuestionsExample />);
    wait(6000);
    expect(pressed()).toEqual(["Several teams?"]);
    clock.look(true);
    wait(5200);
    expect(pressed()).toEqual(["A whole night, alone?"]);
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("a pressed question stops the rotation and its answer is announced", () => {
    render(<QuestionsExample />);
    clock.look(true);
    fireEvent.click(screen.getByRole("button", { name: "How much time saved?" }));
    expect(screen.getByRole("status").textContent).toContain("We don’t know.");
    expect(screen.getByRole("status").textContent).toContain("Not measured");
    wait(20_000);
    expect(pressed()).toEqual(["How much time saved?"]);
    fireEvent.click(screen.getByRole("button", { name: "Go through the questions" }));
    wait(5200);
    expect(pressed()).toEqual(["Several teams?"]);
  });

  it("types the question, and holds it whole for a screen reader", () => {
    const { container } = render(<QuestionsExample />);
    const typed = () => container.querySelector(".kz-answer-question [aria-hidden]")!.textContent;
    expect(typed()).toBe("");
    for (let i = 0; i < 5; i++) {
      wait(24);
    }
    expect(typed()).toBe("> and");
    expect(container.querySelector(".kz-answer-question .sr-only")!.textContent).toBe("> and several teams at the same time?");
  });

  it("under reduced motion the first answer stays", () => {
    motion.reduce();
    render(<QuestionsExample />);
    clock.look(true);
    wait(20_000);
    expect(pressed()).toEqual(["Several teams?"]);
    expect(screen.queryByRole("button", { name: "Pause the questions" })).toBeNull();
  });

  it("without a script every answer is written out, with how sure it is", () => {
    const [, written] = /<noscript>(.*)<\/noscript>/s.exec(renderToStaticMarkup(<QuestionsExample />))!;
    const list = document.createElement("div");
    list.innerHTML = written!;
    const shown = [...list.querySelectorAll("li")].map((one) => one.textContent);
    render(<QuestionsExample />);
    expect(shown).toHaveLength(screen.getAllByRole("button").length - 1);
    for (const one of shown) {
      expect(one).toMatch(/\? .+ \(.+\)$/);
    }
  });

  it("has no accessibility violation", async () => {
    vi.useRealTimers();
    expect(await axeViolations(render(<QuestionsExample />).container)).toEqual([]);
  });
});
