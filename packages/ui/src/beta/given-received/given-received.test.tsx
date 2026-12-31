import { readFileSync } from "node:fs";

import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import LeasesExample from "../../../registry/examples/beta/given-received/leases";
import SingleExample from "../../../registry/examples/beta/given-received/single";
import { axeViolations } from "../../test/axe";
import { GivenReceived, MarkedText, type PairExample } from "./index";

const labels = { given: "Given", received: "Received", respected: "Respected." };
const examples: PairExample[] = [
  {
    id: "a",
    tab: "First",
    given: <MarkedText quotes={["two months"]}>A deposit of two months.</MarkedText>,
    verdict: "Two to check.",
    count: "Two of three.",
    findings: [
      { verdict: "Not allowed", tone: "danger", title: "No deposit.", reference: "Art. 1", text: "The first month only." },
      { verdict: "To check", tone: "warning", title: "A notice is missing.", reference: "Art. 2" },
    ],
    more: "And three others.",
  },
  { id: "b", tab: "Second", given: "The rent is due on the first.", verdict: "Nothing to change.", count: "One of one." },
];
const marks = (root: ParentNode) => [...root.querySelectorAll("mark")].map((one) => one.textContent);

describe("GivenReceived", () => {
  afterEach(cleanup);

  it("several passages are marked", () => {
    const text = "One, two, three and four.";
    const { container } = render(<MarkedText quotes={["three", "One", "five", "two", "", "ee and"]}>{text}</MarkedText>);
    // In the order of the text; a quote that is not there, an empty one and one that overlaps another mark nothing.
    expect(marks(container)).toEqual(["One", "two", "three"]);
    expect(container.textContent).toBe(text);
  });

  it("the findings carry the host's words and tones", () => {
    const { container } = render(<GivenReceived label="Two texts" examples={examples} labels={labels} />);
    expect(screen.getByText("Two of three.")).toBeTruthy();
    const rows = within(screen.getByRole("tabpanel")).getAllByRole("listitem");
    expect(rows.map((row) => row.textContent)).toEqual(["Not allowedNo deposit.Art. 1The first month only.", "To checkA notice is missing.Art. 2"]);
    expect([...container.querySelectorAll("li [data-tone]")].map((one) => (one as HTMLElement).dataset.tone)).toEqual(["danger", "warning"]);
    expect(screen.getByText("And three others.")).toBeTruthy();
    expect(screen.queryByText("Respected.")).toBeNull();
  });

  it("no finding says respected", () => {
    render(<GivenReceived label="Two texts" examples={examples} labels={labels} defaultValue="b" />);
    expect(screen.getByText("Respected.")).toBeTruthy();
    expect(within(screen.getByRole("tabpanel")).queryByRole("list")).toBeNull();
  });

  it("a tab shows its example and tells the host", async () => {
    const told = vi.fn();
    render(<GivenReceived label="Two texts" examples={examples} labels={labels} onValueChange={told} />);
    const [first, second] = screen.getAllByRole("tab") as [HTMLElement, HTMLElement];
    fireEvent.mouseDown(second);
    expect(screen.getByRole("tabpanel").textContent).toContain("Nothing to change.");
    act(() => second.focus());
    fireEvent.keyDown(second, { key: "ArrowLeft" });
    await waitFor(() => expect(first.getAttribute("aria-selected")).toBe("true"));
    expect(new Set(told.mock.calls.map(([id]) => id))).toEqual(new Set(["b", "a"]));
  });

  it("a host that holds the value decides what is shown", () => {
    render(<GivenReceived label="Two texts" examples={examples} labels={labels} value="a" />);
    fireEvent.mouseDown(screen.getAllByRole("tab")[1]!);
    expect(screen.getByRole("tabpanel").textContent).toContain("Two to check.");
  });

  it("one example has no tabs", () => {
    const { container } = render(<SingleExample />);
    expect(screen.queryByRole("tab")).toBeNull();
    expect(container.querySelector("[lang=fr] mark")?.textContent).toBe("un dépôt de deux mois");
  });

  it("reduced motion draws the marks at once", () => {
    const { container } = render(<LeasesExample />);
    // At rest on the first load: the pen moves only once the reader has opened a tab, and the sheet stops it there too.
    const pair = container.querySelector<HTMLElement>(".kz-pair")!;
    expect(pair.dataset.opened).toBeUndefined();
    fireEvent.mouseDown(screen.getAllByRole("tab")[1]!);
    expect(pair.dataset.opened).toBe("");
    const css = readFileSync("src/beta.css", "utf8");
    expect(css).toMatch(/\.kz-pair\[data-opened\] mark \{\s+animation: kz-pair-mark/);
    expect(css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"))).toMatch(/:is\([^)]*\.kz-pair\b[^)]*\) \*,/);
  });

  it("the server renders the first example", () => {
    const page = document.createElement("div");
    page.innerHTML = renderToStaticMarkup(<LeasesExample />);
    expect(marks(page)).toEqual(["a deposit of two months", "at any time"]);
    expect(page.textContent).toContain("Two clauses to check.");
    expect(page.querySelectorAll("li")).toHaveLength(2);
  });

  it("has no accessibility violation", async () => {
    const { container } = render(<LeasesExample />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
