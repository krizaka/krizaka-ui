// Client (a choice, and the scene's clock). A board of departures: one train for each ticket, where it is and why it
// waits. It has no clock of its own: it moves when the page's `JourneyScene` changes step, and rests when the scene does.
// Its rows are examples, and the board says so: the demonstration mark is not optional.
import * as React from "react";

import { cn } from "../../cn";
import { JOURNEY_STEP_EVENT, JOURNEY_STEPS, type JourneyStepEvent, type JourneyStepId } from "../journey-scene/journey-step";

/** What a state means for the ticket: on its way, refused, arrived, or waiting for a person. */
export type DepartureTone = "go" | "no" | "done" | "wait";
export interface DepartureState {
  /** The station the train is at, or heads for. */
  station: string;
  /** Where the train is on its track, from 0 (the start) to 1 (the arrival). */
  at: number;
  /** The state, in two or three words. The words say it; the lamp only repeats it. */
  status: string;
  tone: DepartureTone;
  /** Why it is there, in a sentence: shown when the row is picked. */
  why: string;
}
export interface DepartureRow {
  /** The tickets this row shows, one after the other; examples, never a real title. */
  titles: readonly string[];
  /** The states the train goes through, in order; one state for a train that waits. */
  states: readonly DepartureState[];
  /** The state shown first. @default 0 */
  from?: number;
  /** This row is the train of the page's `JourneyScene`: `states` has one state for each of its six steps. */
  followsJourney?: boolean;
  /** Said before `why` when the row is picked (“It is the train of the scene above.”). */
  note?: string;
}
export interface DeparturesBoardProps extends Omit<React.ComponentProps<"section">, "children" | "title"> {
  /** The board's name (“Departures”). */
  title: string;
  /** The mark that says the rows are examples (“Demonstration”). Mandatory: the board never passes for live data. */
  demo: string;
  /** The names of the four columns. */
  columns: { train: string; station: string; status: string; track: string };
  /** A row for each train: example tickets, never real ones. */
  rows: readonly DepartureRow[];
  /** How many stations a track shows. @default 4 */
  stations?: number;
  /** One sentence under the board: what the examples are. */
  foot: string;
}

interface Shown {
  title: number;
  state: number;
}
const start = (rows: readonly DepartureRow[]): Shown[] => rows.map((row) => ({ title: 0, state: row.from ?? 0 }));

/** The rows after the scene moved to `step`: its own row follows it, and one other train goes one state further. */
function advance(rows: readonly DepartureRow[], shown: readonly Shown[], step: JourneyStepId, turn: number): Shown[] {
  const free = rows.flatMap((row, i) => (!row.followsJourney && row.states.length > 1 ? [i] : []));
  const moved = free.length > 0 ? free[turn % free.length] : -1;
  return rows.map((row, i) => {
    const now = shown[i]!;
    if (row.followsJourney) {
      return { ...now, state: Math.min(JOURNEY_STEPS.indexOf(step), row.states.length - 1) };
    }
    if (i !== moved) {
      return now;
    }
    const arrived = now.state >= row.states.length - 1;
    return arrived ? { title: (now.title + 1) % row.titles.length, state: 0 } : { ...now, state: now.state + 1 };
  });
}

/** The scene's steps as they come, while its clock runs: `onStep` is called once for each new one. */
function useJourneySteps(onStep: (step: JourneyStepId) => void) {
  const latest = React.useRef(onStep);
  React.useEffect(() => {
    latest.current = onStep;
  });
  React.useEffect(() => {
    let last: JourneyStepId | null = null;
    const hear = (event: Event) => {
      const { step, running } = (event as CustomEvent<JourneyStepEvent>).detail;
      if (step !== last && (running || last === null)) {
        last = step;
        latest.current(step);
      }
    };
    document.addEventListener(JOURNEY_STEP_EVENT, hear);
    return () => document.removeEventListener(JOURNEY_STEP_EVENT, hear);
  }, []);
}

function MiniTrain() {
  return (
    <svg viewBox="0 0 60 30" aria-hidden="true" focusable="false">
      <rect x="3" y="6" width="17" height="16" rx="2" />
      <rect x="20" y="11" width="28" height="11" rx="4" />
      <rect x="40" y="4" width="5" height="8" />
      <g data-gold="">
        <rect x="6" y="9" width="10" height="7" rx="1" />
        <rect x="38" y="2" width="9" height="3" rx="1" />
        <circle cx="12" cy="24" r="4.5" />
        <circle cx="27" cy="24" r="4.5" />
        <circle cx="42" cy="25" r="3.5" />
      </g>
    </svg>
  );
}

/** A board of departures: a row for each example ticket, its station, its state and its place on the track. */
export function DeparturesBoard({ title, demo, columns, rows, stations = 4, foot, className, ...props }: Readonly<DeparturesBoardProps>) {
  const [shown, setShown] = React.useState(() => start(rows));
  const [picked, setPicked] = React.useState(0);
  const turn = React.useRef(0);
  useJourneySteps((step) => setShown((before) => advance(rows, before, step, turn.current++)));
  const stateOf = (i: number) => rows[i]!.states[shown[i]!.state]!;
  const chosen = rows[picked]!;

  return (
    <section aria-label={title} className={cn("kz-board", className)} {...props}>
      <p className="kz-board-top">
        <span>{title}</span>
        <strong>{demo}</strong>
      </p>
      <p className="kz-board-head" aria-hidden="true">
        <span>{columns.train}</span>
        <span>{columns.station}</span>
        <span>{columns.status}</span>
        <span>{columns.track}</span>
      </p>
      <ul>
        {rows.map((row, i) => {
          const state = stateOf(i);
          const name = row.titles[shown[i]!.title]!;
          return (
            <li key={row.titles[0]}>
              <button type="button" aria-pressed={i === picked} data-tone={state.tone} onClick={() => setPicked(i)}>
                <span key={name} data-cell="train">
                  <i className="sr-only">{columns.train} : </i>
                  {name}
                </span>
                <span key={state.station} data-cell="station">
                  <i className="sr-only">{columns.station} : </i>
                  {state.station}
                </span>
                <span key={state.status} data-cell="status">
                  <i className="sr-only">{columns.status} : </i>
                  {state.status}
                </span>
                <span data-cell="track" aria-hidden="true" style={{ "--kz-at": state.at } as React.CSSProperties}>
                  {Array.from({ length: stations }, (_, n) => (
                    <b key={n} style={{ "--kz-stop": n / (stations - 1) } as React.CSSProperties} />
                  ))}
                  <MiniTrain />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="kz-board-why" aria-live="polite">
        {chosen.note && `${chosen.note} `}
        {stateOf(picked).why}
      </p>
      <p className="kz-board-foot">{foot}</p>
    </section>
  );
}
