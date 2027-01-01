// Client (a choice, a timer). A lane with its checkpoints: the reader picks a case and sees how far it goes. The check
// that refuses it stops it, those after it were never asked. It may show its cases once by itself, until one is picked.
import * as React from "react";

import { cn } from "../../cn";
import { useCalm, useInView, useLatest, usePageHidden } from "../../media";
import { ENDS, HORIZONTAL, nextIndex, VERTICAL } from "../../roving";
import { PlayButton } from "../play-button";
import { sendLaneCase } from "./lane-event";
import { LaneSheet } from "./lane-sheet";

/** How long a case stays, when the lane shows them by itself. */
const CASE_MS = 4200;

export interface LaneGate {
  /** A stable key. */
  id: string;
  /** The checkpoint's name. */
  label: string;
  /** What it looks at, in a few words. Shown by the card only. */
  hint?: string;
  /** Who keeps it, above its lamp: a mascot, a mark. Decoration. */
  keeper?: React.ReactNode;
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
  /** Who stops it, above the verdict (“Who stops it: the check, at hand-in”). */
  where?: string;
  /** The verdict, in a few words. */
  title: string;
  /** What happens then, in a sentence. */
  text: string;
  /** What the one who stops it says, under the verdict. */
  says?: string;
  /** Something beside the verdict, or beside what is said: a mascot, an icon. Decoration. */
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
  /** `rail`: lamps on a rail, beside the choices. `card`: one card, the choices over the checks (five at most), the verdict under them. @default "rail" */
  look?: "rail" | "card";
  /** The card only: the words before the choices (“Hand over:”). */
  prompt?: string;
  /** The card only: a line over the checks. */
  caption?: string;
  /** Shows the cases once by itself, until one is picked (never under reduced motion). @default false */
  autoplay?: boolean;
  /** What travels on the lane. Default: a plain square on the rail, a sheet in the card. */
  marker?: React.ReactNode;
  /** What goes in, at the start of the lane: the file's card. Decoration, as the whole lane is: never a control. */
  start?: React.ReactNode;
  /** Where it goes, at the end of the lane. Decoration, never a control. */
  destination?: React.ReactNode;
  /** The rail on a phone: `line` keeps the lane and names the reached gate only, `column` stands the gates one under the other with their names. @default "line" */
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
            {gate.keeper && <i>{gate.keeper}</i>}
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

const SIGNS: Readonly<Record<Exclude<GateState, "idle">, string>> = { passed: "M2.5 7.5l3 3 6-7", refused: "M3 3l8 8M11 3l-8 8", pending: "M7 2.5v5M7 11v.5" };

type CardTrackProps = Pick<GateLaneProps, "gates" | "marker" | "start" | "destination" | "caption"> & { current: LaneCase; shown: Shown; stop: number };
/** The card's drawing: what goes in with its stamp, the checks on a line, where it goes. Its words are read, its signs are not: the verdict says them. */
function CardTrack({ gates, marker, start, destination, caption, current, shown, stop }: Readonly<CardTrackProps>) {
  const count = gates.length;
  const turn = `${shown.index}-${shown.tours}`;
  const last = Math.min(stop, count - 1) + 1;
  return (
    <div className="kz-lane-row" data-outcome={current.outcome}>
      {start && (
        <div className="kz-lane-from">
          {start}
          <span key={turn} className="kz-lane-stamp" aria-hidden="true">
            {current.title}
          </span>
        </div>
      )}
      <div className="kz-lane-zone">
        {caption && <p>{caption}</p>}
        <ol style={{ "--count": count, "--stop": stop } as React.CSSProperties}>
          {gates.map((gate, i) => {
            const shows = gateState(i, stop, current.outcome);
            return (
              <li key={gate.id} data-gate={gate.id} data-shows={shows} style={{ "--late": (i + 1) / last } as React.CSSProperties}>
                <span className="kz-lane-node" aria-hidden="true">
                  {shows !== "idle" && (
                    <svg key={turn} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <path d={SIGNS[shows]} />
                    </svg>
                  )}
                </span>
                <b>{gate.label}</b>
                {gate.hint && <small>{gate.hint}</small>}
              </li>
            );
          })}
          <li key={turn} className="kz-lane-fill" aria-hidden="true">
            <span>{marker ?? <LaneSheet />}</span>
          </li>
        </ol>
      </div>
      {destination && (
        <div className="kz-lane-to" data-reached={current.outcome === "accepted" ? "" : undefined}>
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
        {current.where && <p className="kz-lane-where">{current.where}</p>}
        <p className="kz-lane-title">{current.title}</p>
        <p>{current.text}</p>
        {current.says && <p className="kz-lane-says">{current.says}</p>}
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
export function GateLane({ label, gates, cases, defaultCase, autoplay = false, marker, start, destination, phone = "line", look = "rail", prompt, caption, backdrop, onCaseChange, labels = gateLaneLabels, className, ...props }: Readonly<GateLaneProps>) {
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

  const card = look === "card";
  const current = cases[shown.index]!;
  // Other blocks of the page follow the case shown (a table of checks lights its line): they listen, the page writes no code.
  React.useEffect(() => {
    sendLaneCase(current.id);
  }, [current.id]);
  const found = gates.findIndex((gate) => gate.id === current.gate);
  const stop = found === -1 ? gates.length : found;
  const verdict = `${current.title} ${current.text}`;
  const gate = found === -1 ? undefined : `${gates[found]!.label}:`;
  const said = [gate, verdict, current.says].filter(Boolean).join(" ");
  return (
    <div ref={root} className={cn("kz-lane", className)} data-look={card ? "card" : undefined} data-single={cases.length === 1 ? "" : undefined} {...props}>
      {cases.length > 1 && (
        <div className="kz-lane-choice">
          {card && prompt && (
            <span className="kz-lane-prompt" aria-hidden="true">
              {prompt}
            </span>
          )}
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
        {card ? (
          <CardTrack gates={gates} marker={marker} start={start} destination={destination} caption={caption} current={current} shown={shown} stop={stop} />
        ) : (
          <Track gates={gates} marker={marker} backdrop={backdrop} start={start} destination={destination} phone={phone} current={current} shown={shown} stop={stop} />
        )}
        <Verdict key={current.id} current={current} />
      </div>
      {/* Said once, and only for a case the reader picked: what plays by itself does not speak over them. */}
      <output className="sr-only">
        {picked ? said : ""}
      </output>
    </div>
  );
}
