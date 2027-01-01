// The clock of the journey, without a picture and without a browser: which step it is, how far the load is, whether the
// gate is open. Pure: `advance` gives the next moment, the component draws it.
import { clamp } from "../../media";
import { JOURNEY_STEPS } from "./journey-step";

export { JOURNEY_STEP_EVENT, JOURNEY_STEPS, type JourneyStepEvent, type JourneyStepId } from "./journey-step";

/** Where the load is at the end of each step; it does not move while it is refused and corrected. */
export const STOPS = [0, 1250, 1900, 1900, 3250, 4900] as const;
/** The place of the gate where the change is refused. */
export const GATE_AT = STOPS[2];
/** How long each step lasts, in milliseconds. */
const LENGTHS = [2600, 3400, 3400, 3000, 5000, 5200] as const;
const REFUSED = JOURNEY_STEPS.indexOf("refuse");
const FIXED = JOURNEY_STEPS.indexOf("fix");
const REVIEWED = JOURNEY_STEPS.indexOf("review");
const ARRIVED = JOURNEY_STEPS.indexOf("arrive");

export interface Moment {
  readonly step: number;
  /** Milliseconds into the step. */
  readonly spent: number;
  readonly at: number;
  readonly speed: number;
  /** 0 refused, 1 accepted; in between, the arm rises. */
  readonly gate: number;
  /** How far the load leans, in degrees. */
  readonly lean: number;
  /** 1 as the picture jumps to another place, then 0: a veil hides the jump. */
  readonly veil: number;
}

/** The share of each step after which its result shows: the card has landed, the change is written, the stamp falls… */
const SETTLED_AFTER = [0.5, 0.8, 0.5, 0.8, 0.82, 0.72] as const;

/** The share of the step that is done, 0 to 1. */
export const shareOf = ({ step, spent }: Moment) => Math.min(1, spent / LENGTHS[step]!);

const glide = (share: number, until: number) => (share < until ? (1 - Math.cos((Math.PI * share) / until)) / 2 : 1);
/** How much of the way of a step is behind the load, for a share of its time: it sets off, brakes hard at the gate, glides to its last stops. */
const WAYS: readonly ((share: number) => number)[] = [
  () => 0,
  (share) => share * share,
  (share) => 1 - (1 - Math.min(1, share / 0.5)) ** 2,
  () => 1,
  (share) => glide(share, 0.72),
  (share) => glide(share, 0.8),
];
export function placeAt(step: number, share: number): number {
  const from = STOPS[Math.max(0, step - 1)]!;
  return from + (STOPS[step]! - from) * WAYS[step]!(share);
}

/** Whether the gate is being opened: once the proof is there, never before. */
const gateOpens = (step: number, share: number) => step > FIXED || (step === FIXED && share > 0.8);

/** The first moment of a step; `whole` gives its last one, for a still picture. */
export function startOf(step: number, whole = false, before?: Moment): Moment {
  const spent = whole ? LENGTHS[step]! : 0;
  const share = whole ? 1 : 0;
  const at = placeAt(step, share);
  const jumps = before !== undefined && (step === 0 || Math.abs(at - before.at) > 60);
  return { step, spent, at, speed: 0, gate: Number(gateOpens(step, share)), lean: 0, veil: jumps && !whole ? 1 : 0 };
}

/** The moment `seconds` later; after the last step, the journey starts again. */
export function advance(now: Moment, seconds: number): Moment {
  const spent = now.spent + seconds * 1000;
  if (spent >= LENGTHS[now.step]!) {
    return startOf((now.step + 1) % JOURNEY_STEPS.length, false, now);
  }
  const share = spent / LENGTHS[now.step]!;
  const at = placeAt(now.step, share);
  const speed = (at - now.at) / seconds;
  const push = (speed - now.speed) / seconds;
  const opens = gateOpens(now.step, share);
  return {
    step: now.step,
    spent,
    at,
    speed,
    gate: opens ? now.gate + (1 - now.gate) * Math.min(1, seconds * 9) : 0,
    lean: now.lean + (clamp(-push / 300, -1.6, 2.2) - now.lean) * Math.min(1, seconds * 7),
    veil: Math.max(0, now.veil - seconds * 2.2),
  };
}

/** Whether the result of the step shows yet. */
export const settledOf = (now: Moment) => shareOf(now) >= SETTLED_AFTER[now.step]!;

/** The mark each step earns while it runs; the review is earned all along its step. */
const EARNED = [null, "written", null, "proven"] as const;
function doingAt(step: number, settled: boolean) {
  if (step === REVIEWED) {
    return "reviewed" as const;
  }
  return settled ? null : (EARNED[step] ?? null);
}

/** What the card and the sheet show at a step: what is written, proven and reviewed, and the stamp that stands on it. */
export function marksOf(step: number, settled: boolean) {
  const reached = (at: number) => step > at || (step === at && settled);
  return {
    written: reached(JOURNEY_STEPS.indexOf("write")),
    proven: reached(FIXED),
    // The review is done when the change is let through, not before: while it is read, the mark is being earned.
    reviewed: step > REVIEWED,
    /** The mark being earned at this step, if any. */
    doing: doingAt(step, settled),
    refused: (step === REFUSED && settled) || (step === FIXED && !settled),
    accepted: step === ARRIVED && settled,
  };
}

/** What the birds make of a moment, and whether it is a feast. */
export function moodsOf(now: Moment) {
  const share = shareOf(now);
  const arrived = now.step === ARRIVED && share > 0.72;
  return {
    refused: now.step === REFUSED,
    braking: now.step === REFUSED && share > 0.12 && share < 0.5,
    accepted: now.gate > 0.5,
    reviewed: now.step === ARRIVED,
    arrived,
  };
}
