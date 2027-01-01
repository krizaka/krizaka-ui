import { CastCard } from "@krizaka/ui/beta/cast-card";
import { Mascot } from "@krizaka/ui/mascots";

// One of the cast, with the mark that says it is not a person. On a site the picture is an <img> with its alt.
export default function CastCardCast() {
  return (
    <CastCard
      className="max-w-xs"
      picture={<Mascot bird="owl" mood="thinking" tone="own" size={180} />}
      mark="AI"
      markLabel="Artificial intelligence"
      name="The reviewer"
      place="on the gantry"
      does="It reads what another one wrote."
      quote="The ticket also said the phone."
    />
  );
}
