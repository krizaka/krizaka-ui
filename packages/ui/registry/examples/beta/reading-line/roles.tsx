import { type LineRole, PersonFace, RoleLine } from "@krizaka/ui/beta/reading-line";
import { Mascot } from "@krizaka/ui/mascots";

const roles: LineRole[] = [
  { id: "decides", verb: "Decides.", who: "A person.", text: "They set the goal. What cannot be undone stays with them.", faces: <PersonFace /> },
  { id: "writes", verb: "Writes.", who: "A team of agents.", text: "One ticket at a time, in its own copy of the code.", faces: <Mascot bird="duck" mood="welcome" tone="own" size={84} /> },
  { id: "refuses", verb: "Refuses.", who: "Checks, then another agent.", text: "Nobody approves their own work.", refuses: true, faces: <Mascot bird="falcon" mood="error" tone="own" size={84} /> },
];

// The small page goes down with the reader, and turns red at the one who refuses.
export default function ReadingLineRoles() {
  return <RoleLine roles={roles} />;
}
