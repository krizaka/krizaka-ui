import { Tabs } from "@krizaka/ui/tabs";

const STEPS = [
  { id: "ask", title: "Ask", line: "Write the question as you would say it.", panel: "“When does the lease end?”" },
  { id: "read", title: "Read", line: "Each answer comes with the sentence it quotes.", panel: "“The lease ends on June 30, 2027.” Lease, page 4." },
  { id: "decide", title: "Decide", line: "Nothing is sent before you say so.", panel: "The renewal notice is ready, and waits for you." },
];

// A picker of steps: `description` is a tab's second line; `orientation` per width puts the steps across on a phone and
// down beside the panel from 64rem. The arrow keys follow. On a phone the line is said in the panel. `routeKey` keeps the
// open step in the URL (`?step=read`), so a link opens it.
export default function TabsSteps() {
  return (
    <Tabs.Root
      routeKey="step"
      routeValues={STEPS.map((step) => step.id)}
      orientation={{ base: "horizontal", lg: "vertical" }}
      className="w-full lg:gap-10"
    >
      <Tabs.List aria-label="How it works" className="lg:w-80">
        {STEPS.map((step) => (
          <Tabs.Trigger key={step.id} value={step.id} description={step.line}>
            {step.title}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {STEPS.map((step) => (
        <Tabs.Content key={step.id} value={step.id} className="grid content-start gap-2 text-body-md">
          <p className="m-0 text-fg-secondary lg:hidden">{step.line}</p>
          <p className="m-0 text-fg">{step.panel}</p>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
