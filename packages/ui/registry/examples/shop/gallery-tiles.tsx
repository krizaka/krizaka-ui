import { ShopFrame } from "@krizaka/ui/shop";
import { demoPets as shop } from "@krizaka/ui/shop/demo";
import { GallerySection } from "@krizaka/ui/shop/gallery";

// Gallery · tiles: the grid follows the count — three in a row, or the first one large on a phone. One photo is enough.
export default function ShopGalleryTiles() {
  return (
    <ShopFrame>
      <GallerySection variant="tiles" title="Photos" label={`Photos of ${shop.name}`} photos={shop.photos.slice(0, 3)} />
    </ShopFrame>
  );
}
