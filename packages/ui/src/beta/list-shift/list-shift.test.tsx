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

  it("the image of a row that left holds no answer of the form: no name, no field, no choice taken from a live row", async () => {
    const Choice = ({ ids, chosen }: Readonly<{ ids: readonly string[]; chosen: string }>) => (
      <form aria-label="Address">
        <ListShift>
          <ul>
            {ids.map((id) => (
              <li key={id}>
                <input type="radio" name="address" value={id} aria-label={id} checked={id === chosen} onChange={() => {}} />
                <input type="hidden" name="seen" value={id} />
              </li>
            ))}
          </ul>
        </ListShift>
      </form>
    );
    const { container, rerender } = render(<Choice ids={["home", "work", "shop"]} chosen="work" />);
    await settle();
    // The chosen address is removed, and another one is chosen in the same change.
    rerender(<Choice ids={["home", "shop"]} chosen="home" />);
    await settle();
    expect(fades(1), "the image is there, fading").toHaveLength(1);
    const image = container.querySelector<HTMLElement>("[data-shift-ghost]")!;
    expect(image.querySelectorAll("[name]")).toHaveLength(0);
    expect([...image.querySelectorAll("input")].map((field) => field.getAttribute("form"))).toEqual(["", ""]);
    expect(screen.getByRole<HTMLInputElement>("radio", { name: "home" }).checked).toBe(true);
    expect(new FormData(container.querySelector("form")!).getAll("seen")).toEqual(["home", "shop"]);
  });

  it("the image of a row that left draws the row only: not the frame of its list, not a wash", async () => {
    const Framed = ({ ids }: Readonly<{ ids: readonly string[] }>) => (
      <ListShift data-kz-arrival="flash">
        <ul style={{ background: "white", border: "1px solid black", boxShadow: "0 0 4px black" }}>
          {ids.map((id) => (
            <li key={id} {...changedMark(1)}>
              <span {...changedMark(2)}>{id}</span>
            </li>
          ))}
        </ul>
      </ListShift>
    );
    const { container, rerender } = render(<Framed ids={["a", "b", "c"]} />);
    await settle();
    rerender(<Framed ids={["a", "c"]} />);
    await settle();
    const image = container.querySelector<HTMLElement>("[data-shift-ghost]")!;
    expect(image.style.background).not.toContain("white");
    expect(image.style.borderColor).toBe("transparent");
    expect(image.style.boxShadow).toBe("none");
    expect(image.querySelectorAll("[data-kz-arrive]")).toHaveLength(0);
  });

  it("a list that scrolls by itself: its scroll is not a move, and the image of a row is where the row was", async () => {
    const view = render(<Runs ids={["a", "b", "c", "d"]} />);
    const list = screen.getByRole("list");
    motion.layout((el) => {
      const isRow = el.matches("li") && el.parentElement === list;
      return { x: 0, y: isRow ? [...list.children].indexOf(el) * ROW - list.scrollTop : 0, width: 300, height: ROW };
    });
    await settle();
    list.scrollTop = 30;
    view.rerender(<Runs ids={["a", "c", "d"]} />);
    await settle();
    expect(slides().map((a) => [a.target.textContent, a.frames[0]])).toEqual([
      ["Run c", { translate: `0px ${ROW}px` }],
      ["Run d", { translate: `0px ${ROW}px` }],
    ]);
    expect(view.container.querySelector<HTMLElement>("[data-shift-ghost]")!.style.translate).toBe(`0px ${ROW - 30}px`);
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

  it("does not play an old wash again when a sort moves the row, and leaves alone a wash that is playing", async () => {
    // Where the wash of each row is: 0, just restarted by the move of its node; more, on its way.
    const at: Record<string, number> = {};
    const ended: string[] = [];
    vi.spyOn(Element.prototype, "getAnimations").mockImplementation(function (this: Element) {
      const id = this.textContent;
      return [{ animationName: "kz-arrive-flash", currentTime: at[id] ?? 0, finish: () => ended.push(id) }] as unknown as Animation[];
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
    rerender(<Rows ids={["b", "a", "c"]} marked={["a", "c"]} />);
    await settle();
    expect(ended, "a and c have just changed: their wash plays").toEqual([]);
    at.c = 300;
    rerender(<Rows ids={["a", "b", "c"]} marked={["a", "c"]} />);
    await settle();
    expect(ended, "a only moved: its old wash is over; the wash of c goes on").toEqual(["a"]);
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
