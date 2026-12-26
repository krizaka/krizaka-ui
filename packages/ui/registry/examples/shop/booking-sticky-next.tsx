import { ShopFrame } from "@krizaka/ui/shop";
import { BookingSection } from "@krizaka/ui/shop/booking";

// The phone bar says the next free time at the left of its action: one row, down to 360 px.
export default function ShopBookingStickyNext() {
  return (
    <ShopFrame className="min-h-60">
      <p className="m-4 text-sm text-fg-secondary">On a phone the bar says when, then books.</p>
      <BookingSection variant="sticky" label="Book" href="#book" actionLabel="Book" nextTime={{ id: "t1", label: "Wednesday 9:30 am", href: "#t1" }} nextTimeLabel="Next free time" />
    </ShopFrame>
  );
}
