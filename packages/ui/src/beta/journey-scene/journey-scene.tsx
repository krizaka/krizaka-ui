// Client (a clock, a canvas). The journey of one change at the blue hour, played by itself: the load sets off, is refused
// at a gate, is corrected, reviewed, and arrives. The landscape is a drawing fetched on demand; the card, the words and
// the birds are the page's own elements, placed on it. One clock, which stands still when paused, out of view or in a
// hidden tab.
import * as React from "react";

import { cn } from "../../cn";
import { useCalm, useInView, useLatest, usePageHidden } from "../../media";
import { LaneLandscape } from "../gate-lane/lane-landscape";
import { PlayButton } from "../play-button";
import { SmallTrain } from "../small-train";
import { type TicketRow, TicketSheet } from "../ticket-sheet";
import { Typed } from "../typed";
import { advance, GATE_AT, JOURNEY_STEP_EVENT, JOURNEY_STEPS, type JourneyStepEvent, type JourneyStepId, marksOf, type Moment, moodsOf, settledOf, shareOf, startOf, STOPS } from "./journey";
import { type BirdMoods, placeBirds, SceneBirds } from "./scene-birds";
import { useFrames, useWorld } from "./use-world";
import type { BoardWords, Spots, World, WorldPlan } from "./world";

/** The step shown when nothing moves: the refusal, the point of the story. */
const STILL_STEP = JOURNEY_STEPS.indexOf("refuse");
/** The stop of the one who reviews. */
const REVIEW_AT = STOPS[4];
/** The card falls onto the wagon in this time, in milliseconds. */
const DROP_MS = 620;
export interface JourneyStepWords {
  /** The step's name, on its button. */
  label: string;
  /** What happens, in one to four words, large on the picture. */
  headline: string;
  /** Who speaks at this step. */
  who: string;
  /** What they say, written letter by letter. */
  says: string;
}
export interface JourneyChange {
  /** What the change is for. */
  title: string;
  /** What the ticket promises, in one line. */
  promise: string;
}
/** The three marks a change earns, in order, and the two stamps. */
export interface JourneyMarks {
  written: string;
  proven: string;
  reviewed: string;
  refused: string;
  accepted: string;
  /** What the card says is missing while it is refused (“No proof”). */
  missing: string;
}
/** One row of the ticket's sheet: what it says before, and from which step it is done. */
export interface JourneySheetRow {
  label: string;
  todo: string;
  done: string;
  /** What it says while it is being done, when that differs from `todo`. */
  doing?: string;
  /** The step during which it is being done, when that is not `from` (a review is done at the arrival). */
  doingAt?: JourneyStepId;
  /** The step whose result makes the row done; left out, the row is done from the start (what the ticket promises). */
  from?: JourneyStepId;
  /** What it says while the change is refused, for the row the refusal is about. */
  refused?: string;
}
export interface JourneySheet {
  eyebrow: string;
  tag?: string;
  title: string;
  note?: string;
  rows: readonly JourneySheetRow[];
}
export interface JourneySceneLabels {
  play: string;
  pause: string;
}
export const journeySceneLabels: JourneySceneLabels = { play: "Play the journey", pause: "Pause the journey" };

export interface JourneySceneProps extends Omit<React.ComponentProps<"section">, "children"> {
  /** The scene's accessible name (“A change, from the ticket to the merge”). */
  label: string;
  /** The words of the six steps. */
  steps: Readonly<Record<JourneyStepId, JourneyStepWords>>;
  /** The change on the card. */
  change: JourneyChange;
  /** The words of the three marks and of the two stamps. */
  marks: JourneyMarks;
  /** The names on the boards of the road, drawn on the picture. */
  boards: BoardWords;
  /** The ticket's sheet beside the picture: its rows follow the journey. */
  sheet?: JourneySheet;
  /** Plays by itself while in view (never under reduced motion). @default true */
  autoplay?: boolean;
  /** The controls' words, translated. */
  labels?: JourneySceneLabels;
}

const birdMoods = (now: Moment): BirdMoods => {
  const { refused, accepted, reviewed, arrived } = moodsOf(now);
  const home = now.step === JOURNEY_STEPS.length - 1 ? "success" : "welcome";
  return { duck: refused ? "error" : home, falcon: accepted ? "success" : "error", owl: reviewed ? "success" : "thinking", pigeon: arrived ? "success" : "welcome" };
};

/** Who says the words of each step: a bird of the scene, or the card itself. The bubble comes out of them. */
const SPEAKERS = ["card", "duck", "falcon", "duck", "owl", "pigeon"] as const;
/** The birds of the gantries speak to their left, under the headline: above them is the sky's edge. */
const BESIDE: ReadonlySet<string> = new Set(["falcon", "owl"]);
/** Where the headline ends: no bubble goes higher. */
const HEADROOM = 110;
const GAP = 14;
/** How far from the card's right corner its bubble points. */
const CORNER = 34;

/** Puts the bubble beside the one who speaks; on a phone it is a line of text under the picture, and is left alone. */
function placeBubble(scene: HTMLElement, bubble: HTMLElement, spots: Spots, step: number, cardTop: number) {
  const { style } = bubble;
  if (spots.small) {
    delete bubble.dataset.side;
    style.translate = "";
    style.visibility = "";
    return;
  }
  const speaker = SPEAKERS[step]!;
  const card = scene.querySelector<HTMLElement>("[data-scene-card]")!;
  const spot = speaker === "card" ? { left: spots.card.center - card.offsetWidth / 2, top: cardTop, width: card.offsetWidth, height: card.offsetHeight } : spots[speaker];
  const middle = spot.left + spot.width / 2;
  const above = !BESIDE.has(speaker);
  // The ticket speaks from its corner, beside the board of the place, which stands above its middle.
  const from = speaker === "card" ? spot.left + spot.width - CORNER : middle;
  const back = speaker === "card" ? CORNER : bubble.offsetWidth / 2;
  const wanted = above ? from - back : spot.left - bubble.offsetWidth - GAP;
  const left = Math.min(Math.max(wanted, 12), scene.clientWidth - bubble.offsetWidth - 12);
  const top = above ? spot.top - bubble.offsetHeight - GAP : spot.top + spot.height * 0.3 - bubble.offsetHeight / 2;
  bubble.dataset.side = above ? "above" : "beside";
  style.translate = `${left.toFixed(1)}px ${Math.max(above ? 12 : HEADROOM, top).toFixed(1)}px`;
  style.setProperty("--kz-tail", `${(from - left).toFixed(1)}px`);
  style.visibility = middle < 0 || middle > scene.clientWidth ? "hidden" : "visible";
}

/** Draws one moment, and puts the card, the birds and the bubble where it says. */
function drawMoment(scene: HTMLElement, world: World, now: Moment, dt: number, still: boolean) {
  const card = scene.querySelector<HTMLElement>("[data-scene-card]")!;
  const { braking, arrived, reviewed } = moodsOf(now);
  const signals = [{ at: GATE_AT, open: now.gate }, { at: REVIEW_AT, open: Number(reviewed), waiting: true }];
  const spots = world.draw({ at: now.at, speed: now.speed, dt, signals, braking, arrived: arrived && !still, cardHeight: card.offsetHeight });
  const drop = now.step === 0 && !still ? Math.max(0, 1 - now.spent / DROP_MS) : 0;
  const top = spots.card.bottom - card.offsetHeight - drop * drop * 260;
  card.style.translate = `${(spots.card.center - card.offsetWidth / 2).toFixed(1)}px ${top.toFixed(1)}px`;
  card.style.rotate = `${now.lean.toFixed(2)}deg`;
  card.style.opacity = drop > 0.9 ? "0" : "1";
  placeBirds(scene, spots, birdMoods(now));
  placeBubble(scene, scene.nextElementSibling as HTMLElement, spots, now.step, top);
  scene.style.setProperty("--kz-veil", now.veil.toFixed(2));
}

type Marks = ReturnType<typeof marksOf>;

function ChangeCard({ change, marks, shown }: Readonly<Pick<JourneySceneProps, "change" | "marks"> & { shown: Marks }>) {
  return (
    <div className="kz-journey-card" data-scene-card="">
      <strong>{change.title}</strong>
      <span>{change.promise}</span>
      <ul>
        {(["written", "proven", "reviewed"] as const).map((mark) => (
          <li key={mark} data-on={shown[mark] ? "" : undefined} data-doing={shown.doing === mark ? "" : undefined} data-missing={mark === "proven" && shown.refused ? "" : undefined}>
            {marks[mark]}
          </li>
        ))}
      </ul>
      {shown.refused && <em>{marks.missing}</em>}
      {shown.refused && <b data-stamp="refused">{marks.refused}</b>}
      {shown.accepted && <b data-stamp="accepted">{marks.accepted}</b>}
    </div>
  );
}

/** The rows of the sheet at a moment of the journey: done, refused, being done at its own step, or not started. */
function sheetRows(rows: readonly JourneySheetRow[], step: number, settled: boolean, refused: boolean): TicketRow[] {
  return rows.map((row) => {
    const at = row.from ? JOURNEY_STEPS.indexOf(row.from) : -1;
    if (step > at || (step === at && settled)) {
      return { label: row.label, value: row.done, state: "done" };
    }
    if (refused && row.refused !== undefined) {
      return { label: row.label, value: row.refused, state: "refused" };
    }
    const now = step === JOURNEY_STEPS.indexOf(row.doingAt ?? row.from ?? "ticket");
    return { label: row.label, value: now ? (row.doing ?? row.todo) : row.todo, state: now ? "now" : "todo" };
  });
}

/** The whole story as text, for a reader who does not see the picture. */
function StoryText({ steps, change, marks }: Readonly<Pick<JourneySceneProps, "steps" | "change" | "marks">>) {
  const more: Record<JourneyStepId, string> = { ticket: `${change.title} ${change.promise}`, write: marks.written, refuse: `${marks.refused} ${marks.missing}`, fix: marks.proven, review: "", arrive: `${marks.reviewed} ${marks.accepted}` };
  return (
    <ol className="sr-only">
      {JOURNEY_STEPS.map((id) => (
        <li key={id}>
          {steps[id].headline} {steps[id].who} : {steps[id].says} {more[id]}
        </li>
      ))}
    </ol>
  );
}

/** The clock of the journey and the picture it moves: the step shown, and how to open another. */
function useJourney(boards: BoardWords, autoplay: boolean) {
  const calm = useCalm();
  const hidden = usePageHidden();
  const [chosen, setChosen] = React.useState<number | null>(null);
  const [settled, setSettled] = React.useState(false);
  const [playing, setPlaying] = React.useState(autoplay);
  const [seen, setSeen] = React.useState(false);
  const scene = React.useRef<HTMLDivElement>(null);
  const route = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const moment = React.useRef<Moment>(startOf(0));
  const step = chosen ?? (calm ? STILL_STEP : 0);
  const running = playing && seen && !hidden && !calm;
  // The boards are words of the page: a new object at each render must not sow the landscape again.
  const [plan] = React.useState<WorldPlan>(() => ({ stops: STOPS, reviewAt: STOPS[4], boards }));

  const paint = (world: World | null, dt: number) => {
    const now = moment.current;
    route.current!.style.setProperty("--kz-journey-done", ((now.step + shareOf(now)) / JOURNEY_STEPS.length).toFixed(4));
    if (world) {
      drawMoment(scene.current!, world, now, dt, calm);
    }
  };
  const world = useWorld(canvas, plan, (ready) => paint(ready, 0));
  useInView(scene, setSeen, true, 0);
  useFrames(running, (seconds) => {
    moment.current = advance(moment.current, seconds);
    setChosen(moment.current.step);
    setSettled(settledOf(moment.current));
    paint(world.current, seconds);
    return true;
  });
  // Nothing moves: the end of the step shown, drawn once.
  const draw = useLatest(paint);
  React.useEffect(() => {
    if (calm) {
      moment.current = startOf(step, true);
      draw.current(world.current, 0);
    }
  }, [calm, step, draw, world]);

  const open = (next: number) => {
    moment.current = startOf(next, !running, moment.current);
    setChosen(next);
    setSettled(!running);
    paint(world.current, 0);
  };
  return { scene, route, canvas, step, settled: calm || settled, running, calm, playing, toggle: () => setPlaying((on) => !on), open };
}

/** The journey of a change through a drawn night: refused at a gate, corrected, reviewed, accepted. */
export function JourneyScene({ label, steps, change, marks, boards, sheet, autoplay = true, labels = journeySceneLabels, className, ...props }: Readonly<JourneySceneProps>) {
  const { scene, route, canvas, step, settled, running, calm, playing, toggle, open } = useJourney(boards, autoplay);
  const id = JOURNEY_STEPS[step]!;
  const shown = marksOf(step, settled);
  // Other blocks of the page follow the journey (a board of departures): they listen, the page writes no code for it.
  React.useEffect(() => {
    document.dispatchEvent(new CustomEvent<JourneyStepEvent>(JOURNEY_STEP_EVENT, { detail: { step: id, settled, running } }));
  }, [id, settled, running]);

  return (
    <section aria-label={label} className={cn("kz-journey", className)} data-step={id} data-still={running ? undefined : ""} {...props}>
      <StoryText steps={steps} change={change} marks={marks} />
      <div className="kz-journey-top">
        <div className="kz-journey-stage" aria-hidden="true">
          <div ref={scene} className="kz-journey-frame">
            <span className="kz-journey-still">
              <LaneLandscape />
              <SmallTrain className="kz-journey-still-train" />
            </span>
            <canvas ref={canvas} />
            <SceneBirds animated={running} />
            <span className="kz-journey-veil" />
            <p key={id} className="kz-journey-headline">
              {steps[id].headline}
            </p>
            <ChangeCard change={change} marks={marks} shown={shown} />
          </div>
          <p className="kz-journey-says">
            <span>{steps[id].who}</span>
            <span>
              <Typed key={id} text={steps[id].says} every={30} delay={180} still={!running} />
              <i />
            </span>
          </p>
        </div>
        {sheet && <TicketSheet eyebrow={sheet.eyebrow} tag={sheet.tag} title={sheet.title} note={sheet.note} rows={sheetRows(sheet.rows, step, settled, shown.refused)} live={running ? "off" : "polite"} />}
      </div>
      <div ref={route} className="kz-journey-route" aria-hidden="true">
        <SmallTrain />
      </div>
      <div className="kz-journey-steps">
        <p aria-hidden="true">{steps[id].label}</p>
        {JOURNEY_STEPS.map((one, i) => (
          <button key={one} type="button" aria-current={i === step ? "step" : undefined} onClick={() => open(i)}>
            <span>{steps[one].label}</span>
          </button>
        ))}
        {!calm && <PlayButton playing={playing} labels={labels} onToggle={toggle} />}
      </div>
    </section>
  );
}
