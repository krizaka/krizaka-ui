import { StepTransition } from "@krizaka/ui/beta/step-transition";
import { SlotPicker } from "@krizaka/ui/slot-picker";
import * as React from "react";

const weeks = [
  { id: "2026-10-19", label: "19 – 25 Oct", day: "Mon", hours: ["9:00", "10:30", "14:00"] },
  { id: "2026-10-26", label: "26 Oct – 1 Nov", day: "Tue", hours: ["11:00", "15:30"] },
];

// The hours of the week arrive from the side the reader chose; the buttons stay still and keep the focus.
export default function StepTransitionWeek() {
  const [week, setWeek] = React.useState(weeks[0]!.id);
  const shown = weeks.find((w) => w.id === week)!;
  return (
    <StepTransition step={Date.parse(week)} moves="ul" focusHeading={false} className="w-full max-w-md">
      <SlotPicker
        label="Free hours"
        emptyLabel="No free hour this week"
        days={[{ id: week, label: shown.day, slots: shown.hours.map((hour) => ({ id: `${week} ${hour}`, label: hour })) }]}
        week={week}
        weekLabel={shown.label}
        weekButtons={{ previous: "Previous week", today: "Today", next: "Next week" }}
        minWeek={weeks[0]!.id}
        maxWeek={weeks[1]!.id}
        onWeekChange={setWeek}
      />
    </StepTransition>
  );
}
