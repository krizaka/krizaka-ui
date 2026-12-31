// Client (a choice, a timer). A lane with its checkpoints: the reader picks a case and sees how far it goes. The check
// that refuses it stops it, those after it were never asked. It may show its cases once by itself, until one is picked.
import * as React from "react";

import { cn } from "../../cn";
import { useCalm, useInView, usePageHidden } from "../../media";
import { ENDS, HORIZONTAL, nextIndex, VERTICAL } from "../../roving";
import { PlayButton } from "../play-button";

/** How long a case stays, when the lane shows them by itself. */
const CASE_MS = 4200;

export interface LaneGate {
  /** A stable key. */
  id: string;
  /** The checkpoint's name. */
  label: string;
}
export type LaneOutcome = "accepted" | "refused" | "pending";
export interface LaneCase {
  /** A stable key. */
  id: string;
  /** What the reader picks. */
  label: string;
  /** The gate where it stops; none when it goes through. */
  gate?: string;
  /** `accepted`: it goes through. `refused`: the gate stops it. `pending`: it waits there for someone. */
  outcome: LaneOutcome;
  /** The verdict, in a few words. */
  title: string;
  /** What happens then, in a sentence. */
  text: string;
  /** Something beside the verdict: a mascot, an icon. */
  aside?: React.ReactNode;
}
export interface GateLaneLabels {
  play: string;
  pause: string;
}
export const gateLaneLabels: GateLaneLabels = { play: "Show the cases", pause: "Pause the cases" };

export interface GateLaneProps extends Omit<React.ComponentProps<"div">, "children" | "onSelect"> {
  /** What the choice is about, for assistive technology (“Pick a mistake”). */
  label: string;
  /** The checkpoints, in the order a case meets them. */
  gates: readonly LaneGate[];
  /** The cases to try. */
  cases: readonly LaneCase[];
  /** The case shown first. Default: the first one. */
  defaultCase?: string;
  /** Shows the cases once by itself, until one is picked (never under reduced motion). @default false */
  autoplay?: boolean;
  /** What travels on the lane. Default: a plain square. */
  marker?: React.ReactNode;
  /** A picture behind the lane, decoration; the lane then stays a daylight picture in both themes. */
  backdrop?: React.ReactNode;
  /** Called when the reader picks a case. */
  onCaseChange?: (id: string) => void;
  /** The controls' words, translated. */
  labels?: GateLaneLabels;
}

type GateState = "passed" | "refused" | "pending" | "idle";
/** What a gate shows for a case: passed before the one that stops it, idle after. */
function gateState(gate: number, stop: number, outcome: LaneOutcome): GateState {
  if (gate < stop) {
    return "passed";
  }
  if (gate > stop) {
    return "idle";
  }
  return outcome === "pending" ? "pending" : "refused";
}
/** Where a gate stands on the lane, in percent: the last one a step before the end. */
const placeOf = (gate: number, count: number) => 15 + (gate * 80) / Math.max(1, count - 1);

/** A lane with its checkpoints: pick a case, see where it stops and why. */
export function GateLane({ label, gates, cases, defaultCase, autoplay = false, marker, backdrop, onCaseChange, labels = gateLaneLabels, className, ...props }: Readonly<GateLaneProps>) {
  const calm = useCalm();
  const hidden = usePageHidden();
  const first = Math.max(0, cases.findIndex((one) => one.id === defaultCase));
  const [shown, setShown] = React.useState({ index: first, tours: 0 });
  const [picked, setPicked] = React.useState(false);
  const [playing, setPlaying] = React.useState(autoplay);
  const [seen, setSeen] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const radios = React.useRef<HTMLDivElement>(null);
  useInView(root, setSeen, autoplay, 0.25);
  const touring = autoplay && !picked && !calm && shown.tours < cases.length;
  const moving = touring && playing && seen && !hidden;
  React.useEffect(() => {
    if (!moving) {
      return;
    }
    const timer = setTimeout(() => setShown(({ index, tours }) => ({ index: (index + 1) % cases.length, tours: tours + 1 })), CASE_MS);
    return () => clearTimeout(timer);
  }, [moving, shown, cases.length]);

  const pick = (index: number) => {
    setPicked(true);
    setShown((now) => ({ ...now, index }));
    onCaseChange?.(cases[index]!.id);
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    const next = nextIndex(event.key, shown.index, cases.length, { keys: { ...VERTICAL, ...HORIZONTAL, ...ENDS } });
    if (next === null) {
      return;
    }
    event.preventDefault();
    pick(next);
    radios.current!.querySelectorAll<HTMLElement>("[role=radio]")[next]!.focus();
  };

  const current = cases[shown.index]!;
  const found = gates.findIndex((gate) => gate.id === current.gate);
  const stop = found === -1 ? gates.length : found;
  const reach = stop === gates.length ? 100 : placeOf(stop, gates.length);
  return (
    <div ref={root} className={cn("kz-lane", className)} {...props}>
      <div className="kz-lane-choice">
        <div ref={radios} role="radiogroup" aria-label={label} onKeyDown={onKeyDown}>
          {cases.map((one, i) => (
            <button key={one.id} type="button" role="radio" aria-checked={i === shown.index} tabIndex={i === shown.index ? 0 : -1} onClick={() => pick(i)}>
              {one.label}
            </button>
          ))}
        </div>
        {touring && <PlayButton playing={playing} labels={labels} onToggle={() => setPlaying((on) => !on)} />}
      </div>
      <div className="kz-lane-board">
        <div className="kz-lane-track" data-backdrop={backdrop ? "" : undefined} aria-hidden="true">
          {backdrop && <div className="kz-lane-backdrop">{backdrop}</div>}
          <div className="kz-lane-line">
            {gates.map((gate, i) => (
              <span key={gate.id} className="kz-lane-gate" data-gate={gate.id} data-shows={gateState(i, stop, current.outcome)} style={{ "--at": `${placeOf(i, gates.length)}%`, "--late": (i + 1) / (Math.min(stop, gates.length - 1) + 1) } as React.CSSProperties}>
                <span>{gate.label}</span>
              </span>
            ))}
            <span key={`${shown.index}-${shown.tours}`} className="kz-lane-load" data-outcome={current.outcome} data-marker={marker ? "" : undefined} style={{ "--at": `${reach}%` } as React.CSSProperties}>
              {marker}
            </span>
          </div>
        </div>
        <div key={current.id} className="kz-lane-verdict" data-outcome={current.outcome}>
          <div>
            <p className="kz-lane-title">{current.title}</p>
            <p>{current.text}</p>
          </div>
          {current.aside && (
            <div className="kz-lane-aside" aria-hidden="true">
              {current.aside}
            </div>
          )}
        </div>
      </div>
      {/* Said once, and only for a case the reader picked: what plays by itself does not speak over them. */}
      <p className="sr-only" role="status">
        {picked ? [found === -1 ? "" : `${gates[found]!.label}. `, current.title, " ", current.text].join("") : ""}
      </p>
    </div>
  );
}
