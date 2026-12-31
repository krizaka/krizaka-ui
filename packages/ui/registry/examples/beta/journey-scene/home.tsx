import { JourneyScene } from "@krizaka/ui/beta/journey-scene";
import { Zigzag } from "@krizaka/ui/beta/word-marks";
import { Button } from "@krizaka/ui/button";
import { LandingPage } from "@krizaka/ui/landing-page";
import { Section } from "@krizaka/ui/page";

const says = (label: string, headline: string, who: string, words: string) => ({ label, headline, who, says: `> ${words}` });
const steps = {
  ticket: says("The order", "An order.", "The shop", "two lamps, for Friday."),
  write: says("The packing", "Someone packs it.", "The workshop", "wrapped. writing the label."),
  refuse: says("The refusal", "Not yet.", "The scale", "one lamp is missing."),
  fix: says("The fix", "Complete.", "The workshop", "both are in now."),
  review: says("The last look", "Another one looks.", "The dispatcher", "I did not pack this one."),
  arrive: says("The arrival", "Delivered.", "The dispatcher", "signed at the door."),
};

// TEMPLATE — a home whose first screen shows the product's one gesture, played as a journey.
export default function JourneySceneHome() {
  return (
    <LandingPage
      backdrop="quiet"
      title={<>Parcels that arrive <Zigzag>complete</Zigzag>.</>}
      lead="Every parcel is weighed, then looked at by someone who did not pack it."
      actions={<Button variant="primary" size="lg">Write to us</Button>}
      showcase={
        <Section spacing="sm">
          <JourneyScene
            label="A parcel, from the order to the door"
            steps={steps}
            change={{ title: "Two lamps, for Friday", before: "1 lamp", after: "2 lamps", missing: "1.2 kg, expected 2.4", proven: "2.4 kg, as ordered" }}
            pointers={{ writer: "The workshop", reviewer: "The dispatcher" }}
            boards={{ start: "The shop", checks: "The scale", review: "The last look", arrival: "The door" }}
          />
        </Section>
      }
      featuresHeading={{ title: "What the scale sees" }}
      features={[{ id: "weigh", title: "Weighed", text: "A missing piece shows on the scale." }]}
    />
  );
}
