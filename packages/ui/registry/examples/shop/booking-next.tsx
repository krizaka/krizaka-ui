import { ShopFrame } from "@krizaka/ui/shop";
import { BookingSection } from "@krizaka/ui/shop/booking";

// Booking · next: the closing call says when first, then the one rule that reassures, then books.
export default function ShopBookingNext() {
  return (
    <ShopFrame>
      <BookingSection variant="next" label="Book" title="Next free time: Monday 9:30" body="Free cancellation up to 24 h before." href="#services" actionLabel="Book" />
    </ShopFrame>
  );
}
