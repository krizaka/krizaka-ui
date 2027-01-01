import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import RemindersExample from "../../../registry/examples/beta/setting-history/reminders";
import { axeViolations } from "../../test/axe";
import { stubClock } from "../../test/frames";
import { type HistorySetting, SettingHistory } from "./index";

const settings: HistorySetting[] = [
  { id: "delay", name: "Delay", min: 0, max: 10, value: 3, format: (days) => `${days} days` },
  { id: "copy", name: "Copy", value: false, words: { on: "Yes", off: "No" } },
  { id: "size", name: "Size", min: 0, max: 4, step: 2, value: 2 },
];
const lines = () => screen.queryAllByRole("listitem").map((one) => one.textContent);
const press = (name: string, key: string) => fireEvent.keyDown(screen.getByRole("slider", { name }), { key });

describe("SettingHistory", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("as a card, each range says its two ends and what is fixed stands under the settings", async () => {
    const { container } = render(<SettingHistory look="card" settings={settings} aside={<p>PDF only</p>} />);
    expect(container.firstElementChild?.getAttribute("data-look")).toBe("card");
    expect(screen.getByText("0 days")).toBeTruthy();
    expect(screen.getByText("10 days")).toBeTruthy();
    expect(screen.getByText("PDF only").closest(".kz-settings-controls")).toBeTruthy();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("plain, the ends are not written", () => {
    const { container } = render(<SettingHistory settings={settings} />);
    expect(container.firstElementChild?.hasAttribute("data-look")).toBe(false);
    expect(screen.queryByText("10 days")).toBeNull();
  });

  it("a committed change adds one row", () => {
    const told = vi.fn();
    render(<SettingHistory settings={settings} onChange={told} />);
    expect(screen.getByText("No change yet.")).toBeTruthy();
    press("Delay", "ArrowRight");
    expect(lines()).toEqual(["Delay 3 days → to 4 days"]);
    expect(told).toHaveBeenCalledWith({ id: "delay", name: "Delay", before: "3 days", after: "4 days" });
    // The latest is on top, and it is said.
    fireEvent.click(screen.getByRole("switch", { name: "Copy" }));
    expect(lines()[0]).toBe("Copy No → to Yes");
    expect(screen.getByRole("status").textContent).toBe("Copy: No to Yes");
    expect(screen.queryByText("No change yet.")).toBeNull();
  });

  it("a change that changes nothing writes nothing", () => {
    render(<SettingHistory settings={settings} />);
    press("Delay", "Home");
    press("Delay", "Home");
    expect(lines()).toEqual(["Delay 3 days → to 0 days"]);
  });

  it("the list stays short, the latest first", () => {
    render(<SettingHistory settings={settings} past={[{ id: "size", name: "Size", before: "0", after: "2" }]} />);
    for (let i = 0; i < 6; i++) {
      press("Delay", "ArrowRight");
    }
    expect(lines()).toHaveLength(4);
    expect(lines()[0]).toBe("Delay 8 days → to 9 days");
    press("Size", "ArrowRight");
    expect(lines()[0]).toBe("Size 2 → to 4");
  });

  it("makes its own change once, in view, and never speaks over the reader", () => {
    const clock = stubClock();
    const told = vi.fn();
    render(<SettingHistory settings={settings} shows={{ id: "delay", value: 5 }} onChange={told} />);
    clock.look(false);
    expect(lines()).toEqual([]);
    clock.look(true);
    clock.look(true);
    expect(lines()).toEqual(["Delay 3 days → to 5 days"]);
    expect(screen.getByRole("status").textContent).toBe("");
    expect(told).not.toHaveBeenCalled();
  });

  it("a reader who came first is never interrupted", () => {
    const clock = stubClock();
    render(<SettingHistory settings={settings} shows={{ id: "delay", value: 5 }} />);
    fireEvent.click(screen.getByRole("switch", { name: "Copy" }));
    clock.look(true);
    expect(lines()).toEqual(["Copy No → to Yes"]);
  });

  it("has no accessibility violation", async () => {
    const { container } = render(<RemindersExample />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
