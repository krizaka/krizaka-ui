// Client (timers, a list). What a customer sees beside what the shop sees: a pressed time jumps, is taken, and its row lands
// in the agenda at its place in the day. A demonstration on a public page: it books nothing.
import * as React from "react";

import { Agenda, type AgendaItem } from "../../agenda";
import { cn } from "../../cn";
import { useInView, useLatest, usePrefersReducedMotion } from "../../media";
import { SlotPicker } from "../../slot-picker";

/** How long a pressed time jumps before its row lands (`kz-booking-jump`, beta.css). */
const JUMP = 320;
/** How long the block stays in view before it takes its own time. */
const PAUSE = 1300;

export type BookingAppointment = Omit<AgendaItem, "changed" | "href">;
export interface BookingTime {
  /** A stable key, of the time and of its row. */
  id: string;
  /** The time in words, formatted by the host (`1:00 PM`). */
  label: string;
  /** Already taken when the page opens. */
  disabled?: boolean;
  /** The row the time becomes in the agenda. */
  row: Omit<BookingAppointment, "id">;
}
/** Every word of the block, in the reader's language. */
export interface BookingPairLabels {
  /** The customer's side: the shop, the service, the day, the name of the list of times. */
  shop: string;
  service: string;
  day: string;
  times: string;
  /** Read with a time that is not free any more. */
  taken: string;
  /** Said in place of the times when there is none at all. */
  full: string;
  /** The title of the shop's side. */
  agenda: string;
  /** Said after the time the reader took (`It is in the agenda.`). */
  added: string;
}
export type BookingTaker = "reader" | "block";

export interface BookingPairProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** The times of the day, in order. */
  times: readonly BookingTime[];
  /** What is already in the shop's agenda, in any order. */
  agenda: readonly BookingAppointment[];
  /** The time the block takes by itself, once, when it stays in view and nobody pressed one. */
  shows?: string;
  /** Called when a time is taken: by the reader, or by the block itself. */
  onTake?: (id: string, by: BookingTaker) => void;
  /** The instant of the agenda's « now » line; none hides it. */
  now?: Date;
  /** The locale of the agenda's times. Default `en-US`. */
  locale?: string;
  /** The time zone of the shop. */
  timeZone?: string;
  /** The block's words, translated. */
  labels: BookingPairLabels;
}

interface Going {
  readonly id: string;
  readonly by: BookingTaker;
}

/** The times taken so far, and the one that jumps before it lands. */
function useTaking({ times, onTake }: Pick<BookingPairProps, "times" | "onTake">, beforeLanding: (id: string) => void) {
  const still = usePrefersReducedMotion();
  const [taken, setTaken] = React.useState<readonly string[]>([]);
  const [going, setGoing] = React.useState<Going | null>(null);
  const [said, setSaid] = React.useState<string | null>(null);
  const land = useLatest(({ id, by }: Going) => {
    beforeLanding(id);
    setTaken((before) => [...before, id]);
    if (by === "reader") {
      setSaid(times.find((time) => time.id === id)!.label);
    }
    onTake?.(id, by);
  });
  React.useEffect(() => {
    if (!going) {
      return;
    }
    const timer = setTimeout(() => {
      setGoing(null);
      land.current(going);
    }, JUMP);
    return () => clearTimeout(timer);
  }, [going, land]);
  const take = (id: string, by: BookingTaker) => {
    const free = times.some((time) => time.id === id && !time.disabled) && !taken.includes(id);
    if (!free || going?.id === id) {
      return;
    }
    if (going) {
      land.current(going);
    }
    if (still) {
      land.current({ id, by });
    } else {
      setGoing({ id, by });
    }
  };
  return { still, taken, going, said, take };
}

/** A taken time is disabled, and a disabled button loses the keyboard: the focus goes to the next free time, or the one before. */
function useKeptFocus(root: React.RefObject<HTMLElement | null>, times: readonly BookingTime[]) {
  const from = React.useRef(-1);
  const buttons = () => [...(root.current?.querySelectorAll<HTMLButtonElement>(".kz-booking-shop li > button") ?? [])];
  React.useLayoutEffect(() => {
    if (from.current < 0) {
      return;
    }
    const all = buttons();
    const free = (one: HTMLButtonElement) => !one.disabled;
    const next = all.slice(from.current).find(free) ?? all.slice(0, from.current).filter(free).at(-1);
    from.current = -1;
    next?.focus();
  });
  return (id: string) => {
    const focused = buttons().findIndex((one) => one === document.activeElement);
    if (focused >= 0 && times[focused]?.id === id) {
      from.current = focused;
    }
  };
}

/** The free times of a shop beside its agenda: the time pressed on one side is the row that lands on the other. */
export function BookingPair({ times, agenda, shows, onTake, now, locale, timeZone, labels, className, ...props }: Readonly<BookingPairProps>) {
  const root = React.useRef<HTMLDivElement>(null);
  const [touched, setTouched] = React.useState(false);
  const [seen, setSeen] = React.useState(false);
  const { still, taken, going, said, take } = useTaking({ times, onTake }, useKeptFocus(root, times));
  const waiting = shows !== undefined && !touched;
  const show = useLatest(() => {
    setTouched(true);
    take(shows!, "block");
  });
  useInView(
    root,
    (visible) => {
      if (visible && still) {
        show.current();
      } else {
        setSeen(visible);
      }
    },
    waiting,
  );
  React.useEffect(() => {
    if (!seen || !waiting) {
      return;
    }
    const timer = setTimeout(() => show.current(), PAUSE);
    return () => clearTimeout(timer);
  }, [seen, waiting, show]);

  const slots = times.map(({ id, label, disabled }) => (disabled || taken.includes(id) ? { id, label, disabled: true, note: labels.taken } : { id, label }));
  const landed = times.filter(({ id }) => taken.includes(id)).map(({ id, row }) => ({ tone: "accent" as const, ...row, id, changed: true }));
  // The room of the row the block adds by itself is kept from the start, so nothing under the block moves.
  const room = { "--kz-booking-rows": agenda.length + (shows === undefined ? 0 : 1) } as React.CSSProperties;
  return (
    <div ref={root} className={cn("kz-booking", className)} {...props}>
      <div className="kz-booking-shop">
        <p className="kz-booking-title">{labels.shop}</p>
        <p className="kz-booking-line">{labels.service}</p>
        <SlotPicker
          days={[{ id: "day", label: labels.day, slots }]}
          label={labels.times}
          emptyLabel={labels.full}
          value={going?.id ?? null}
          onValueChange={(id) => {
            setTouched(true);
            take(id, "reader");
          }}
        />
      </div>
      <div className="kz-booking-agenda" style={room}>
        <p className="kz-booking-title">{labels.agenda}</p>
        <p className="kz-booking-line">{labels.day}</p>
        <Agenda aria-label={labels.agenda} items={[...agenda, ...landed]} now={now} locale={locale} timeZone={timeZone} />
      </div>
      <output className="sr-only">{said === null ? "" : `${said}: ${labels.added}`}</output>
    </div>
  );
}
