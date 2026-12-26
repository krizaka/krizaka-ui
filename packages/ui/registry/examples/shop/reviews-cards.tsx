import { ShopFrame } from "@krizaka/ui/shop";
import { demoReviews } from "@krizaka/ui/shop/demo";
import { ReviewsSection } from "@krizaka/ui/shop/reviews";

// Reviews · cards: the score in one large line, then what two clients wrote.
export default function ShopReviewsCards() {
  return (
    <ShopFrame>
      <ReviewsSection variant="cards" title="Reviews" {...demoReviews} />
    </ShopFrame>
  );
}
