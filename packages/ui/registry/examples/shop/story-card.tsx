import { buttonVariants } from "@krizaka/ui/button";
import { ShopFrame } from "@krizaka/ui/shop";
import { StorySection } from "@krizaka/ui/shop/story";

const call = <a href="tel:5145550142" className={buttonVariants({ variant: "secondary" })}>Call</a>;

// Story · card: who comes to your door, what they do, their own words, and a way to call.
export default function ShopStoryCard() {
  return (
    <ShopFrame>
      <StorySection variant="card" title="Who comes to your door" owner={{ name: "Maude", role: "Walker and owner" }} body="I walk the dogs of Saint-Henri. After each walk you get a photo and a note." actions={call} />
    </ShopFrame>
  );
}
