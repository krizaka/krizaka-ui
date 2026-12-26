import { buttonVariants } from "@krizaka/ui/button";
import { ShopFrame } from "@krizaka/ui/shop";
import { BookingCard, BookingSection } from "@krizaka/ui/shop/booking";
import { demoPets as shop } from "@krizaka/ui/shop/demo";
import { HeroSection } from "@krizaka/ui/shop/hero";
import { ServicesSection } from "@krizaka/ui/shop/services";

const card = (
  <BookingCard label={`Book at ${shop.name}`} nextTimeLabel="Next free time" nextTime="Monday 9:30" price="From $18" href="#services" actionLabel="Book" phone={{ label: `Call ${shop.phone}`, href: "tel:5145550142" }} hours={shop.hours} hoursLabel="Hours" today="5" status={shop.status} note="Free cancellation up to 24 h before." />
);

// From 64 rem the booking card stays in view beside the page; on a phone the bar does, once the hero's own action has left the screen.
export default function ShopBookingCard() {
  return (
    <ShopFrame density="airy" aside={card}>
      <HeroSection variant="identity" title={shop.name} eyebrow={shop.eyebrow} lead={shop.promise} status={shop.status} actions={<a id="hero-book" href="#services" className={buttonVariants({ variant: "primary", size: "lg" })}>Book</a>} />
      <ServicesSection id="services" title="Services" groupBy="none" listLabel="Services" services={shop.services} chooseLabel="Choose" popularLabel="Popular" />
      <BookingSection variant="sticky" label="Book" href="#services" actionLabel="Book" hideWhileVisible="#hero-book" />
    </ShopFrame>
  );
}
