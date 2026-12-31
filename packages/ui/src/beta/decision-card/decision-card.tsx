// Client (a choice). A card that waits for a person: nothing starts until they say yes or no, and either can be taken
// back. A demonstration on a public page: it decides nothing real.
import * as React from "react";

import { Button } from "../../button";
import { cn } from "../../cn";

export type Decision = "waiting" | "yes" | "no";
export interface DecisionWords {
  /** The state in a few words (“It waits.”). */
  title: string;
  /** What it means, in a sentence. */
  text: string;
}
export interface DecisionCardProps extends Omit<React.ComponentProps<"div">, "children" | "title"> {
  /** What is to be decided. */
  subject: string;
  /** The words of each state. */
  words: Readonly<Record<Decision, DecisionWords>>;
  /** The buttons' words. */
  actions: { yes: string; no: string; back: string };
  /** The one who decides: a drawing in the corner. */
  face?: React.ReactNode;
}

/** A card on hold: yes, no, or back on hold. */
export function DecisionCard({ subject, words, actions, face, className, ...props }: Readonly<DecisionCardProps>) {
  const [decision, setDecision] = React.useState<Decision>("waiting");
  const buttons = React.useRef<HTMLDivElement>(null);
  // The buttons change under the finger: the focus goes to the first of the new ones, never to the top of the page.
  const answered = React.useRef(false);
  React.useLayoutEffect(() => {
    if (answered.current) {
      buttons.current!.querySelector("button")!.focus();
    }
    answered.current = false;
  }, [decision]);
  const answer = (next: Decision) => {
    answered.current = true;
    setDecision(next);
  };
  return (
    <div className={cn("kz-decision", className)} data-decision={decision} {...props}>
      {face && (
        <div className="kz-decision-face" aria-hidden="true">
          {face}
        </div>
      )}
      <h3>{subject}</h3>
      <p role="status">
        <strong>{words[decision].title}</strong> {words[decision].text}
      </p>
      <div ref={buttons} className="kz-decision-actions">
        {decision === "waiting" ? (
          <>
            <Button key="yes" type="button" variant="primary" size="lg" onClick={() => answer("yes")}>
              {actions.yes}
            </Button>
            <Button key="no" type="button" variant="secondary" size="lg" onClick={() => answer("no")}>
              {actions.no}
            </Button>
          </>
        ) : (
          <Button key="back" type="button" variant="secondary" size="lg" onClick={() => answer("waiting")}>
            {actions.back}
          </Button>
        )}
      </div>
    </div>
  );
}
