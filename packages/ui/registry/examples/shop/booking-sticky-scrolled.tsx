import { ShopFrame } from "@krizaka/ui/shop";
import { BookingSection } from "@krizaka/ui/shop/booking";

// The phone bar after the page scrolled: still at the bottom edge of the screen, whatever the sections above it.
export default function ShopBookingStickyScrolled() {
  return (
    <ShopFrame>
      <div className="h-[1600px] p-4 text-sm text-fg-secondary">A tall page: scroll down.</div>
      <BookingSection variant="sticky" label="Book" href="#book" actionLabel="Book" />
    </ShopFrame>
  );
}
