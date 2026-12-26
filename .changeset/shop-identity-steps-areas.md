---
"@krizaka/ui": minor
---

A shop page that needs no photo. `HeroSection` gains the variant `identity`: a band (the cover, or the shop's initials), the mark, the name, the open state and the score as text, then up to three answers (where, how much, when); no text is drawn over a photo. `PoliciesSection` gains the variant `steps`: what happens after booking, in up to three numbered steps, beside the rules. `MapGate` takes `areas` (each filled and named, the view fitted to them), `language` and `caption`; its map is 320 × 240 px at most, and with no area and no place it renders nothing; the `places` of its preview are on the live map too. `VisitSection` takes `areasCheck`, a place for the product's own check under the names. `HeroSection` and `VideoSection` load the television (`ShopTv`, `@krizaka/ui/shop/tv`) only when they draw it: a page without it no longer downloads it.
