// Client (a choice, a timer). The hard questions, one at a time: the question, a large answer, and a round stamp that
// says how sure it is. It goes from one to the next by itself until a question is pressed.
import * as React from "react";

import { cn } from "../../cn";
import { Mascot } from "../../mascots";
import { useCalm, useInView, usePageHidden } from "../../media";
import { PlayButton } from "../play-button";
import { Typed } from "../typed";

/** How long an answer stays before the next question. */
const ANSWER_MS = 5200;
const LETTER_MS = 24;

/** How sure an answer is: `seen` (it was seen), `open` (not yet), `unknown` (nobody measured it). */
export type AnswerStamp = "seen" | "open" | "unknown";
export interface BoardQuestion {
  /** A stable key. */
  id: string;
  /** The question on its button, short. */
  label: string;
  /** The question as it is asked, on the board. */
  question: string;
  /** The answer, in one to three words. */
  answer: string;
  /** What is behind it, in a sentence or two. */
  text: string;
  /** How sure it is. */
  stamp: AnswerStamp;
}
export interface AnswerBoardLabels {
  play: string;
  pause: string;
}
export const answerBoardLabels: AnswerBoardLabels = { play: "Go through the questions", pause: "Pause the questions" };

export interface AnswerBoardProps extends Omit<React.ComponentProps<"section">, "children"> {
  /** The board's accessible name. */
  label: string;
  /** The questions, in the order the board turns. */
  questions: readonly BoardQuestion[];
  /** The words on the stamps. */
  stamps: Readonly<Record<AnswerStamp, string>>;
  /** Goes from one question to the next until one is pressed (never under reduced motion). @default true */
  autoplay?: boolean;
  /** The controls' words, translated. */
  labels?: AnswerBoardLabels;
}

/** The record under the stamp: it turns while the board plays. */
function RecordDisc() {
  return (
    <svg className="kz-answer-record" viewBox="0 0 300 300" focusable="false">
      <circle cx="150" cy="150" r="146" fill="#ffc45a" stroke="#26304a" strokeWidth="1.4" />
      {[112, 118, 124, 130, 136].map((r) => (
        <circle key={r} cx="150" cy="150" r={r} fill="none" stroke="#be601e" strokeOpacity=".42" />
      ))}
      <path d="M150 150L8 116A146 146 0 0 1 32 64zM150 150L292 184A146 146 0 0 1 268 236z" fill="#fff" opacity=".4" />
    </svg>
  );
}

/** Without a script no question can be pressed: every answer is written out. */
function EveryAnswer({ questions, stamps }: Readonly<Pick<AnswerBoardProps, "questions" | "stamps">>) {
  return (
    <noscript>
      <ul className="kz-answer-all">
        {questions.map((one) => (
          <li key={one.id}>
            {one.question} <strong>{one.answer}</strong> {one.text} ({stamps[one.stamp]})
          </li>
        ))}
      </ul>
    </noscript>
  );
}

/** Questions, one large answer at a time, and a stamp that says how sure it is. */
export function AnswerBoard({ label, questions, stamps, autoplay = true, labels = answerBoardLabels, className, ...props }: Readonly<AnswerBoardProps>) {
  const calm = useCalm();
  const hidden = usePageHidden();
  const [index, setIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(autoplay);
  const [pressed, setPressed] = React.useState(false);
  const [seen, setSeen] = React.useState(false);
  const root = React.useRef<HTMLElement>(null);
  useInView(root, setSeen, true, 0.25);
  const moving = playing && seen && !calm && !hidden;
  React.useEffect(() => {
    if (!moving) {
      return;
    }
    const timer = setTimeout(() => setIndex((i) => (i + 1) % questions.length), ANSWER_MS);
    return () => clearTimeout(timer);
  }, [moving, index, questions.length]);

  const current = questions[index]!;
  const press = (next: number) => {
    setPlaying(false);
    setPressed(true);
    setIndex(next);
  };
  return (
    <section ref={root} aria-label={label} className={cn("kz-answer", className)} data-still={moving ? undefined : ""} {...props}>
      <p className="kz-answer-question">
        <span className="sr-only">{current.question}</span>
        <Typed key={current.id} text={current.question} every={LETTER_MS} still={calm} />
        <i aria-hidden="true" />
      </p>
      {/* Spoken only for a question that was pressed: the rotation does not speak over the reader. */}
      <div key={current.id} className="kz-answer-words">
        <p className="kz-answer-title">{current.answer}</p>
        <p>{current.text}</p>
        <p className="sr-only">{stamps[current.stamp]}</p>
      </div>
      <p className="sr-only" role="status">
        {pressed ? `${current.answer} ${current.text} ${stamps[current.stamp]}` : ""}
      </p>
      <div className="kz-answer-proof" aria-hidden="true">
        <RecordDisc />
        <span key={current.id} className="kz-answer-stamp" data-stamp={current.stamp}>
          {stamps[current.stamp]}
        </span>
        <Mascot bird="owl" tone="own" mood={current.stamp === "seen" ? "success" : "thinking"} size={148} animated={moving} />
      </div>
      <div className="kz-answer-choice">
        {questions.map((one, i) => (
          <button key={one.id} type="button" aria-pressed={i === index} onClick={() => press(i)}>
            {one.label}
          </button>
        ))}
        {!calm && <PlayButton playing={playing} labels={labels} onToggle={() => setPlaying((on) => !on)} />}
      </div>
      <EveryAnswer questions={questions} stamps={stamps} />
    </section>
  );
}
