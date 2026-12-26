import { changedMark, ListShift, useChangedRows } from "@krizaka/ui/beta/list-shift";
import { Button } from "@krizaka/ui/button";
import * as React from "react";

const first = [
  { id: "r1", name: "Spring poster", state: "Waiting" },
  { id: "r2", name: "Shop video", state: "Running" },
  { id: "r3", name: "Product photos", state: "Running" },
];

// A run starts, changes or ends: it arrives, washes once, or leaves while the others close the gap.
export default function ListShiftRuns() {
  const [runs, setRuns] = React.useState(first);
  const changes = useChangedRows(runs, (run) => run.id, (run) => run.state);
  const add = () => setRuns([{ id: `r${Date.now()}`, name: "New run", state: "Waiting" }, ...runs]);
  const start = (id: string) => setRuns(runs.map((run) => (run.id === id ? { ...run, state: "Running" } : run)));
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Button variant="secondary" onClick={add}>Add a run</Button>
      <ListShift data-kz-arrival="flash">
        <ul aria-label="Runs in progress" className="m-0 flex list-none flex-col gap-2 p-0">
          {runs.map((run) => (
            <li key={run.id} {...changedMark(changes.get(run.id))} className="flex items-center gap-2 border border-border-default p-2 text-sm text-fg">
              <span className="min-w-0 flex-1">{run.name}</span>
              <span className="text-fg-secondary">{run.state}</span>
              {run.state === "Waiting" ? <Button size="sm" variant="ghost" aria-label={`Start ${run.name}`} onClick={() => start(run.id)}>Start</Button> : null}
              <Button size="sm" variant="ghost" aria-label={`End ${run.name}`} onClick={() => setRuns(runs.filter((r) => r.id !== run.id))}>End</Button>
            </li>
          ))}
        </ul>
      </ListShift>
    </div>
  );
}
