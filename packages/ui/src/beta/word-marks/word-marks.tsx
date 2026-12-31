// Server-safe. What a pen adds to a word: a zigzag under it, a stroke through it. The strokes are written once as the
// words are reached (motion.css, `[data-reveal]` with MotionObserver) and are simply there without the script.
import type * as React from "react";

import { cn } from "../../cn";

const TEETH = "M2 11L15 3l13 8 13-8 13 8 13-8 13 8 13-8 13 8 13-8 13 8 13-8 13 8";

/** A word with a zigzag under it: the one word of a title that carries it. Once a page. */
export function Zigzag({ children, className, ...props }: Readonly<React.ComponentProps<"span">>) {
  return (
    <span className={cn("kz-zigzag", className)} {...props}>
      {children}
      <svg viewBox="0 0 160 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={TEETH} fill="none" stroke="currentColor" strokeWidth="2.4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export interface StruckClaim {
  /** The sentence the page does not say. */
  claim: string;
  /** Why not. */
  reason: string;
}
export interface StruckClaimsProps extends Omit<React.ComponentProps<"ul">, "children"> {
  /** The sentences left out, each with its reason. */
  claims: readonly StruckClaim[];
  /** Said before each claim by a screen reader, which does not read the stroke (“We do not say:”). */
  struckLabel: string;
}
/** Sentences the page refuses to say, struck, with the reason beside each. */
export function StruckClaims({ claims, struckLabel, className, ...props }: Readonly<StruckClaimsProps>) {
  return (
    <ul className={cn("kz-struck", className)} {...props}>
      {claims.map(({ claim, reason }) => (
        <li key={claim} data-reveal="">
          <p className="kz-struck-claim">
            <span className="sr-only">{struckLabel} </span>
            <s>{claim}</s>
          </p>
          <p>{reason}</p>
        </li>
      ))}
    </ul>
  );
}
