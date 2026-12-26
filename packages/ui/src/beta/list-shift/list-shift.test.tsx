import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, vi } from "vitest";

import { DataTable } from "../../data-table";
import { axeViolations } from "../../test/axe";
import { type Animated, stubMotion } from "../../test/motion";
import { changedMark, ListShift, useChangedRows } from "./index";

const ROW = 40;
let played: Animated[];
let motion: ReturnType<typeof stubMotion>;
beforeEach(() => {
  motion = stubMotion();
  played = motion.played;
  // Each row is 40 px high, under the one before it: the layout happy-dom does not do.
  motion.layout((el) => {
    const isRow = el.matches("li, tbody > tr");
    return { x: 0, y: isRow ? [...el.parentElement!.children].indexOf(el) * ROW : 0, width: 300, height: ROW };
  });
});
afterEach(() => vi.unstubAllGlobals());

/** The rows change, and the observer has seen it (a microtask, before the browser paints). */
const settle = () => act(async () => {});
const slides = () => played.filter((a) => a.frames.some((f) => "translate" in f));
const fades = (from: number) => played.filter((a) => a.frames[0]?.opacity === from);

const Runs = ({ ids }: Readonly<{ ids: readonly string[] }>) => (
  <ListShift>
    {ids.length > 0 ? (
      <ul aria-label="Runs">
        {ids.map((id) => (
          <li key={id}>
            <a href={`#${id}`}>Run {id}</a>
          </li>
        ))}
      </ul>
    ) : null}
  </ListShift>
);
async function change(before: readonly string[], after: readonly string[]) {
  const view = render(<Runs ids={before} />);
  await settle();
  view.rerender(<Runs ids={after} />);
  await settle();
  return view;
}

describe("ListShift", () => {
  it("a moved row slides from its old place to the new one and ends at rest", async () => {
    await change(["a", "b", "c"], ["c", "a", "b"]);
    expect(slides().map((a) => [a.target.textContent, a.frames])).toEqual([
      ["Run c", [{ translate: `0px ${2 * ROW}px` }, { translate: "0px 0px" }]],
      ["Run a", [{ translate: `0px ${-ROW}px` }, { translate: "0px 0px" }]],
      ["Run b", [{ translate: `0px ${-ROW}px` }, { translate: "0px 0px" }]],
    ]);
  });

  it("an added row fades in where it lands, and the rows under it make room", async () => {
    await change(["a", "b"], ["a", "new", "b"]);
    expect(fades(0).map((a) => a.target.textContent)).toEqual(["Run new"]);
    expect(slides().map((a) => a.target.textContent), "a row that did not move does not animate").toEqual(["Run b"]);
  });

  it("a row that leaves is out of reach of a screen reader and of the keyboard while its image fades, then gone", async () => {
    const { container } = await change(["a", "b", "c"], ["a", "c"]);
    expect(screen.getAllByRole("listitem").map((row) => row.textContent)).toEqual(["Run a", "Run c"]);
    const [image] = fades(1);
    expect(image!.target.textContent).toBe("Run b");
    expect(image!.target.closest("[aria-hidden=true][inert]")).not.toBeNull();
    expect(await axeViolations(container)).toEqual([]);
    const user = userEvent.setup();
    await user.tab();
    await user.tab();
    expect(document.activeElement?.textContent).toBe("Run c");
    act(() => image!.finish());
    expect(container.querySelectorAll("li")).toHaveLength(2);
  });

  it("a row moved again on its way goes on from where it is: no jump", async () => {
    const view = await change(["a", "b"], ["b", "a"]);
    const first = slides().find((a) => a.target.textContent === "Run a")!;
    motion.setTranslate(first.target, "0px -10px");
    view.rerender(<Runs ids={["a", "b"]} />);
    await settle();
    const again = slides().filter((a) => a.target.textContent === "Run a").at(-1)!;
    expect(first.cancelled).toBe(true);
    expect(again.frames[0]).toEqual({ translate: `0px ${ROW - 10}px` });
  });

  it("shows the final list at once under reduced motion", async () => {
    motion.reduce();
    const { container } = await change(["a", "b", "c"], ["c", "a"]);
    expect(played).toEqual([]);
    expect([...container.querySelectorAll("li")].map((row) => row.textContent)).toEqual(["Run c", "Run a"]);
  });

  it("shows the final list at once above 100 rows, before or after", async () => {
    const many = Array.from({ length: 101 }, (_, i) => String(i));
    await change(many, [...many].reverse());
    await change(many.slice(0, 100), many);
    await change(many, many.slice(0, 100));
    expect(played).toEqual([]);
    await change(many.slice(0, 100), many.slice(0, 100).reverse());
    expect(slides().length).toBeGreaterThan(0);
  });

  it("another list altogether (a page of results, the first load, the end) is not a change of rows", async () => {
    await change(["a", "b"], ["c", "d"]);
    await change([], ["a", "b"]);
    const { container } = await change(["a"], []);
    expect(played).toEqual([]);
    expect(container.querySelectorAll("li")).toHaveLength(0);
  });

  it("sees a sort inside DataTable, which its parent does not render", async () => {
    const files = [
      { id: "1", name: "Bail" },
      { id: "2", name: "Assurance" },
    ];
    render(
      <ListShift>
        <DataTable caption="Files" rows={files} columns={[{ id: "name", header: "Name", sortable: true, value: (f) => f.name }]} getRowId={(f) => f.id} />
      </ListShift>,
    );
    await settle();
    await userEvent.setup().click(screen.getByRole("button", { name: /Name/ }));
    await settle();
    expect(slides().map((a) => a.target.tagName)).toEqual(["TR", "TR"]);
  });

  it("leaves a virtualized table alone: its rows come and go with the scroll", async () => {
    const Table = ({ ids }: Readonly<{ ids: readonly string[] }>) => (
      <ListShift list="[role=rowgroup]">
        <div role="table" aria-label="Files" aria-rowcount={900}>
          <div role="rowgroup">
            {ids.map((id) => (
              <div role="row" key={id}>
                <span role="cell">{id}</span>
              </div>
            ))}
          </div>
        </div>
      </ListShift>
    );
    const { rerender } = render(<Table ids={["1", "2"]} />);
    await settle();
    rerender(<Table ids={["2", "3"]} />);
    await settle();
    expect(played).toEqual([]);
  });

  it("does not play an old wash again when a sort moves the row, and plays a new one", async () => {
    const washes: string[] = [];
    vi.spyOn(Element.prototype, "getAnimations").mockImplementation(function (this: Element) {
      return [{ animationName: "kz-arrive-flash", finish: () => washes.push(this.textContent) }] as unknown as Animation[];
    });
    const Rows = ({ ids, marked }: Readonly<{ ids: readonly string[]; marked: readonly string[] }>) => (
      <ListShift data-kz-arrival="flash">
        <ul>
          {ids.map((id) => (
            <li key={id} {...changedMark(marked.includes(id) ? 1 : undefined)}>
              {id}
            </li>
          ))}
        </ul>
      </ListShift>
    );
    const { rerender } = render(<Rows ids={["a", "b", "c"]} marked={[]} />);
    await settle();
    rerender(<Rows ids={["b", "a", "c"]} marked={["a"]} />);
    await settle();
    expect(washes, "a has just changed: its wash plays").toEqual([]);
    rerender(<Rows ids={["a", "b", "c"]} marked={["a"]} />);
    await settle();
    expect(washes, "a only moved: its old wash is over").toEqual(["a"]);
  });
});

describe("useChangedRows", () => {
  type Invoice = { id: string; paid: number };
  function Probe({ rows }: Readonly<{ rows: readonly Invoice[] }>) {
    // A new array at every render, as a screen that maps its data gives.
    const changes = useChangedRows([...rows], (row) => row.id, (row) => String(row.paid));
    return <output>{JSON.stringify([...changes])}</output>;
  }
  const read = () => JSON.parse(screen.getByRole("status").textContent) as [string, number][];

  it("counts, row by row, what changed or was added since the first read; the first read and the order count for nothing", () => {
    const { rerender } = render(<Probe rows={[{ id: "1", paid: 0 }, { id: "2", paid: 0 }]} />);
    expect(read()).toEqual([]);
    rerender(<Probe rows={[{ id: "2", paid: 0 }, { id: "1", paid: 0 }]} />);
    expect(read()).toEqual([]);
    rerender(<Probe rows={[{ id: "2", paid: 0 }, { id: "1", paid: 5 }]} />);
    expect(read()).toEqual([["1", 1]]);
    rerender(<Probe rows={[{ id: "3", paid: 0 }, { id: "2", paid: 0 }, { id: "1", paid: 9 }]} />);
    expect(read()).toEqual([["3", 1], ["1", 2]]);
  });
});

describe("changedMark", () => {
  it("marks a row that changed, and changes at each change so that the wash plays again", () => {
    expect([undefined, 0, 1, 2, 3].map(changedMark)).toEqual([{}, {}, { "data-kz-arrive": "" }, { "data-kz-arrive": "again" }, { "data-kz-arrive": "" }]);
  });
});
