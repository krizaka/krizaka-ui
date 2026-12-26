import { ShopFrame } from "@krizaka/ui/shop";
import { demoWalker as shop } from "@krizaka/ui/shop/demo";
import { PoliciesSection } from "@krizaka/ui/shop/policies";

// What happens after booking, in three steps, beside the rules; one under the other on a phone.
export default function ShopPoliciesSteps() {
  return (
    <ShopFrame>
      <PoliciesSection variant="steps" title="Comment ça se passe" steps={shop.steps} items={shop.rules} />
    </ShopFrame>
  );
}
