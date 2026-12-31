import { DecisionCard } from "@krizaka/ui/beta/decision-card";
import { PersonFace } from "@krizaka/ui/beta/reading-line";

const words = {
  waiting: { title: "It waits.", text: "This cannot be undone. Nobody will do it for you." },
  yes: { title: "It starts.", text: "You said yes. A team takes it, with the same checks as the others." },
  no: { title: "It stops there.", text: "You said no. Nothing was touched." },
};

// Nothing starts until a person answers; the answer can be taken back.
export default function DecisionCardOnHold() {
  return <DecisionCard className="max-w-xl" subject="Delete the old accounts" words={words} actions={{ yes: "Say yes", no: "Say no", back: "Put back on hold" }} face={<PersonFace />} />;
}
