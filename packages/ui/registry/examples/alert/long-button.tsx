import { Alert } from "@krizaka/ui/alert";
import { Button } from "@krizaka/ui/button";

// In a narrow alert (a phone, a side column) the action drops under the text, aligned with it.
export default function AlertLongButton() {
  return (
    <Alert tone="warning" title="Low balance" action={<Button size="sm">Review the payout schedule</Button>}>
      Two tips left before a top-up.
    </Alert>
  );
}
