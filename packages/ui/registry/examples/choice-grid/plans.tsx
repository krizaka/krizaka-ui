"use client";

import { ChoiceGrid } from "@krizaka/ui/choice-grid";
import { useState } from "react";

// Selectable: a radio group — one tab stop, the arrow keys move and choose.
/** The number of people a plan is for, drawn large. */
const People = ({ count }: { count: string }) => <span className="font-display text-3xl font-semibold tabular-nums">{count}</span>;

export default function ChoiceGridPlans() {
  const [plan, setPlan] = useState("creator");
  return (
    <ChoiceGrid
      label="Choose your plan"
      tag="Step 1 of 3"
      caption="You can change it at any time."
      value={plan}
      onValueChange={setPlan}
      items={[
        { id: "starter", visual: <People count="1" />, name: "Starter", title: "Publish and get paid" },
        { id: "creator", visual: <People count="3" />, name: "Creator", title: "Challenges and auctions" },
        { id: "studio", visual: <People count="10" />, name: "Studio", title: "A team, shared earnings" },
      ]}
    />
  );
}
