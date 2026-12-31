// Client (a clock, a canvas). The journey of one change, played by itself: the load sets off, is refused at a gate, is
// corrected, reviewed, and arrives. The landscape is a drawing fetched on demand; the card, the words and the birds are
// the page's own elements, placed on it. One clock, which stands still when paused, out of view or in a hidden tab.
import * as React from "react";

import { cn } from "../../cn";
import { useCalm, useInView, useLatest, usePageHidden } from "../../media";
import { PlayButton } from "../play-button";
import { SmallTrain } from "../small-train";
import { Typed } from "../typed";
import { advance, GATE_AT, JOURNEY_STEPS, type JourneyStepId, type Moment, moodsOf, shareOf, startOf, STOPS } from "./journey";
import { type BirdMoods, placeBirds, SceneBirds } from "./scene-birds";
import { useFrames, useWorld } from "./use-world";
import type { BoardWords, World, WorldPlan } from "./world";

/** The step shown when nothing moves: the refusal, the point of the story. */
const STILL_STEP = JOURNEY_STEPS.indexOf("refuse");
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
  /** The line of code before, struck once the change is written. */
  before: string;
  /** The line after. */
  after: string;
  /** Why it is refused. */
  missing: string;
  /** The proof that opens the gate. */
  proven: string;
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
  /** The names under the two pointers that work on the card: the one who writes, the one who reviews. */
  pointers: { writer: string; reviewer: string };
  /** The names on the boards of the road, drawn on the picture. */
  boards: BoardWords;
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

/** Draws one moment, and puts the card, the birds and the small train where it says. */
function drawMoment(scene: HTMLElement, world: World, now: Moment, dt: number, still: boolean) {
  const card = scene.querySelector<HTMLElement>("[data-scene-card]")!;
  const { braking, arrived } = moodsOf(now);
  const spots = world.draw({ at: now.at, speed: now.speed, dt, signals: [{ at: GATE_AT, open: now.gate }], braking, arrived: arrived && !still, cardHeight: card.offsetHeight });
  const drop = now.step === 0 && !still ? Math.max(0, 1 - now.spent / DROP_MS) : 0;
  const top = spots.card.bottom - card.offsetHeight - drop * drop * 260;
  card.style.translate = `${(spots.card.center - card.offsetWidth / 2).toFixed(1)}px ${top.toFixed(1)}px`;
  card.style.rotate = `${now.lean.toFixed(2)}deg`;
  card.style.opacity = drop > 0.9 ? "0" : "1";
  placeBirds(scene, spots, birdMoods(now));
  scene.style.setProperty("--kz-veil", now.veil.toFixed(2));
  scene.dataset.drawn = "";
}

function Pointer({ name, by }: Readonly<{ name: string; by: "writer" | "fixer" | "reviewer" }>) {
  return (
    <span className="kz-journey-pointer" data-by={by}>
      <svg width="20" height="22" viewBox="0 0 20 22">
        <path d="M2 2l15 8-7 2-3 7z" fill="currentColor" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <b>{name}</b>
    </span>
  );
}

function ChangeCard({ change, pointers }: Readonly<Pick<JourneySceneProps, "change" | "pointers">>) {
  return (
    <div className="kz-journey-card" data-scene-card="">
      <strong>{change.title}</strong>
      <div className="kz-journey-code">
        <span data-line="before">{change.before}</span>
        <span data-line="after">{change.after}</span>
      </div>
      <div className="kz-journey-proof">
        <span data-proof="missing">{change.missing}</span>
        <span data-proof="there">
          <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12l5 5L18 6" />
          </svg>
          {change.proven}
        </span>
      </div>
      <Pointer name={pointers.writer} by="writer" />
      <Pointer name={pointers.writer} by="fixer" />
      <Pointer name={pointers.reviewer} by="reviewer" />
    </div>
  );
}

/** The whole story as text, for a reader who does not see the picture. */
function StoryText({ steps, change }: Readonly<Pick<JourneySceneProps, "steps" | "change">>) {
  return (
    <ol className="sr-only">
      {JOURNEY_STEPS.map((id) => (
        <li key={id}>
          {steps[id].headline} {steps[id].who} : {steps[id].says}
          {id === "ticket" && ` ${change.title}`}
          {id === "refuse" && ` ${change.missing}`}
          {id === "fix" && ` ${change.proven}`}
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
  const [playing, setPlaying] = React.useState(autoplay);
  const [seen, setSeen] = React.useState(false);
  const scene = React.useRef<HTMLDivElement>(null);
  const route = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const moment = React.useRef<Moment>(startOf(0));
  const step = chosen ?? (calm ? STILL_STEP : 0);
  const running = playing && seen && !hidden && !calm;
  // The boards are words of the page: a new object at each render must not sow the landscape again.
  const [plan] = React.useState<WorldPlan>(() => ({ stops: STOPS, reviewAt: STOPS[4], frame: "wide", boards }));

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
    const before = moment.current.step;
    moment.current = advance(moment.current, seconds);
    if (moment.current.step !== before) {
      setChosen(moment.current.step);
    }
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
    paint(world.current, 0);
  };
  return { scene, route, canvas, step, running, calm, playing, toggle: () => setPlaying((on) => !on), open };
}

/** The journey of a change through a drawn landscape: refused at a gate, corrected, reviewed, accepted. */
export function JourneyScene({ label, steps, change, pointers, boards, autoplay = true, labels = journeySceneLabels, className, ...props }: Readonly<JourneySceneProps>) {
  const { scene, route, canvas, step, running, calm, playing, toggle, open } = useJourney(boards, autoplay);
  const id = JOURNEY_STEPS[step]!;

  return (
    <section aria-label={label} className={cn("kz-journey", className)} data-step={id} data-still={running ? undefined : ""} {...props}>
      <StoryText steps={steps} change={change} />
      <div ref={scene} className="kz-journey-frame" aria-hidden="true">
        <canvas ref={canvas} />
        <SceneBirds animated={running} />
        <span className="kz-journey-veil" />
        <p key={id} className="kz-journey-headline">
          {steps[id].headline}
        </p>
        <ChangeCard change={change} pointers={pointers} />
        <p className="kz-journey-says">
          <span>{steps[id].who}</span>
          <span>
            <Typed key={id} text={steps[id].says} every={30} delay={180} still={!running} />
            <i />
          </span>
        </p>
      </div>
      <div ref={route} className="kz-journey-route" aria-hidden="true">
        <SmallTrain />
      </div>
      <div className="kz-journey-steps">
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
