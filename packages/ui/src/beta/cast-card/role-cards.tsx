// Who does what, as cards: the one who decides on a night card, the ones with pictures in the wide column, the others
// beside. The words are the content; a drawing only repeats them.
import type * as React from "react";

import { cn } from "../../cn";

export interface CastRole {
  id: string;
  /** What they do, in a verb (“Decides.”). */
  verb: string;
  /** Who they are (“A person.”). */
  who: string;
  /** What it means, in a sentence. */
  text?: string;
  /** A drawing of them: decoration, hidden from assistive technology. */
  media?: React.ReactNode;
  /** Their pictures with captions (`CastCard`): the card takes the wide column. */
  cast?: React.ReactNode;
  /** `night`: the card of the one the page is about. `wide`: the last card, across the whole row. */
  look?: "night" | "wide";
}
export interface RoleCardsProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** Who does what, in the order the work meets them. */
  roles: readonly CastRole[];
}

/** Who does what: a card for each role, its verb as a heading. */
export function RoleCards({ roles, className, ...props }: Readonly<RoleCardsProps>) {
  return (
    <div className={cn("kz-roles", className)} {...props}>
      {roles.map((role) => (
        <article key={role.id} data-look={role.look} data-cast={role.cast ? "" : undefined}>
          {role.media && <div aria-hidden="true">{role.media}</div>}
          <h3>{role.verb}</h3>
          <p>
            <strong>{role.who}</strong>
          </p>
          {role.text && <p>{role.text}</p>}
          {role.cast && <div className="kz-roles-cast">{role.cast}</div>}
        </article>
      ))}
    </div>
  );
}
