import { type Exchange, ExchangeLine } from "@krizaka/ui/beta/exchange-line";
import { Mascot } from "@krizaka/ui/mascots";

const agent = (line: string) => ({ who: "The agent", line });
const exchanges: Exchange[] = [
  { title: "At every step.", text: "A dangerous command is refused before it runs.", agent: agent("> printing the key to check."), answer: { who: "The check", line: "> no. use it without showing it." }, verdict: "Not like that.", media: <Mascot bird="falcon" mood="error" tone="own" size={74} /> },
  { title: "On GitHub.", text: "The tests run in a neutral place.", agent: agent("> it works on my machine."), answer: { who: "GitHub", line: "> not here. a test fails." }, verdict: "It is red." },
  { title: "And now it passes.", text: "The change joins the official version.", agent: agent("> what now?"), answer: { who: "Another agent", line: "> nothing to add." }, verdict: "Accepted.", passed: true, media: <Mascot bird="owl" mood="success" tone="own" size={74} /> },
];

// Where a rule waits: what the agent says, what it is answered, the verdict.
export default function ExchangeLineExchanges() {
  return <ExchangeLine exchanges={exchanges} />;
}
