import { act, render } from "@testing-library/react";
import { useRef } from "react";

import { useInView } from "./hooks";

// krizaka-internal#8539: one call of an observer may hold several entries, oldest first.
let see: (...on: boolean[]) => void;
beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class {
    constructor(notify: IntersectionObserverCallback) {
      see = (...on) => act(() => notify(on.map((isIntersecting) => ({ isIntersecting }) as IntersectionObserverEntry), {} as IntersectionObserver));
    }
    observe() {}
    disconnect() {}
  });
});
afterEach(() => vi.unstubAllGlobals());

function Probe({ once }: Readonly<{ once?: boolean }>) {
  const ref = useRef<HTMLDivElement>(null);
  return <div ref={ref}>{useInView(ref, { once }) ? "on" : "off"}</div>;
}

describe("useInView", () => {
  it("follows the last entry of a call (a loop)", () => {
    const { container } = render(<Probe />);
    see(false, true);
    expect(container.textContent).toBe("on");
    see(true, false);
    expect(container.textContent).toBe("off");
  });

  it("with `once`, asks whether it was ever seen (an entrance)", () => {
    const { container } = render(<Probe once />);
    see(false, true, false);
    expect(container.textContent).toBe("on");
  });
});
