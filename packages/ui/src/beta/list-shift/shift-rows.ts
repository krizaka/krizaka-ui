// The motion of a list whose rows change, on the page itself (no React here): a row that stays slides from its old place, a
// new one fades in, the image of one that left fades out. Web Animations API on `translate` and `opacity` only.
//
// Why not React's `ViewTransition` on each row: a sort inside `DataTable` is not a React transition, so it would not play;
// and while a view transition plays, its layer covers the page and takes the clicks.
import { mayMove, timingOf } from "../play";

/** Above this, the list changes at once: that many rows on the move explain nothing. */
const MAX_ROWS = 100;
const GHOST = "data-shift-ghost";
const MARK = "data-kz-arrive";

type Place = { x: number; y: number };
/** Two layouts of the same place differ by a fraction of a pixel: not a move. */
const isSamePlace = (a: Place, b: Place) => Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5;
/** The list as it is laid out: each row's place in its content (its running slide and the list's own scroll left out) and its mark of a change. */
type Look = { list: HTMLElement | null; rows: readonly HTMLElement[]; places: ReadonlyMap<HTMLElement, Place>; marks: ReadonlyMap<HTMLElement, string | null> };

/** The computed `translate` of an element: `none`, `0px`, `0px 12px`. */
function translateOf(el: HTMLElement): Place {
  const [x = 0, y = 0] = getComputedStyle(el).translate.split(" ").map((part) => Number.parseFloat(part) || 0);
  return { x, y };
}

function findList(root: HTMLElement, selector: string | undefined): HTMLElement | null {
  const live = (query: string) => [...root.querySelectorAll<HTMLElement>(query)].find((el) => !el.closest(`[${GHOST}]`));
  return live(selector ?? "tbody") ?? (selector ? null : live("ul, ol")) ?? null;
}

const markOf = (row: HTMLElement) => (row.matches(`[${MARK}]`) ? row : row.querySelector(`[${MARK}]`))?.getAttribute(MARK) ?? null;

function lookAt(root: HTMLElement, selector: string | undefined): Look {
  const list = findList(root, selector);
  const rows = list ? ([...list.children] as HTMLElement[]) : [];
  // Not measured above the limit: nothing will move.
  if (!list || rows.length > MAX_ROWS) {
    return { list, rows, places: new Map(), marks: new Map() };
  }
  const origin = list.getBoundingClientRect();
  const placeOf = (row: HTMLElement) => {
    const box = row.getBoundingClientRect();
    const slid = translateOf(row);
    return { x: box.x - origin.x - slid.x + list.scrollLeft, y: box.y - origin.y - slid.y + list.scrollTop };
  };
  return { list, rows, places: new Map(rows.map((row) => [row, placeOf(row)])), marks: new Map(rows.map((row) => [row, markOf(row)])) };
}

const sameRows = (a: Look, b: Look) => a.rows.length === b.rows.length && a.rows.every((row, i) => row === b.rows[i]);

/** The rows of one list that changed — not another page of results, a list that appears or goes, or a window over a long one. */
const isShift = (before: Look, after: Look) => after.rows.some((row) => before.places.has(row)) && after.places.size > 0 && !after.list?.closest("[aria-rowcount]");

/** A copy that only draws: its fields leave the form (their names, their answers, the choice of a radio group), its marks wash nothing. */
function inertCopy(row: HTMLElement): HTMLElement {
  const copy = row.cloneNode(true) as HTMLElement;
  for (const el of [copy, ...copy.querySelectorAll(`[name], [${MARK}], input, select, textarea, button`)]) {
    el.removeAttribute("name");
    el.removeAttribute(MARK);
    if (el.matches("input, select, textarea, button")) {
      el.setAttribute("form", "");
    }
  }
  return copy;
}

/** The image of a row that left, in a copy of its empty list (a table keeps its columns), out of everybody's reach. */
function ghostOf(row: HTMLElement, list: HTMLElement, model: HTMLElement | undefined): HTMLElement {
  const table = list instanceof HTMLTableSectionElement ? list.closest("table") : null;
  const copy = inertCopy(row);
  const body = list.cloneNode(false) as HTMLElement;
  body.append(copy);
  const ghost = table ? (table.cloneNode(false) as HTMLElement) : body;
  if (table) {
    ghost.append(body);
  }
  [...copy.children].forEach((cell, i) => {
    const width = table && model?.children[i]?.getBoundingClientRect().width;
    if (width) {
      (cell as HTMLElement).style.width = `${width}px`;
    }
  });
  for (const el of [ghost, body]) {
    el.removeAttribute("id");
    // The frame of the list is already drawn, by the list: here it would cover the live rows.
    Object.assign(el.style, { background: "none", borderColor: "transparent", boxShadow: "none" });
  }
  ghost.setAttribute(GHOST, "");
  ghost.setAttribute("aria-hidden", "true");
  ghost.inert = true;
  Object.assign(ghost.style, { position: "absolute", left: "0", top: "0", margin: "0", width: `${list.getBoundingClientRect().width}px`, pointerEvents: "none" });
  if (table) {
    ghost.style.tableLayout = "fixed";
  }
  return ghost;
}

/** What is playing in one list. */
type Stage = { root: HTMLElement; slides: Map<HTMLElement, Animation>; ghosts: Set<HTMLElement> };

function clear({ slides, ghosts }: Stage) {
  for (const slide of slides.values()) {
    slide.cancel();
  }
  for (const ghost of ghosts) {
    ghost.remove();
  }
  slides.clear();
  ghosts.clear();
}

/** Slides a row from its old place; one already on its way goes on from where it is drawn. */
function slide({ root, slides }: Stage, row: HTMLElement, from: Place, to: Place) {
  if (isSamePlace(from, to)) {
    return;
  }
  const running = slides.get(row);
  const at = running ? translateOf(row) : { x: 0, y: 0 };
  running?.cancel();
  const start = `${from.x + at.x - to.x}px ${from.y + at.y - to.y}px`;
  const animation = row.animate([{ translate: start }, { translate: "0px 0px" }], timingOf(root, "arrive"));
  slides.set(row, animation);
  animation.addEventListener("finish", () => slides.delete(row));
}

function fadeOut({ root, ghosts }: Stage, row: HTMLElement, place: Place, { list, rows }: Look) {
  if (!list) {
    return;
  }
  const ghost = ghostOf(
    row,
    list,
    rows.find((other) => other.children.length === row.children.length),
  );
  const frame = list instanceof HTMLTableSectionElement ? list.closest("table") : list;
  frame?.parentElement?.append(ghost);
  ghosts.add(ghost);
  const copy = (ghost.querySelector("tbody") ?? ghost).firstElementChild as HTMLElement;
  const origin = list.getBoundingClientRect();
  const drawn = copy.getBoundingClientRect();
  ghost.style.translate = `${origin.x + place.x - list.scrollLeft - drawn.x}px ${origin.y + place.y - list.scrollTop - drawn.y}px`;
  const animation = copy.animate([{ opacity: 1 }, { opacity: 0 }], { ...timingOf(root, "leave"), fill: "forwards" });
  animation.addEventListener("finish", () => {
    ghost.remove();
    ghosts.delete(ghost);
  });
}

/** Moving a node restarts its CSS animations: a wash that starts again (its time is 0) is ended. One still playing, on a row whose node did not move, goes on. */
function endOldWash(row: HTMLElement) {
  for (const animation of row.getAnimations({ subtree: true })) {
    if ((animation as CSSAnimation).animationName?.startsWith("kz-arrive") && !animation.currentTime) {
      animation.finish();
    }
  }
}

function play(stage: Stage, before: Look, after: Look) {
  for (const row of after.rows) {
    const from = before.places.get(row);
    const to = after.places.get(row);
    if (from && to) {
      slide(stage, row, from, to);
    } else {
      row.animate([{ opacity: 0 }, { opacity: 1 }], timingOf(stage.root, "arrive"));
    }
    const mark = after.marks.get(row) ?? null;
    if (mark !== null && mark === before.marks.get(row)) {
      endOldWash(row);
    }
  }
  for (const [row, place] of before.places) {
    if (!row.isConnected) {
      fadeOut(stage, row, place, after);
    }
  }
}

/** Watches the list inside `root` and plays each change of its rows. Returns what stops it. */
export function watchRows(root: HTMLElement, selector: string | undefined): () => void {
  const stage: Stage = { root, slides: new Map(), ghosts: new Set() };
  let seen = lookAt(root, selector);
  const update = () => {
    const before = seen;
    seen = lookAt(root, selector);
    if (sameRows(before, seen)) {
      return;
    }
    if (mayMove(root) && isShift(before, seen)) {
      play(stage, before, seen);
    } else {
      clear(stage);
    }
  };
  // Before the next paint: the rows are already in their new order, and nobody has seen it.
  const changes = new MutationObserver(update);
  changes.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: [MARK] });
  const sizes = new ResizeObserver(() => {
    seen = lookAt(root, selector);
  });
  sizes.observe(root);
  return () => {
    changes.disconnect();
    sizes.disconnect();
    clear(stage);
  };
}
