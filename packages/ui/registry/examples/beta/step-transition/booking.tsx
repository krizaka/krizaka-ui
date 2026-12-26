import { StepTransition } from "@krizaka/ui/beta/step-transition";
import { Button } from "@krizaka/ui/button";
import { Field, Input } from "@krizaka/ui/field";
import * as React from "react";

const TextField = ({ id, label, ...input }: Readonly<{ id: string; label: string } & React.ComponentProps<typeof Input>>) => (
  <Field.Root>
    <Field.Label htmlFor={id}>{label}</Field.Label>
    <Input id={id} {...input} />
  </Field.Root>
);
const Card = ({ title, children }: Readonly<{ title: string; children: React.ReactNode }>) => (
  <section className="flex flex-col gap-4 rounded-xl border border-border-default bg-surface-1 p-5">
    <h2 className="m-0 text-xl font-bold text-fg">{title}</h2>
    {children}
  </section>
);

// The details, then the code: the second card is shorter, and the height follows.
export default function StepTransitionBooking() {
  const [step, setStep] = React.useState(1);
  return (
    <StepTransition step={step} className="w-full max-w-md">
      {step === 1 ? (
        <Card key="details" title="Your details">
          <TextField id="booking-name" label="Full name" autoComplete="name" />
          <TextField id="booking-email" label="E-mail" type="email" autoComplete="email" />
          <Button variant="primary" onClick={() => setStep(2)}>Send the code</Button>
        </Card>
      ) : (
        <Card key="code" title="The code we sent you">
          <TextField id="booking-code" label="Six digits" inputMode="numeric" autoComplete="one-time-code" />
          <Button variant="ghost" onClick={() => setStep(1)}>Change my details</Button>
        </Card>
      )}
    </StepTransition>
  );
}
