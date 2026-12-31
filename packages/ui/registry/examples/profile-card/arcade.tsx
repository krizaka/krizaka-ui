import { ProductLogo } from "@krizaka/ui";
import { ProfileCard } from "@krizaka/ui/profile-card";

// The arcade flavour: the brand's light, a ring and a breathing aura, a skewed gauge — for a told page, not a dashboard.
export default function ProfileCardArcade() {
  return (
    <ProfileCard
      variant="arcade"
      brand="sovkora"
      nameAs="p"
      visual={<ProductLogo id="sovkora" size={120} animated={false} />}
      icon={<ProductLogo id="sovkora" size={16} animated={false} />}
      name="Mirror clan"
      statLabel="Data kept at home"
      caption="ōrāre + zaka"
    />
  );
}
