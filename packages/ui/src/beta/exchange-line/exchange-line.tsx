// Server-safe. The places where a rule waits, down a dotted line: at each one, what the agent says, what it is
// answered, and the verdict. Written exchanges, and the page says so beside the list.
import type * as React from "react";

import { cn } from "../../cn";

export interface ExchangeSaid {
  /** Who speaks (“The agent”, “The check”). */
  who: string;
  /** What is said, as typed. */
  line: string;
}
export interface Exchange {
  /** Where the rule waits (“At hand-in.”). */
  title: string;
  /** What happens there, in a sentence or two. */
  text: string;
  /** What the agent says. */
  agent: ExchangeSaid;
  /** What it is answered. */
  answer: ExchangeSaid;
  /** The verdict, in two or three words: the words say it, the lamp only repeats it. */
  verdict: string;
  /** The exchange goes through; the others are refusals. */
  passed?: boolean;
  /** Who answers, beside the lines: a mascot. Decoration. */
  media?: React.ReactNode;
}
export interface ExchangeLineProps extends Omit<React.ComponentProps<"ol">, "children"> {
  /** The exchanges, in the order the work meets them. */
  exchanges: readonly Exchange[];
}

/** A line of stops: a title and its sentence on the page, and the exchange in a small night panel. */
export function ExchangeLine({ exchanges, className, ...props }: Readonly<ExchangeLineProps>) {
  return (
    <ol className={cn("kz-exchanges", className)} {...props}>
      {exchanges.map(({ title, text, agent, answer, verdict, passed, media }) => (
        <li key={title} data-passed={passed ? "" : undefined}>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
          <div className="kz-exchange">
            <p>
              <b>{agent.who}</b>
              {agent.line}
            </p>
            {media && <span aria-hidden="true">{media}</span>}
            <p>
              <b>{answer.who}</b>
              {answer.line}
            </p>
            <strong>{verdict}</strong>
          </div>
        </li>
      ))}
    </ol>
  );
}
