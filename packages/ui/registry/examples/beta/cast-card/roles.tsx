import { CastCard, type CastRole, Lantern, RoleCards } from "@krizaka/ui/beta/cast-card";
import { Mascot } from "@krizaka/ui/mascots";

const owl = <Mascot bird="owl" mood="thinking" tone="own" size={150} />;
const card = (name: string, place: string, does: string) => <CastCard picture={owl} mark="AI" markLabel="Artificial intelligence" name={name} place={place} does={does} />;
const roles: CastRole[] = [
  { id: "decides", verb: "Decides.", who: "A person.", text: "They set the goal. Money and what cannot be undone stay with them.", media: <Lantern size={110} />, look: "night" },
  {
    id: "prepares",
    verb: "Prepares.",
    who: "A chief of staff and a technical lead. Two AIs.",
    cast: (
      <>
        {card("The first", "on the platform", "It helps to choose.")}
        {card("The second", "in the signal box", "It cuts the work.")}
      </>
    ),
  },
  { id: "writes", verb: "Writes.", who: "A team of agents.", text: "One ticket at a time, in its own copy of the code.", media: <Mascot bird="duck" mood="welcome" tone="own" size={84} /> },
  { id: "refuses", verb: "Refuses.", who: "Checks, then another agent.", text: "No one approves their own work.", media: <Mascot bird="falcon" mood="thinking" tone="own" size={84} />, look: "wide" },
];

// Who does what: the one who decides under a lit lantern, the two with pictures in the wide column.
export default function CastCardRoles() {
  return <RoleCards roles={roles} />;
}
