// Client (a choice, a timer). A lane with its checkpoints: the reader picks a case and sees how far it goes. The check
// that refuses it stops it, those after it were never asked. It may show its cases once by itself, until one is picked.
import * as React from "react";

import { cn } from "../../cn";
import { useCalm, useInView, useLatest, usePageHidden } from "../../media";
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
  /** Something beside the verdict: a mascot, an icon. Decoration. */
  aside?: React.ReactNode;
  /** What was written down on the way, under the verdict: an `UploadQueue`, a `List`. */
  journal?: React.ReactNode;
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
  /** What goes in, at the start of the lane: the file's card. Decoration, as the whole lane is: never a control. */
  start?: React.ReactNode;
  /** Where it goes, at the end of the lane. Decoration, never a control. */
  destination?: React.ReactNode;
  /** On a phone: `line` keeps the lane and names the reached gate only, `column` stands the gates one under the other with their names. @default "line" */
  phone?: "line" | "column";
  /** A picture behind the lane, decoration; the lane then stays a daylight picture in both themes. */
  backdrop?: React.ReactNode;
  /** Called at each case shown, with who chose it: the reader, or the lane that plays by itself. Lets the page mark a word of its own title. */
  onCaseChange?: (id: string, by: "reader" | "lane") => void;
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
/** Where a gate stands on the lane, in percent. The last one is near the end, or a whole step before it when something stands there. */
const placeOf = (gate: number, count: number, ends: boolean) => (ends ? ((gate + 1) * 100) / (count + 1) : 15 + (gate * 80) / Math.max(1, count - 1));

interface Shown {
  index: number;
  /** How many cases the lane has shown by itself. */
  tours: number;
}
type TrackProps = Pick<GateLaneProps, "gates" | "marker" | "backdrop" | "start" | "destination" | "phone"> & { current: LaneCase; shown: Shown; stop: number };
/** The drawing: the gates, their lamps, and what travels to the one that stops it. */
function Track({ gates, marker, backdrop, start, destination, phone, current, shown, stop }: Readonly<TrackProps>) {
  const count = gates.length;
  const ends = Boolean(destination);
  const reach = stop === count ? 100 : placeOf(stop, count, ends);
  const last = Math.min(stop, count - 1) + 1;
  return (
    <div className="kz-lane-track" data-backdrop={backdrop ? "" : undefined} data-phone={phone} data-ends={ends ? "" : undefined} aria-hidden="true">
      {backdrop && <div className="kz-lane-backdrop">{backdrop}</div>}
      {start && <div className="kz-lane-end">{start}</div>}
      <div className="kz-lane-line" style={{ "--count": count } as React.CSSProperties}>
        {gates.map((gate, i) => (
          <span key={gate.id} className="kz-lane-gate" data-gate={gate.id} data-shows={gateState(i, stop, current.outcome)} style={{ "--at": `${placeOf(i, count, ends)}%`, "--late": (i + 1) / last } as React.CSSProperties}>
            <span>{gate.label}</span>
          </span>
        ))}
        <span key={`${shown.index}-${shown.tours}`} className="kz-lane-load" data-marker={marker ? "" : undefined} style={{ "--at": `${reach}%` } as React.CSSProperties}>
          {marker}
        </span>
      </div>
      {destination && (
        <div className="kz-lane-end" data-reached={current.outcome === "accepted" ? "" : undefined}>
          {destination}
        </div>
      )}
    </div>
  );
}

function Verdict({ current }: Readonly<{ current: LaneCase }>) {
  return (
    <div className="kz-lane-verdict" data-outcome={current.outcome}>
      <div>
        <p className="kz-lane-title">{current.title}</p>
        <p>{current.text}</p>
        {current.journal && <div className="kz-lane-journal">{current.journal}</div>}
      </div>
      {current.aside && (
        <div className="kz-lane-aside" aria-hidden="true">
          {current.aside}
        </div>
      )}
    </div>
  );
}

/** Shows the cases once by itself, one every few seconds, while the lane is in view; a pick ends it for good. */
function useTour({ cases, first, autoplay, onCaseChange }: Readonly<{ cases: readonly LaneCase[]; first: number; autoplay: boolean; onCaseChange: GateLaneProps["onCaseChange"] }>) {
  const calm = useCalm();
  const hidden = usePageHidden();
  const [shown, setShown] = React.useState<Shown>({ index: first, tours: 0 });
  const [picked, setPicked] = React.useState(false);
  const [playing, setPlaying] = React.useState(autoplay);
  const [seen, setSeen] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const changed = useLatest(onCaseChange);
  useInView(root, setSeen, autoplay, 0.25);
  const touring = autoplay && !picked && !calm && shown.tours < cases.length;
  const moving = touring && playing && seen && !hidden;
  React.useEffect(() => {
    if (!moving) {
      return;
    }
    const timer = setTimeout(() => {
      const index = (shown.index + 1) % cases.length;
      setShown({ index, tours: shown.tours + 1 });
      changed.current?.(cases[index]!.id, "lane");
    }, CASE_MS);
    return () => clearTimeout(timer);
  }, [moving, shown, cases, changed]);
  const pick = (index: number) => {
    setPicked(true);
    setShown({ index, tours: shown.tours });
    onCaseChange?.(cases[index]!.id, "reader");
  };
  return { root, shown, picked, touring, playing, toggle: () => setPlaying((on) => !on), pick };
}

/** A lane with its checkpoints: pick a case, see where it stops and why. */
export function GateLane({ label, gates, cases, defaultCase, autoplay = false, marker, start, destination, phone = "line", backdrop, onCaseChange, labels = gateLaneLabels, className, ...props }: Readonly<GateLaneProps>) {
  const first = Math.max(0, cases.findIndex((one) => one.id === defaultCase));
  const { root, shown, picked, touring, playing, toggle, pick } = useTour({ cases, first, autoplay, onCaseChange });
  const radios = React.useRef<HTMLDivElement>(null);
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
  const verdict = `${current.title} ${current.text}`;
  const said = found === -1 ? verdict : `${gates[found]!.label}: ${verdict}`;
  return (
    <div ref={root} className={cn("kz-lane", className)} data-single={cases.length === 1 ? "" : undefined} {...props}>
      {cases.length > 1 && (
        <div className="kz-lane-choice">
          <div ref={radios} role="radiogroup" tabIndex={-1} aria-label={label} onKeyDown={onKeyDown}>
            {cases.map((one, i) => (
              <button key={one.id} type="button" role="radio" aria-checked={i === shown.index} tabIndex={i === shown.index ? 0 : -1} onClick={() => pick(i)}>
                {one.label}
              </button>
            ))}
          </div>
          {touring && <PlayButton playing={playing} labels={labels} onToggle={toggle} />}
        </div>
      )}
      <div className="kz-lane-board">
        <Track gates={gates} marker={marker} backdrop={backdrop} start={start} destination={destination} phone={phone} current={current} shown={shown} stop={stop} />
        <Verdict key={current.id} current={current} />
      </div>
      {/* Said once, and only for a case the reader picked: what plays by itself does not speak over them. */}
      <output className="sr-only">
        {picked ? said : ""}
      </output>
    </div>
  );
}
