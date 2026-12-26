import { Button } from "@krizaka/ui/button";
import { StickyAction } from "@krizaka/ui/sticky-action";

// The bar of a phone with what its action is about at the left: the next free time, then « Book ».
export default function StickyActionPhoneSummary() {
  return (
    <main className="min-h-60 text-fg">
      <p className="m-0 p-4 text-sm text-fg-secondary">The page scrolls; the bar stays at the bottom edge.</p>
      <StickyAction summary="Next free time: Monday 9:30 am">
        <Button variant="primary" size="lg">Book</Button>
      </StickyAction>
    </main>
  );
}
