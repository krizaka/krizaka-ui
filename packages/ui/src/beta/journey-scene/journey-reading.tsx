// Client (follows the reading, a canvas). A method told step by step: the panel stays in place and shows, for the step
// being read, where a change is refused and what is said there. The signal of that step is red, those before it are
// green; at the last step the change arrives. The train goes to its signal, then the picture rests.
import * as React from "react";

import { cn } from "../../cn";
import { clamp, useCalm, useInView, useLatest, usePageHidden } from "../../media";
import { useReading } from "../reading";
import { Typed } from "../typed";
import { type BirdMoods, placeBirds, SceneBirds } from "./scene-birds";
import { useFrames, useWorld } from "./use-world";
import type { LoadMark, Signal, World, WorldPlan } from "./world";

const GAP = 1000;
/** Once at its signal, the picture goes on this long (the snow, the lamp), then rests. */
const REST_S = 4;
/** One letter, in milliseconds. */
const LETTER_MS = 22;
/** Where the eye is: the middle of the screen, or lower on a phone, where the panel covers the top. */
const eyeLine = () => (globalThis.innerWidth <= 760 ? 0.76 : 0.5);

export interface JourneyCheck {
  /** A stable key. */
  id: string;
  /** Where the change is checked (“At each command”). */
  title: string;
  /** What this check does. */
  text: React.ReactNode;
  /** The answer, large on the panel (“Not like that”). */
  verdict: string;
  /** What the agent says there. */
  claim: string;
  /** Who answers. */
  who: string;
  /** What they answer. */
  answer: string;
}
export interface JourneyReadingProps extends Omit<React.ComponentProps<"section">, "children"> {
  /** The section's accessible name. */
  label: string;
  /** The checks in the order a change meets them; the last one is the arrival. */
  checks: readonly JourneyCheck[];
  /** The name of the one who asks (“The agent”). */
  agent: string;
}

interface Drive {
  at: number;
  speed: number;
  opens: number[];
  lean: number;
  rested: number;
}

/** The train `seconds` later, on its way to `target`: it speeds up, then brakes to stop there. */
export function driveTo({ at, speed }: Readonly<{ at: number; speed: number }>, target: number, seconds: number) {
  const left = target - at;
  const way = Math.sign(left) || 1;
  const wanted = Math.min(Math.max(760, Math.abs(left) * 1.7), Math.sqrt(1800 * Math.abs(left)));
  const next = way * (way * speed + clamp(wanted - way * speed, -2600 * seconds, 1500 * seconds));
  return Math.abs(left) <= Math.abs(next * seconds) + 0.5 ? { at: target, speed: 0 } : { at: at + next * seconds, speed: next };
}

const planOf = (count: number): WorldPlan => {
  const signals = Array.from({ length: count - 1 }, (_, i) => i * GAP);
  const last = signals.at(-1)!;
  return { stops: [...signals, last + 1300], reviewAt: last, frame: "panel" };
};
/** The next opening of each signal: those before the step read are green. */
const opened = (opens: readonly number[], step: number, dt: number) =>
  opens.map((open, i) => {
    const wanted = i < step ? 1 : 0;
    return dt === 0 ? wanted : open + (wanted - open) * Math.min(1, dt * 9);
  });

function panelMoods(drive: Drive, step: number, arrived: boolean): BirdMoods {
  const last = drive.opens.length;
  const watched = clamp(Math.round(drive.at / GAP), 0, last - 1);
  return {
    duck: step === last ? "success" : "error",
    falcon: drive.opens[watched]! > 0.5 ? "success" : "error",
    owl: drive.opens[last - 1]! > 0.5 ? "success" : "thinking",
    pigeon: arrived ? "success" : "welcome",
  };
}

const markOf = (accepted: boolean, stopped: boolean): LoadMark => {
  const waiting = stopped ? "refused" : "moving";
  return accepted ? "accepted" : waiting;
};

/** Draws the panel `dt` later: the signals, the train and its load, the birds. */
function drawPanel(picture: HTMLElement, world: World, plan: WorldPlan, now: Drive, step: number, dt: number) {
  const last = plan.stops.length - 1;
  const left = Math.abs(plan.stops[step]! - now.at);
  const braking = step < last && now.speed > 60 && left < 260;
  const arrived = step === last && left < 260;
  now.opens = opened(now.opens, step, dt);
  now.lean += ((braking ? 0.05 : 0) - now.lean) * Math.min(1, dt * 8);
  const mark = markOf(step === last && left <= 500, now.speed <= 60);
  const signals = now.opens.map((open, i): Signal => ({ at: plan.stops[i]!, open }));
  const spots = world.draw({ at: now.at, speed: now.speed, dt, signals, braking, arrived: arrived && dt > 0, cardHeight: 0, load: { mark, lean: now.lean } });
  placeBirds(picture, spots, panelMoods(now, step, arrived));
}

/** The step being read, and the panel that goes there. */
function useMethod(count: number) {
  const calm = useCalm();
  const hidden = usePageHidden();
  const [step, setStep] = React.useState(0);
  const [seen, setSeen] = React.useState(false);
  const [resting, setResting] = React.useState(false);
  const root = React.useRef<HTMLElement>(null);
  const picture = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const [plan] = React.useState(() => planOf(count));
  const drive = React.useRef<Drive>({ at: -520, speed: 0, opens: plan.stops.slice(0, -1).map(() => 0), lean: 0, rested: 0 });
  const target = plan.stops[step]!;
  const running = seen && !hidden && !calm && !resting;

  const paint = (world: World | null, dt: number) => {
    if (calm) {
      Object.assign(drive.current, { at: target, speed: 0, lean: 0 });
    }
    if (world) {
      drawPanel(picture.current!, world, plan, drive.current, step, dt);
    }
  };
  const world = useWorld(canvas, plan, (ready) => paint(ready, 0));
  useInView(picture, setSeen, true, 0);
  useReading(root, "[data-check]", eyeLine, ({ row }) => {
    if (row !== step) {
      drive.current.rested = 0;
      setResting(false);
      setStep(row);
    }
  });
  useFrames(running, (seconds) => {
    const now = drive.current;
    Object.assign(now, driveTo(now, target, seconds));
    now.rested = now.at === target ? now.rested + seconds : 0;
    paint(world.current, seconds);
    const rests = now.rested > REST_S;
    setResting(rests);
    return !rests;
  });
  // Nothing moves: the train is at the signal of the step read.
  const draw = useLatest(paint);
  React.useEffect(() => {
    if (calm) {
      draw.current(world.current, 0);
    }
  }, [calm, target, draw, world]);
  return { root, picture, canvas, step, running, calm };
}

/** A panel that follows the reading of a method: at each step, the signal that refuses and what is said there. */
export function JourneyReading({ label, checks, agent, className, ...props }: Readonly<JourneyReadingProps>) {
  const { root, picture, canvas, step, running, calm } = useMethod(checks.length);
  const last = checks.length - 1;
  const read = checks[step]!;
  return (
    <section ref={root} aria-label={label} className={cn("kz-reading", className)} {...props}>
      <div className="kz-reading-panel" aria-hidden="true" data-testid="journey-panel">
        <div ref={picture} className="kz-reading-picture">
          <canvas ref={canvas} />
          <SceneBirds animated={running} />
        </div>
        <p key={read.id} className="kz-reading-verdict" data-accepted={step === last ? "" : undefined}>
          {read.verdict}
        </p>
        <div className="kz-reading-talk">
          <p>
            <span>{agent}</span>
            <span>
              <Typed key={read.id} text={read.claim} every={LETTER_MS} still={calm} />
            </span>
          </p>
          <p data-side="answer">
            <span>{read.who}</span>
            <span>
              <Typed key={read.id} text={read.answer} every={LETTER_MS} delay={read.claim.length * LETTER_MS + 220} still={calm} />
            </span>
          </p>
        </div>
      </div>
      <ol className="kz-reading-checks">
        {checks.map((check, i) => (
          <li key={check.id} data-check="" data-read={i === step ? "" : undefined}>
            <h3>{check.title}</h3>
            <p>{check.text}</p>
            <p className="sr-only">
              {check.verdict} {agent} : {check.claim} {check.who} : {check.answer}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
