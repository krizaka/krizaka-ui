// A member of the cast as a picture with its caption: who it is, where it stands, what it does. A generated picture
// of an assistant carries its mark (“AI”) on the picture itself, and the mark is not optional.
import type * as React from "react";

import { cn } from "../../cn";

export interface CastCardProps extends Omit<React.ComponentProps<"figure">, "children"> {
  /** The picture: an `<img>` with its `alt`, or the framework's image component. */
  picture: React.ReactNode;
  /** The mark on the picture (“AI”): the reader always knows the one shown is not a person. */
  mark: string;
  /** What the mark means, for assistive technology (“Artificial intelligence”). */
  markLabel: string;
  /** The name. */
  name: string;
  /** Where it stands (“on the platform”). */
  place: string;
  /** What it does, in a sentence. */
  does: string;
  /** Something it says. */
  quote?: string;
}

/** A picture of one of the cast, its mark, and its caption over the foot of the picture. */
export function CastCard({ picture, mark, markLabel, name, place, does, quote, className, ...props }: Readonly<CastCardProps>) {
  return (
    <figure className={cn("kz-cast", className)} {...props}>
      {picture}
      <abbr title={markLabel}>{mark}</abbr>
      <figcaption>
        <b>{name}</b>
        <span>{place}</span>
        <strong>{does}</strong>
        {quote && <q>{quote}</q>}
      </figcaption>
    </figure>
  );
}
