import { Card } from "@krizaka/ui/card";
import { Stuck } from "@krizaka/ui/stuck";

// A card held by one strip of tape.
export default function StuckCard() {
  return (
    <Stuck className="max-w-sm" hold="tape" seed="verikora">
      <Card.Root className="p-5">
        <p className="m-0">Leases, contracts and invoices, read and checked.</p>
      </Card.Root>
    </Stuck>
  );
}
