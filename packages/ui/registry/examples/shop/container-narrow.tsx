import { ShopFrame } from "@krizaka/ui/shop";
import { demoSalon } from "@krizaka/ui/shop/demo";
import { TeamSection } from "@krizaka/ui/shop/team";

// A section follows the width of its container, not of the window: a 390 px column in a wide window draws one column.
export default function ShopContainerNarrow() {
  return (
    <div className="w-[390px] max-w-full border-x border-border-subtle">
      <ShopFrame>
        <TeamSection variant="cards" title="Your team" members={demoSalon.team.map((t, i) => ({ id: t.id, name: t.name, role: ["Colourist", "Barber", "Stylist", "Reception"][i] }))} />
      </ShopFrame>
    </div>
  );
}
