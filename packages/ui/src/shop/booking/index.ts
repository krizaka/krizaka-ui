/** @krizaka/ui/shop/booking — the way to book on a shop page. `BookingSection`: the next free times (`strip`), the closing call (`panel`, `next`: the next free time first, or `closing`: the shop's photo or mark, the next free time, Book) or the phone bar (`sticky`). `BookingCard`: beside the page from 64 rem (`ShopFrame aside`). `HoursSection`: the week on a phone. Server-safe. */
export { type BookingSecondary, BookingSection, type BookingSectionProps, type BookingTime, type BookingVariant } from "./booking";
export { BookingCard, type BookingCardProps } from "./booking-card";
export { HoursSection, type HoursSectionProps } from "./week-hours";
