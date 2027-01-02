# @krizaka/tailwind

## 5.20.0

### Patch Changes

- Updated dependencies [[`4895bd9`](https://github.com/krizaka/krizaka-ui/commit/4895bd9dc06375f4da2636fd4e4059754dfab853), [`3de8d9d`](https://github.com/krizaka/krizaka-ui/commit/3de8d9da551f621552a013cf863fa54f9be74799), [`28a8f1c`](https://github.com/krizaka/krizaka-ui/commit/28a8f1c590f24ef6be53cb9e29b804b95feedc00)]:
  - @krizaka/ui@5.20.0
  - @krizaka/tokens@5.20.0

## 5.19.0

### Patch Changes

- Updated dependencies [[`fa56d0a`](https://github.com/krizaka/krizaka-ui/commit/fa56d0a43b3d134f2c937ea461f537ab184d7837), [`7ee4354`](https://github.com/krizaka/krizaka-ui/commit/7ee4354c8917ede4a11be5a275b0d0e5239c25e5), [`c0f0527`](https://github.com/krizaka/krizaka-ui/commit/c0f0527a4cc2dc09548843f1eb463add6586f7eb)]:
  - @krizaka/ui@5.19.0
  - @krizaka/tokens@5.19.0

## 5.18.0

### Patch Changes

- Updated dependencies [[`424fac2`](https://github.com/krizaka/krizaka-ui/commit/424fac2901be2546c1ba3b37e75ef197ba3d489d), [`85aca6a`](https://github.com/krizaka/krizaka-ui/commit/85aca6a20dfa4a9c5abb2835763a45f678517258), [`b02056a`](https://github.com/krizaka/krizaka-ui/commit/b02056aaaf8a59a3a860299110852a7c50652e0f)]:
  - @krizaka/ui@5.18.0
  - @krizaka/tokens@5.18.0

## 5.17.0

### Patch Changes

- Updated dependencies [[`2a5cf3f`](https://github.com/krizaka/krizaka-ui/commit/2a5cf3f7b57db27787c78ed13eb57c93be3f6c85), [`81ffbdc`](https://github.com/krizaka/krizaka-ui/commit/81ffbdce7e3157828401f2aba300330915b1cc9d), [`f8eb086`](https://github.com/krizaka/krizaka-ui/commit/f8eb08688324a576f8a3c81041a883dc68957c50)]:
  - @krizaka/ui@5.17.0
  - @krizaka/tokens@5.17.0

## 5.16.0

### Minor Changes

- [#1234](https://github.com/krizaka/krizaka-ui/pull/1234) [`5487f5f`](https://github.com/krizaka/krizaka-ui/commit/5487f5f44dec662af54936cf80137a55b0a6be80) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - One quiet scroll bar for every site and product, given by `@krizaka/tailwind`: thin, on a transparent track, its thumb in the new token `--kz-scrollbar` (at least 3:1 on the surfaces 0 to 2 in both registers and both themes, and stronger under the pointer). In forced colours the system draws its own bar. An app deletes its own `scrollbar-*` and `::-webkit-scrollbar` rules; a region that hides its bar on purpose says `scrollbar-width: none`, because `::-webkit-scrollbar { display: none }` alone no longer hides it in Chromium. A `CodeBlock` wider than its frame no longer stands on a grey strip: the bar takes the room under the last line. `@krizaka/sovkora-design-system` drops its own copy of the rule. React Native draws its own scroll indicator: `@krizaka/tokens/native` does not carry the token.

### Patch Changes

- Updated dependencies [[`3e2ec54`](https://github.com/krizaka/krizaka-ui/commit/3e2ec5496f5302d00bb4a4e83006c98595032eb1), [`b58e143`](https://github.com/krizaka/krizaka-ui/commit/b58e143fc6c6e48cb1a98898a282a17ac5c0323d), [`4f28467`](https://github.com/krizaka/krizaka-ui/commit/4f284676bd9dfbd6b8e37469c306ab6aa640d728), [`5487f5f`](https://github.com/krizaka/krizaka-ui/commit/5487f5f44dec662af54936cf80137a55b0a6be80), [`336fff2`](https://github.com/krizaka/krizaka-ui/commit/336fff26003879ca573bb3dacce7353c9eba8a05)]:
  - @krizaka/ui@5.16.0
  - @krizaka/tokens@5.16.0

## 5.15.0

### Patch Changes

- Updated dependencies [`a1a51af`, `4ed0c3b`, [`6f9d8c6`](https://github.com/krizaka/krizaka-ui/commit/6f9d8c654a2221d6b07d82e7d1df605e6ca73ca1), `9d9fe68`, [`8440009`](https://github.com/krizaka/krizaka-ui/commit/844000984fe32afba0cc5b19e5ba44376f43778e)]:
  - @krizaka/ui@5.15.0
  - @krizaka/tokens@5.15.0

## 5.14.0

### Patch Changes

- Updated dependencies [[`9f02bb8`](https://github.com/krizaka/krizaka-ui/commit/9f02bb8041b15e30bf1d9f8f332cff8e8dab212a), [`4de51bb`](https://github.com/krizaka/krizaka-ui/commit/4de51bb2ccde7add98d436e32cad79a080614fa8)]:
  - @krizaka/ui@5.14.0
  - @krizaka/tokens@5.14.0

## 5.13.0

### Patch Changes

- Updated dependencies [[`0fcaa64`](https://github.com/krizaka/krizaka-ui/commit/0fcaa64f9705d3339bf7e1b0ea3837d34340d71e)]:
  - @krizaka/ui@5.13.0
  - @krizaka/tokens@5.13.0

## 5.12.0

### Patch Changes

- Updated dependencies [[`87d73d6`](https://github.com/krizaka/krizaka-ui/commit/87d73d684a6b7bb214c4641355ef6273d9115197), [`84262a9`](https://github.com/krizaka/krizaka-ui/commit/84262a9aefbfa43106b352bb9ea85e996ec42ea4), [`ce1c0ae`](https://github.com/krizaka/krizaka-ui/commit/ce1c0aeb72b26d1b480827efb85c6aa7e9eaa83d), [`ffbf0bb`](https://github.com/krizaka/krizaka-ui/commit/ffbf0bbf6f8ba65816aa391133a0d5f1c945e04d)]:
  - @krizaka/ui@5.12.0
  - @krizaka/tokens@5.12.0

## 5.11.1

### Patch Changes

- Updated dependencies [[`ae09357`](https://github.com/krizaka/krizaka-ui/commit/ae09357f90cd40c030aaa80b596ff16b5cef1253)]:
  - @krizaka/ui@5.11.1
  - @krizaka/tokens@5.11.1

## 5.11.0

### Patch Changes

- Updated dependencies [[`1c79936`](https://github.com/krizaka/krizaka-ui/commit/1c79936d705136d619386a513902faf7eff77321), [`0f0c07a`](https://github.com/krizaka/krizaka-ui/commit/0f0c07a5bcbac9ac1387fffd1efee6bf1ffda1b8), [`bbf47b7`](https://github.com/krizaka/krizaka-ui/commit/bbf47b7da4f3f96ac487c3a4e22ce241f33a0e3a)]:
  - @krizaka/ui@5.11.0
  - @krizaka/tokens@5.11.0

## 5.10.0

### Patch Changes

- Updated dependencies [[`6f6efc5`](https://github.com/krizaka/krizaka-ui/commit/6f6efc5bc325a4c48cbdb2dbfe845374eec4814f)]:
  - @krizaka/ui@5.10.0
  - @krizaka/tokens@5.10.0

## 5.9.2

### Patch Changes

- Updated dependencies [[`223f744`](https://github.com/krizaka/krizaka-ui/commit/223f7449b30ee363a32b037cc34a5803c6268970)]:
  - @krizaka/ui@5.9.2
  - @krizaka/tokens@5.9.2

## 5.9.1

### Patch Changes

- Updated dependencies [[`68c91a2`](https://github.com/krizaka/krizaka-ui/commit/68c91a266426bf25562d45fd163f0c81a2049169)]:
  - @krizaka/ui@5.9.1
  - @krizaka/tokens@5.9.1

## 5.9.0

### Patch Changes

- Updated dependencies [[`ca00287`](https://github.com/krizaka/krizaka-ui/commit/ca00287757d1ced9cb394bee472195a71a21bc1d)]:
  - @krizaka/ui@5.9.0
  - @krizaka/tokens@5.9.0

## 5.8.0

### Patch Changes

- Updated dependencies [[`e534a98`](https://github.com/krizaka/krizaka-ui/commit/e534a98c223c3fd803f16a7566c92543bf969ccb)]:
  - @krizaka/ui@5.8.0
  - @krizaka/tokens@5.8.0

## 5.7.0

### Patch Changes

- Updated dependencies [[`77287fd`](https://github.com/krizaka/krizaka-ui/commit/77287fdd0b4ea518aed955a0bcf16af86f796eeb)]:
  - @krizaka/ui@5.7.0
  - @krizaka/tokens@5.7.0

## 5.6.0

### Patch Changes

- Updated dependencies [[`ffac7c6`](https://github.com/krizaka/krizaka-ui/commit/ffac7c6f51c63554cd499f0782fbd8eb5d0bf5b1)]:
  - @krizaka/ui@5.6.0
  - @krizaka/tokens@5.6.0

## 5.5.0

### Patch Changes

- Updated dependencies [[`7dc5e5d`](https://github.com/krizaka/krizaka-ui/commit/7dc5e5d4cf9c9c05d5bdddcc6d9913e5973713d4)]:
  - @krizaka/ui@5.5.0
  - @krizaka/tokens@5.5.0

## 5.4.1

### Patch Changes

- Updated dependencies [[`c900187`](https://github.com/krizaka/krizaka-ui/commit/c900187d81d940fb730ad4b932a9350facdc3b8f)]:
  - @krizaka/ui@5.4.1
  - @krizaka/tokens@5.4.1

## 5.4.0

### Patch Changes

- Updated dependencies [[`3f14c70`](https://github.com/krizaka/krizaka-ui/commit/3f14c706f4dd04a198733ea4878038b31bdefd0d)]:
  - @krizaka/ui@5.4.0
  - @krizaka/tokens@5.4.0

## 5.3.7

### Patch Changes

- Updated dependencies [[`5350b6e`](https://github.com/krizaka/krizaka-ui/commit/5350b6e06ad6b82ef66608c2bee96e17ab0cbe07)]:
  - @krizaka/ui@5.3.7
  - @krizaka/tokens@5.3.7

## 5.3.6

### Patch Changes

- Updated dependencies [[`1cd795b`](https://github.com/krizaka/krizaka-ui/commit/1cd795b8eca148a647cf32995a4b0fdb5d6363d1)]:
  - @krizaka/ui@5.3.6
  - @krizaka/tokens@5.3.6

## 5.3.5

### Patch Changes

- Updated dependencies [[`0cbe84f`](https://github.com/krizaka/krizaka-ui/commit/0cbe84f6afc449d2ff5436660e8c74969dad1405)]:
  - @krizaka/ui@5.3.5
  - @krizaka/tokens@5.3.5

## 5.3.4

### Patch Changes

- Updated dependencies [[`f75f5aa`](https://github.com/krizaka/krizaka-ui/commit/f75f5aa229003843d04b605298b017605f3ad975)]:
  - @krizaka/ui@5.3.4
  - @krizaka/tokens@5.3.4

## 5.3.3

### Patch Changes

- Updated dependencies [[`070aeea`](https://github.com/krizaka/krizaka-ui/commit/070aeea2e3de9b1ea7931ebe4c2fc2cf155aaa4e)]:
  - @krizaka/ui@5.3.3
  - @krizaka/tokens@5.3.3

## 5.3.2

### Patch Changes

- Updated dependencies [[`4ee17f5`](https://github.com/krizaka/krizaka-ui/commit/4ee17f5a5223e70a325357b91fec260d75c7cd2d)]:
  - @krizaka/ui@5.3.2
  - @krizaka/tokens@5.3.2

## 5.3.1

### Patch Changes

- Updated dependencies [[`b170005`](https://github.com/krizaka/krizaka-ui/commit/b1700056b2eb53d83d10987661cf1992fb16273b)]:
  - @krizaka/ui@5.3.1
  - @krizaka/tokens@5.3.1

## 5.3.0

### Patch Changes

- Updated dependencies [[`71576e5`](https://github.com/krizaka/krizaka-ui/commit/71576e5ffaa15342c10c76d2af87a961fe6c21a3)]:
  - @krizaka/ui@5.3.0
  - @krizaka/tokens@5.3.0

## 5.2.0

### Patch Changes

- Updated dependencies [[`4d28e2d`](https://github.com/krizaka/krizaka-ui/commit/4d28e2de067fdd4bb5d9c3b723b9bc582256ee89)]:
  - @krizaka/ui@5.2.0
  - @krizaka/tokens@5.2.0

## 5.1.2

### Patch Changes

- Updated dependencies [[`aaad83f`](https://github.com/krizaka/krizaka-ui/commit/aaad83f893207adecb87a84416e6e2dc458682bc)]:
  - @krizaka/ui@5.1.2
  - @krizaka/tokens@5.1.2

## 5.1.1

### Patch Changes

- Updated dependencies [[`7f64d6b`](https://github.com/krizaka/krizaka-ui/commit/7f64d6b8b6115c21c9d1cc1f1b9f49641efa7690)]:
  - @krizaka/ui@5.1.1
  - @krizaka/tokens@5.1.1

## 5.1.0

### Patch Changes

- Updated dependencies [[`d6140f2`](https://github.com/krizaka/krizaka-ui/commit/d6140f20eee584164ad40bed9f507e4561ed1fec)]:
  - @krizaka/ui@5.1.0
  - @krizaka/tokens@5.1.0

## 5.0.0

### Patch Changes

- Updated dependencies [[`823c2a5`](https://github.com/krizaka/krizaka-ui/commit/823c2a5b3c957fa105963d879dffac5c68878175), [`ced1eb8`](https://github.com/krizaka/krizaka-ui/commit/ced1eb87ddf4acf899820900670f470ed2ee9b1f), [`7d98989`](https://github.com/krizaka/krizaka-ui/commit/7d98989a05efeb8bde6c5ec733cc74518bc0731e)]:
  - @krizaka/ui@5.0.0
  - @krizaka/tokens@5.0.0

## 4.17.1

### Patch Changes

- Updated dependencies [[`5bf3d4b`](https://github.com/krizaka/krizaka-ui/commit/5bf3d4b6e5ac15989707b228908fa005410ae1d2), [`2eea804`](https://github.com/krizaka/krizaka-ui/commit/2eea804a4703a49d03d19e0920d3469be41523d0), [`1226c70`](https://github.com/krizaka/krizaka-ui/commit/1226c708be3ef27c7755b8fcc5c3003e18eb8448)]:
  - @krizaka/ui@4.17.1
  - @krizaka/tokens@4.17.1

## 4.17.0

### Patch Changes

- Updated dependencies [[`e6e2e14`](https://github.com/krizaka/krizaka-ui/commit/e6e2e1434496e2727cfe49cb5dca0110cdf2494a)]:
  - @krizaka/ui@4.17.0
  - @krizaka/tokens@4.17.0

## 4.16.0

### Patch Changes

- Updated dependencies [[`38b1ba4`](https://github.com/krizaka/krizaka-ui/commit/38b1ba485c071c8463e6a29dbd856d18f336d146), [`18d9935`](https://github.com/krizaka/krizaka-ui/commit/18d993533ae89b1e978660a59cab7b7a69c02421)]:
  - @krizaka/ui@4.16.0
  - @krizaka/tokens@4.16.0

## 4.15.1

### Patch Changes

- Updated dependencies [[`b8ea9ff`](https://github.com/krizaka/krizaka-ui/commit/b8ea9ff49af5408d6e31b9b6038a06bb13a2f56a)]:
  - @krizaka/ui@4.15.1
  - @krizaka/tokens@4.15.1

## 4.15.0

### Patch Changes

- Updated dependencies [[`d9ba05f`](https://github.com/krizaka/krizaka-ui/commit/d9ba05ffa2df264b0f9b5b434f80e24f6dba94cc)]:
  - @krizaka/ui@4.15.0
  - @krizaka/tokens@4.15.0

## 4.14.0

### Patch Changes

- Updated dependencies [[`e682e5d`](https://github.com/krizaka/krizaka-ui/commit/e682e5d9f3a0ed111890537f68d6dd295450622b), [`8fd9894`](https://github.com/krizaka/krizaka-ui/commit/8fd989450807f9f07e682789e928abfaa2ec249d)]:
  - @krizaka/ui@4.14.0
  - @krizaka/tokens@4.14.0

## 4.13.0

### Patch Changes

- Updated dependencies [[`e8a29d2`](https://github.com/krizaka/krizaka-ui/commit/e8a29d28aab4aa1393a75137bdcd311724bb1904), [`3740d06`](https://github.com/krizaka/krizaka-ui/commit/3740d0664fb82cdb88db9235fdce60c90e95bc21)]:
  - @krizaka/ui@4.13.0
  - @krizaka/tokens@4.13.0

## 4.12.0

### Patch Changes

- Updated dependencies [[`b7c0980`](https://github.com/krizaka/krizaka-ui/commit/b7c09802e1bc9bc7645cfacca02129c22c6ff867)]:
  - @krizaka/ui@4.12.0
  - @krizaka/tokens@4.12.0

## 4.11.0

### Patch Changes

- Updated dependencies [[`065fe4b`](https://github.com/krizaka/krizaka-ui/commit/065fe4bf88f3f9ea1ddb06c7fc9eed72cb630e13)]:
  - @krizaka/ui@4.11.0
  - @krizaka/tokens@4.11.0

## 4.10.1

### Patch Changes

- Updated dependencies [[`c71d459`](https://github.com/krizaka/krizaka-ui/commit/c71d45910e02890e8f19be71d427d1df86919014)]:
  - @krizaka/ui@4.10.1
  - @krizaka/tokens@4.10.1

## 4.10.0

### Patch Changes

- Updated dependencies [[`df598d0`](https://github.com/krizaka/krizaka-ui/commit/df598d0cce3a55d25e7ff672b953cbf18e61a5a7)]:
  - @krizaka/tokens@4.10.0
  - @krizaka/ui@4.10.0

## 4.9.0

### Patch Changes

- Updated dependencies [[`8e379ab`](https://github.com/krizaka/krizaka-ui/commit/8e379abeadd607cf44e8a14ce1e9c813335999b0)]:
  - @krizaka/ui@4.9.0
  - @krizaka/tokens@4.9.0

## 4.8.0

### Patch Changes

- Updated dependencies [[`249520a`](https://github.com/krizaka/krizaka-ui/commit/249520aa3c8a4303123940cbce0d91c7f7d5ed0f)]:
  - @krizaka/ui@4.8.0
  - @krizaka/tokens@4.8.0

## 4.7.1

### Patch Changes

- Updated dependencies [[`aab3ac6`](https://github.com/krizaka/krizaka-ui/commit/aab3ac6af65fb3613f2bf551ff5292246b1c1c58)]:
  - @krizaka/ui@4.7.1
  - @krizaka/tokens@4.7.1

## 4.7.0

### Patch Changes

- Updated dependencies [[`0855b7c`](https://github.com/krizaka/krizaka-ui/commit/0855b7ca8b08437e2b5213b484ebef3468fbe66f)]:
  - @krizaka/ui@4.7.0
  - @krizaka/tokens@4.7.0

## 4.6.0

### Patch Changes

- Updated dependencies [[`d80f1c8`](https://github.com/krizaka/krizaka-ui/commit/d80f1c872a9e83bda3853ac16012243c68e14821), [`e62e8ff`](https://github.com/krizaka/krizaka-ui/commit/e62e8ff2703829f605e2115606515e4d30a06f77), [`8066dd2`](https://github.com/krizaka/krizaka-ui/commit/8066dd28607d64c7abe6af61dddcd779f98fc6a5), [`435f087`](https://github.com/krizaka/krizaka-ui/commit/435f0870c1b3da221a56f2ec946f3ad3a2156d54), [`00f47fe`](https://github.com/krizaka/krizaka-ui/commit/00f47feeb662420795e96c1092463c22ac4171ea)]:
  - @krizaka/ui@4.6.0
  - @krizaka/tokens@4.6.0

## 4.5.0

### Patch Changes

- Updated dependencies [[`913f8c0`](https://github.com/krizaka/krizaka-ui/commit/913f8c0e35a9d5066cfb7939f78497b273579cea)]:
  - @krizaka/ui@4.5.0
  - @krizaka/tokens@4.5.0

## 4.4.1

### Patch Changes

- Updated dependencies [[`a858800`](https://github.com/krizaka/krizaka-ui/commit/a858800680ff17838045ac335a4d1eeb29900678)]:
  - @krizaka/ui@4.4.1
  - @krizaka/tokens@4.4.1

## 4.4.0

### Patch Changes

- Updated dependencies [[`19a945b`](https://github.com/krizaka/krizaka-ui/commit/19a945b3c39866d73552b6692f0bc6f4f508797b)]:
  - @krizaka/ui@4.4.0
  - @krizaka/tokens@4.4.0

## 4.3.0

### Patch Changes

- Updated dependencies [[`2cc19cc`](https://github.com/krizaka/krizaka-ui/commit/2cc19cc3a5e4d549fe5712bccb62d420039623e9)]:
  - @krizaka/ui@4.3.0
  - @krizaka/tokens@4.3.0

## 4.2.1

### Patch Changes

- Updated dependencies [[`3a110d9`](https://github.com/krizaka/krizaka-ui/commit/3a110d9f2a462867dcba286d0e3767349e8c9c39)]:
  - @krizaka/ui@4.2.1
  - @krizaka/tokens@4.2.1

## 4.2.0

### Patch Changes

- Updated dependencies [[`8809da2`](https://github.com/krizaka/krizaka-ui/commit/8809da2d6cf78ea025e23f15372de64c327b3ef9)]:
  - @krizaka/ui@4.2.0
  - @krizaka/tokens@4.2.0

## 4.1.0

### Patch Changes

- Updated dependencies [[`9b63927`](https://github.com/krizaka/krizaka-ui/commit/9b63927f5f7ac45e0b1dce2b43b1ef7fece63e71), [`e2131ce`](https://github.com/krizaka/krizaka-ui/commit/e2131ce4ad5eb31dc33df541955a1e12ec0dbaf9)]:
  - @krizaka/ui@4.1.0
  - @krizaka/tokens@4.1.0

## 4.0.0

### Major Changes

- [#966](https://github.com/krizaka/krizaka-ui/pull/966) [`d536d8e`](https://github.com/krizaka/krizaka-ui/commit/d536d8e39f60dbf389ff09c582a7d54ab4db8031) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - The commercial names replace the code names everywhere (2026-11-06, krizaka-internal#2664): no code name is published any more.
  
  - `@krizaka/tokens`: the brand themes are `sovkora`, `verikora` and `folioviv` — `@krizaka/tokens/brands/sovkora.css` (was `orazaka.css`), `verikora.css` (`yomizaka.css`), `folioviv.css` (`akinaza.css`); the scope classes are `.brand-sovkora`, `.brand-verikora`, `.brand-folioviv`; the keys of `brands`, `marks` and the native themes follow.
  - `@krizaka/ui`: `SovkoraLogo`, `VerikoraLogo`, `FoliovivLogo` (and the native `SovkoraMark`, `VerikoraMark`, `FoliovivMark`) are the marks — `OrazakaLogo`, `YomizakaLogo`, `AkinazaLogo` and their native twins are gone; `ProductLogo`, `ProductLockup`, `BrandId`, `MarkId`, `SiteId` and the family sites take `sovkora | verikora | folioviv | kridoc`. `CodeNameLine` and the `codeName` prop of `ProductLockup` are removed: a screen never shows a code name. `ActivityFeed` takes `now` from the host (required): the feed never reads the clock, its time moves a minute every minute from `now` while `ticking`.
  - `@krizaka/charts`: `BrandId` is `"krizaka" | "sovkora"` (the palette was `orazaka`). `CreditUsage` draws the run-out date only when the host passes `now` (it no longer reads the clock).
  - `@krizaka/email`: the themes are `sovkora`, `verikora`, `folioviv` (`getTheme("sovkora")`); the logos are read under `brand/<id>/` on the CDN.

### Patch Changes

- Updated dependencies [[`d536d8e`](https://github.com/krizaka/krizaka-ui/commit/d536d8e39f60dbf389ff09c582a7d54ab4db8031), [`feed5f2`](https://github.com/krizaka/krizaka-ui/commit/feed5f285eb3a3e25ce9e003d85d400c831502be)]:
  - @krizaka/tokens@4.0.0
  - @krizaka/ui@4.0.0

## 3.87.0

### Patch Changes

- Updated dependencies [[`560b787`](https://github.com/krizaka/krizaka-ui/commit/560b787b76bc7c0c81f2632b864daa9cb43f69f1)]:
  - @krizaka/ui@3.87.0
  - @krizaka/tokens@3.87.0

## 3.86.0

### Patch Changes

- Updated dependencies [[`52b7f86`](https://github.com/krizaka/krizaka-ui/commit/52b7f867c3c36c808c487909c8664eb8d532c4b4)]:
  - @krizaka/ui@3.86.0
  - @krizaka/tokens@3.86.0

## 3.85.0

### Patch Changes

- Updated dependencies [[`51c0c71`](https://github.com/krizaka/krizaka-ui/commit/51c0c71c04e7db56c8c10134cea68de82669236e)]:
  - @krizaka/ui@3.85.0
  - @krizaka/tokens@3.85.0

## 3.84.0

### Patch Changes

- Updated dependencies [[`2de331d`](https://github.com/krizaka/krizaka-ui/commit/2de331dad53476856cf872942db01354bf5e3086)]:
  - @krizaka/ui@3.84.0
  - @krizaka/tokens@3.84.0

## 3.83.0

### Patch Changes

- Updated dependencies [[`da828b7`](https://github.com/krizaka/krizaka-ui/commit/da828b7f0bde23113eed538e9e2f9edc427f5877), [`2c24650`](https://github.com/krizaka/krizaka-ui/commit/2c246506a26ffd88c44045b8f7eb43d642b4627f)]:
  - @krizaka/ui@3.83.0
  - @krizaka/tokens@3.83.0

## 3.82.0

### Patch Changes

- Updated dependencies [[`fa62080`](https://github.com/krizaka/krizaka-ui/commit/fa620806e0482d3abab8826d2d3908d2b785651b)]:
  - @krizaka/ui@3.82.0
  - @krizaka/tokens@3.82.0

## 3.81.0

### Patch Changes

- Updated dependencies [[`dabae55`](https://github.com/krizaka/krizaka-ui/commit/dabae556adab35cb2866351e9a6ba570a5667bd5)]:
  - @krizaka/ui@3.81.0
  - @krizaka/tokens@3.81.0

## 3.80.0

### Patch Changes

- Updated dependencies [[`171b95a`](https://github.com/krizaka/krizaka-ui/commit/171b95a5222707b6a96bfae2cab1aa2e246d0b6a)]:
  - @krizaka/ui@3.80.0
  - @krizaka/tokens@3.80.0

## 3.79.0

### Patch Changes

- Updated dependencies [[`771cdf6`](https://github.com/krizaka/krizaka-ui/commit/771cdf6802f67a11804fcb030d7406a6ceb93bf6), [`8be469b`](https://github.com/krizaka/krizaka-ui/commit/8be469b18bc48b43089a10bd0c13f99059451789)]:
  - @krizaka/ui@3.79.0
  - @krizaka/tokens@3.79.0

## 3.78.1

### Patch Changes

- Updated dependencies []:
  - @krizaka/ui@3.78.1
  - @krizaka/tokens@3.78.1

## 3.78.0

### Patch Changes

- Updated dependencies [[`9d5ff02`](https://github.com/krizaka/krizaka-ui/commit/9d5ff02b77b05a65aeae4b469d60ec7bd546cbd4)]:
  - @krizaka/ui@3.78.0
  - @krizaka/tokens@3.78.0

## 3.77.0

### Patch Changes

- Updated dependencies [[`8b4bfb5`](https://github.com/krizaka/krizaka-ui/commit/8b4bfb5d8b3583e33a8d662ba6266ca411ab586c), [`eab6346`](https://github.com/krizaka/krizaka-ui/commit/eab6346ffd74168ee49c2b46f37817a6dd235b0e), [`eab6346`](https://github.com/krizaka/krizaka-ui/commit/eab6346ffd74168ee49c2b46f37817a6dd235b0e)]:
  - @krizaka/ui@3.77.0
  - @krizaka/tokens@3.77.0

## 3.76.1

### Patch Changes

- Updated dependencies [[`f3ad5b9`](https://github.com/krizaka/krizaka-ui/commit/f3ad5b928c5e29d052af58c769ddd7bb312cc7c9), [`32b72ef`](https://github.com/krizaka/krizaka-ui/commit/32b72efd0a955ee46b2f430769b62bac452889f6)]:
  - @krizaka/ui@3.76.1
  - @krizaka/tokens@3.76.1

## 3.76.0

### Patch Changes

- Updated dependencies [[`1edc1dc`](https://github.com/krizaka/krizaka-ui/commit/1edc1dc9f1f70205c1844c13f5a88f30110df8ce)]:
  - @krizaka/ui@3.76.0
  - @krizaka/tokens@3.76.0

## 3.75.0

### Patch Changes

- Updated dependencies [[`e86188d`](https://github.com/krizaka/krizaka-ui/commit/e86188dd0fba939b9788a4fca631dbb7e51d623e), [`ce80639`](https://github.com/krizaka/krizaka-ui/commit/ce8063928150d44f1aff92ca28756470dd9492fe), [`94a954f`](https://github.com/krizaka/krizaka-ui/commit/94a954fcc21cac5a0fc5ad9954246e63b9ef4751), [`1075ac5`](https://github.com/krizaka/krizaka-ui/commit/1075ac5ad37e135a78fb53bf2760a0c455956ff5)]:
  - @krizaka/ui@3.75.0
  - @krizaka/tokens@3.75.0

## 3.74.0

### Patch Changes

- Updated dependencies [[`7072887`](https://github.com/krizaka/krizaka-ui/commit/7072887e009582863469a80428d77e39ee181777), [`4831379`](https://github.com/krizaka/krizaka-ui/commit/483137931106b7a5c8a78927ec24041f4b830588), [`d8ae175`](https://github.com/krizaka/krizaka-ui/commit/d8ae1755e2774b0e929f2dfeb34b224608e607b2), [`4831379`](https://github.com/krizaka/krizaka-ui/commit/483137931106b7a5c8a78927ec24041f4b830588)]:
  - @krizaka/tokens@3.74.0
  - @krizaka/ui@3.74.0

## 3.73.0

### Patch Changes

- Updated dependencies [[`94ccc8b`](https://github.com/krizaka/krizaka-ui/commit/94ccc8be8c16f90c89f4313eca0706f5374b842a), [`6c72200`](https://github.com/krizaka/krizaka-ui/commit/6c72200c568928c58417d924a4f0ae157617fb29)]:
  - @krizaka/ui@3.73.0
  - @krizaka/tokens@3.73.0

## 3.72.0

### Patch Changes

- Updated dependencies [[`229dca2`](https://github.com/krizaka/krizaka-ui/commit/229dca2da994d126775398ba26f18d1ff3ad8ddf), [`fd5e399`](https://github.com/krizaka/krizaka-ui/commit/fd5e399000b61f1148baa1288872d663e79171f8)]:
  - @krizaka/ui@3.72.0
  - @krizaka/tokens@3.72.0

## 3.71.0

### Patch Changes

- Updated dependencies [[`639e273`](https://github.com/krizaka/krizaka-ui/commit/639e2737406d453f067472aa424d062c6f05ff75), [`d6dd702`](https://github.com/krizaka/krizaka-ui/commit/d6dd702202b29ff6f438d256b41fa126b2077ce3), [`317df7c`](https://github.com/krizaka/krizaka-ui/commit/317df7cb90d1d77a4551f3fb9656732e56f0851c), [`35abae8`](https://github.com/krizaka/krizaka-ui/commit/35abae8b5652f9008756f3ae269b85b3654a0552), [`c1d2bd3`](https://github.com/krizaka/krizaka-ui/commit/c1d2bd35d88809a89002ec2ba8a40da0441a7f59)]:
  - @krizaka/ui@3.71.0
  - @krizaka/tokens@3.71.0

## 3.70.0

### Patch Changes

- Updated dependencies [[`6eee447`](https://github.com/krizaka/krizaka-ui/commit/6eee447038d3a282c88a972c9724666647bfc0d3), [`40a4f15`](https://github.com/krizaka/krizaka-ui/commit/40a4f15dc815f56fe231572f53f232203a9b0961)]:
  - @krizaka/ui@3.70.0
  - @krizaka/tokens@3.70.0

## 3.69.0

### Minor Changes

- [#808](https://github.com/krizaka/krizaka-ui/pull/808) [`31e2127`](https://github.com/krizaka/krizaka-ui/commit/31e2127aca507019c9a2e0b2954835ac1bc9cea5) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - feat(shop): `booking.closing` — the closing call of a shop page (krizaka/akinaza#478 slice 1). `BookingSection variant="closing"` draws the shop's photo (a fixed 4:3 box, lazy) or its mark, the next free time as a text link (a closed day shows the next opening's), a primary « Book » and a secondary « Call » / « Directions ». Server-rendered, no client code. Without a photo, a free time or a secondary action it degrades to the title and the primary alone, never an empty box. `booking` gains the `closing` variant in the catalogue.
  
  The `./shop/booking` size limit goes from 1.7 kB to 2.3 kB (2.21 kB measured; accepted by the CTO 2026-10-27, [#802](https://github.com/krizaka/krizaka-ui/issues/802)): the entry now holds a second full variant (the photo box, the slot, two actions). It is server-rendered; the client bundle of a shop page does not grow.
  
  Size-limit entry note: « + closing variant (server-only), CTO 2026-10-27, [#802](https://github.com/krizaka/krizaka-ui/issues/802) ». (The config format takes no comment key, so the note lives here and in the PR.)

### Patch Changes

- Updated dependencies [[`5f39730`](https://github.com/krizaka/krizaka-ui/commit/5f39730509ce7363a9176795592be8369598e148), [`31e2127`](https://github.com/krizaka/krizaka-ui/commit/31e2127aca507019c9a2e0b2954835ac1bc9cea5), [`24402c4`](https://github.com/krizaka/krizaka-ui/commit/24402c49a4d6be0fb9017856244abf825784175f)]:
  - @krizaka/ui@3.69.0
  - @krizaka/tokens@3.69.0

## 3.68.0

### Patch Changes

- Updated dependencies [[`520090f`](https://github.com/krizaka/krizaka-ui/commit/520090f64529ab521a34f93e288672e41dd8675d), [`14e4fe6`](https://github.com/krizaka/krizaka-ui/commit/14e4fe6bc61d5eddc27113258c51d0ba8a40719f), [`757cb95`](https://github.com/krizaka/krizaka-ui/commit/757cb9506f29abd5cf39f6c6521bbfbf434c0e94)]:
  - @krizaka/ui@3.68.0
  - @krizaka/tokens@3.68.0

## 3.67.1

### Patch Changes

- Updated dependencies [[`209618f`](https://github.com/krizaka/krizaka-ui/commit/209618fc4e32e620ae426b0598f1f7889ba7a1d9)]:
  - @krizaka/ui@3.67.1
  - @krizaka/tokens@3.67.1

## 3.67.0

### Patch Changes

- Updated dependencies [[`1542d74`](https://github.com/krizaka/krizaka-ui/commit/1542d74737512b0d271ee685a3c21e2442d56259), [`1542d74`](https://github.com/krizaka/krizaka-ui/commit/1542d74737512b0d271ee685a3c21e2442d56259), [`1542d74`](https://github.com/krizaka/krizaka-ui/commit/1542d74737512b0d271ee685a3c21e2442d56259)]:
  - @krizaka/ui@3.67.0
  - @krizaka/tokens@3.67.0

## 3.66.0

### Patch Changes

- Updated dependencies [[`b3a8f0e`](https://github.com/krizaka/krizaka-ui/commit/b3a8f0e1673af87568755b7e3afff8a891b6e52a), [`2126ed9`](https://github.com/krizaka/krizaka-ui/commit/2126ed973088d61069358c75595b93939f80c3e7), [`2126ed9`](https://github.com/krizaka/krizaka-ui/commit/2126ed973088d61069358c75595b93939f80c3e7)]:
  - @krizaka/ui@3.66.0
  - @krizaka/tokens@3.66.0

## 3.65.0

### Patch Changes

- Updated dependencies [[`cd60fe7`](https://github.com/krizaka/krizaka-ui/commit/cd60fe7fc559fef751ed7e40b3e470c289e635d4), [`cd60fe7`](https://github.com/krizaka/krizaka-ui/commit/cd60fe7fc559fef751ed7e40b3e470c289e635d4)]:
  - @krizaka/ui@3.65.0
  - @krizaka/tokens@3.65.0

## 3.64.1

### Patch Changes

- [#765](https://github.com/krizaka/krizaka-ui/pull/765) [`412d948`](https://github.com/krizaka/krizaka-ui/commit/412d948a3386262b80b68bae03630c1b81dc65ca) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Release bump: 3.64.0 was already on npm (published before the B70 pull requests merged) when the shop surfaces were versioned as 3.64.0 on main. This patch publishes them: `@krizaka/ui/shop` and its sections (`shop/hero`, `services`, `booking`, `gallery`, `video`, `reviews`, `bulletin`, `team`, `visit`, `story`, `social`, `faq`, `policies`, `map-gate`, `demo`), `@krizaka/ui/shop-composer`, and the look presets of `@krizaka/tokens` (`shop-presets.css`, `shop-presets`) (krizaka-ui#742, [#744](https://github.com/krizaka/krizaka-ui/issues/744), [#745](https://github.com/krizaka/krizaka-ui/issues/745), [#746](https://github.com/krizaka/krizaka-ui/issues/746)).
- Updated dependencies [[`412d948`](https://github.com/krizaka/krizaka-ui/commit/412d948a3386262b80b68bae03630c1b81dc65ca)]:
  - @krizaka/ui@3.64.1
  - @krizaka/tokens@3.64.1

## 3.64.0

### Patch Changes

- Updated dependencies [[`56dbeab`](https://github.com/krizaka/krizaka-ui/commit/56dbeabb90b6df8d43e85a9506d317b8c3eef98d), [`56dbeab`](https://github.com/krizaka/krizaka-ui/commit/56dbeabb90b6df8d43e85a9506d317b8c3eef98d), [`ea30e5d`](https://github.com/krizaka/krizaka-ui/commit/ea30e5d4146a6c270731a9eff6b06975a74a77a0), [`e10278a`](https://github.com/krizaka/krizaka-ui/commit/e10278aa10a10d3391b784661d228aaa1c7457c4), [`e092e2a`](https://github.com/krizaka/krizaka-ui/commit/e092e2af949fcf320d09b6081f329411d4cd7556), [`fb2fe15`](https://github.com/krizaka/krizaka-ui/commit/fb2fe153594a24f227610351ae25c7b80dcaec16)]:
  - @krizaka/ui@3.64.0
  - @krizaka/tokens@3.64.0

## 3.63.1

### Patch Changes

- [#736](https://github.com/krizaka/krizaka-ui/pull/736) [`8980b3a`](https://github.com/krizaka/krizaka-ui/commit/8980b3a52615885ecab4fa3c0adfba1e1f352c26) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Release bump: 3.63.0 was already on npm when the analysis report, the stat strip, the usage blocks, the margin layout and the button fix were versioned. This patch publishes them (krizaka-ui#210, [#259](https://github.com/krizaka/krizaka-ui/issues/259), [#641](https://github.com/krizaka/krizaka-ui/issues/641), [#645](https://github.com/krizaka/krizaka-ui/issues/645), [#651](https://github.com/krizaka/krizaka-ui/issues/651)).
- Updated dependencies [[`8980b3a`](https://github.com/krizaka/krizaka-ui/commit/8980b3a52615885ecab4fa3c0adfba1e1f352c26)]:
  - @krizaka/ui@3.63.1
  - @krizaka/tokens@3.63.1

## 3.63.0

### Patch Changes

- Updated dependencies [[`28585e8`](https://github.com/krizaka/krizaka-ui/commit/28585e86f4ce20fd07d067a288ed019d4a0f829c), [`740d2b6`](https://github.com/krizaka/krizaka-ui/commit/740d2b64eea28f3d69ec7445c9b5aa58c26abe99), [`740d2b6`](https://github.com/krizaka/krizaka-ui/commit/740d2b64eea28f3d69ec7445c9b5aa58c26abe99), [`740d2b6`](https://github.com/krizaka/krizaka-ui/commit/740d2b64eea28f3d69ec7445c9b5aa58c26abe99), [`740d2b6`](https://github.com/krizaka/krizaka-ui/commit/740d2b64eea28f3d69ec7445c9b5aa58c26abe99), [`740d2b6`](https://github.com/krizaka/krizaka-ui/commit/740d2b64eea28f3d69ec7445c9b5aa58c26abe99), [`740d2b6`](https://github.com/krizaka/krizaka-ui/commit/740d2b64eea28f3d69ec7445c9b5aa58c26abe99), [`740d2b6`](https://github.com/krizaka/krizaka-ui/commit/740d2b64eea28f3d69ec7445c9b5aa58c26abe99), [`740d2b6`](https://github.com/krizaka/krizaka-ui/commit/740d2b64eea28f3d69ec7445c9b5aa58c26abe99), [`0afc2a1`](https://github.com/krizaka/krizaka-ui/commit/0afc2a198f780748867442c48525148dd7b1c172), [`8f0f9ea`](https://github.com/krizaka/krizaka-ui/commit/8f0f9ea78b363b1abd025d88acffa4658c4301d4), [`9d8c6e3`](https://github.com/krizaka/krizaka-ui/commit/9d8c6e34315050315b164f09ac7dde026e3f88d2), [`2782b05`](https://github.com/krizaka/krizaka-ui/commit/2782b053ec54587a455d4cfb10c1f5bddc1cdb1d), [`3ae3c8c`](https://github.com/krizaka/krizaka-ui/commit/3ae3c8c4572a2becba56c5e6bf6e2811e588ddbc), [`e14853f`](https://github.com/krizaka/krizaka-ui/commit/e14853f1da31c3e01a6d3fc92537077a12245b71)]:
  - @krizaka/ui@3.63.0
  - @krizaka/tokens@3.63.0

## 3.62.0

### Minor Changes

- [#714](https://github.com/krizaka/krizaka-ui/pull/714) [`972f53c`](https://github.com/krizaka/krizaka-ui/commit/972f53c41f865139041c5df510e1c18a6bc72967) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Paused products (2026-10-25): the former products leave the family. The family switcher and the
  footer (`sites`) list only Krizaka, Orazaka, Yomizaka and Akinaza; `siteById` still finds a paused site (`pausedSites`), so
  a page that names one as `current` keeps rendering. Nothing published is removed: their marks (retired exports, the native `*Mark`s, their `ProductLogo` / `ProductMark` ids — the new
  `PausedBrandId`, `PausedSiteId`), their brand themes (a retired export
  and the `.brand-*` scopes, now headed DEPRECATED), the charts' a retired export palette and the email themes stay, marked
  `@deprecated`, and are removed in the next major. The examples, metas and docs speak of the products in focus only.

### Patch Changes

- Updated dependencies [[`4d5a522`](https://github.com/krizaka/krizaka-ui/commit/4d5a522889098c99565dfb1c710a539307ca4e04), [`972f53c`](https://github.com/krizaka/krizaka-ui/commit/972f53c41f865139041c5df510e1c18a6bc72967)]:
  - @krizaka/ui@3.62.0
  - @krizaka/tokens@3.62.0

## 3.61.0

### Patch Changes

- Updated dependencies [[`ce959a9`](https://github.com/krizaka/krizaka-ui/commit/ce959a93ceef9ca00487fc74af9aeb0572c42c3b)]:
  - @krizaka/ui@3.61.0
  - @krizaka/tokens@3.61.0

## 3.60.0

### Patch Changes

- Updated dependencies [[`3861b04`](https://github.com/krizaka/krizaka-ui/commit/3861b0454b53dccd69c089a329c349054e1b92f4)]:
  - @krizaka/ui@3.60.0
  - @krizaka/tokens@3.60.0

## 3.59.0

### Patch Changes

- Updated dependencies [[`b6cda94`](https://github.com/krizaka/krizaka-ui/commit/b6cda94462f4e15f735eb8e8f69ff700c56fd66a), [`bfb374a`](https://github.com/krizaka/krizaka-ui/commit/bfb374afd8398c80aa95033c9b736413f7eaa2ef)]:
  - @krizaka/ui@3.59.0
  - @krizaka/tokens@3.59.0

## 3.58.0

### Minor Changes

- [#699](https://github.com/krizaka/krizaka-ui/pull/699) [`25ba3b0`](https://github.com/krizaka/krizaka-ui/commit/25ba3b0eedd8c362661537408118e71568cc7b14) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Appearance for every product (ADR-006 §4, [#657](https://github.com/krizaka/krizaka-ui/issues/657)).
  
  - **`@krizaka/tokens`:** the themes as data — `appearance` (also on `/native`): System, Light and Dark (required), Blueprint (navy) and Carbone (near-black) as optional dark surface sets, the colours of each miniature, every brand's accent family per theme, and `passes` — the themes each accent reads on, computed with WCAG 2 (text ≥ 4.5:1, fill ≥ 3:1, its label ≥ 4.5:1) and tested for every combination. `appearance.css` applies the surface sets (`html.theme-blueprint`, `html.theme-carbone`) and the accent (`html[data-accent="<brand>"]`). No paper theme, no brand-named theme. Density stays `html[data-density="compact"]`.
  - **`@krizaka/ui/account-settings`:** `AppearanceSettings` — theme cards (a radio group of live miniatures, one check), accent, density, language and an opt-in sound, as `SettingsRow`s; driven by data, `onChange` out. Native twin: still the gap of [#503](https://github.com/krizaka/krizaka-ui/issues/503).
  - **`@krizaka/ui/theme`:** `useAppearance()` applies the choices at once and keeps them in the browser; `ThemeScript` restores the accent and the density before paint.

- [#700](https://github.com/krizaka/krizaka-ui/pull/700) [`bb1c5ca`](https://github.com/krizaka/krizaka-ui/commit/bb1c5cafdbc49efc4d84dfbb35917de9d02fb3e5) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - The admin's editors of a kind's vocabulary (ADR-006 §7, [#690](https://github.com/krizaka/krizaka-ui/issues/690); `@krizaka/organize` `KindConfig`, krizaka-ts#89) — new entry `@krizaka/ui/kind-config-editor`, web and React Native, same props.
  
  - **`TagSetEditor`:** the presets of a variant (name, colour from the closed palette, order — drag, buttons or Alt + ↑ ↓), who manages tags, « people can add their own », the most (1 to 200). A name another tag has is marked in place.
  - **`StatusSetEditor`:** the states in their order, each with a label in French and one in English (every field says its language), a tone, « final »; the initial state; the moves from × to with their roles, a second press and the reasons to pick from (off by default, never free text). A final state's row says « Final: no way out »; the initial state is never final. A derived set is shown read-only.
  - Both take the descriptor and give it back (`value` / `onChange`), show `kindConfigProblems` in place (`problems`), and never hold the save logic. The pure changes are tested to keep the contract by construction.

### Patch Changes

- [#702](https://github.com/krizaka/krizaka-ui/pull/702) [`cbe5537`](https://github.com/krizaka/krizaka-ui/commit/cbe55378ad2b38e27612ed504dc0b71c19a30095) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - The tests that import the package's own `dist` now depend on its build in turbo (the release pipeline ran them before the build).
- Updated dependencies [[`25ba3b0`](https://github.com/krizaka/krizaka-ui/commit/25ba3b0eedd8c362661537408118e71568cc7b14), [`bb1c5ca`](https://github.com/krizaka/krizaka-ui/commit/bb1c5cafdbc49efc4d84dfbb35917de9d02fb3e5)]:
  - @krizaka/ui@3.58.0
  - @krizaka/tokens@3.58.0

## 3.57.0

### Minor Changes

- [#698](https://github.com/krizaka/krizaka-ui/pull/698) [`914b702`](https://github.com/krizaka/krizaka-ui/commit/914b70297b43bab36182249158344207640dbdb0) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Tags, statuses and views (ADR-006 §7, [#627](https://github.com/krizaka/krizaka-ui/issues/627)) — the surfaces of `@krizaka/organize@0.4.0` (krizaka-ts#89), built on `chip`, `tag-selector`, `filter-bar` and `data-table` — no new entry.
  
  - **Tokens:** the closed palette of tag markers — six names, `blue · green · amber · red · violet · gray`, as `--kz-tag-<name>` (the dot, ≥ 3:1) and `--kz-tag-<name>-text` (≥ 4.5:1) on every surface of both themes and of the product register. A test proves they are never a status tone or a product's accent (ΔE ≥ 10) and never twins of each other. The native theme gains the same roles (`tagBlue`, `tagBlueText`…).
  - **`@krizaka/ui/chip`:** `TagChip` (a name with its marker, a dot or Yomizaka's bookmark ribbon; alone, in `Chip.Group` or removable), `TagMarker`, `MarkerPicker` (recolour from the six, named and ticked), and `StatusChip`: a state of a `StatusSet` — read-only when the set is derived, the role has no move or nobody listens; otherwise a menu of `movesFrom(set, state, role)` in the set's order, a second press for a move that asks to be confirmed, a reason picked from a list (never typed). Labels in the person's language. React Native: the same, the status chip taking its moves resolved (its menu is an action sheet).
  - **`@krizaka/ui/tag-selector`:** an option may carry a `marker`; `creatable` adds a field — type to narrow, Enter takes the tag of that name or creates it in the colour chosen (`onCreate(name, marker)`), Backspace takes the last back.
  - **`@krizaka/ui/filter-bar`:** `SavedViews` (and `FilterBar views`): the `system`, `workspace` and `mine` views as chips with counts, a « modified » mark, « Save view », rename and delete; links when the views have an address; **one menu on a phone** (« View: To decide »).
  - **`@krizaka/ui/data-table`:** `SelectionBar` and `DataTable bulkActions` — the count, the actions the product gives, « Clear selection » and what the last change did, announced politely; sticky, docked above the tab bar on a phone (`--kz-dock-offset`); it says so past the most the service takes (`bulkMax`, 200).
  - `@krizaka/organize` (≥ 0.4, its browser-safe `/contract` only) is now a dependency of `@krizaka/ui`.

### Patch Changes

- Updated dependencies [[`5cf4493`](https://github.com/krizaka/krizaka-ui/commit/5cf44933b83a4400d2d38f3ae8d8c21e8670e407), [`914b702`](https://github.com/krizaka/krizaka-ui/commit/914b70297b43bab36182249158344207640dbdb0)]:
  - @krizaka/ui@3.57.0
  - @krizaka/tokens@3.57.0

## 3.56.0

### Patch Changes

- Updated dependencies [[`33f3849`](https://github.com/krizaka/krizaka-ui/commit/33f384959f3fbe72d91019e1b9167ee243413726)]:
  - @krizaka/ui@3.56.0
  - @krizaka/tokens@3.56.0

## 3.55.0

### Minor Changes

- [#687](https://github.com/krizaka/krizaka-ui/pull/687) [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Focus: the ring is the keyboard's. An element focused by code (a heading, `main` or a region with `tabindex="-1"` and no role) shows no ring or shadow, and a tap leaves no browser highlight on the brand or a title (`-webkit-tap-highlight-color`), so the blue block seen without keyboard use is gone (krizaka-ui#659). Roving-tabindex items keep their ring. A test of `@krizaka/ui` refuses a `focus:` ring, outline or shadow, and a bare `:focus` rule that draws one.

- [#684](https://github.com/krizaka/krizaka-ui/pull/684) [`ba195fb`](https://github.com/krizaka/krizaka-ui/commit/ba195fb1d4ec5458803777bf62abfd77ba5aa827) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Plus Jakarta Sans is back, for the products' titles only (ADR-006 §2, krizaka-ui#670). `@krizaka/fonts` gets the role `product-display` (`--kz-font-product-display`, variable, latin + latin-ext, weights 550 / 650 / 700 in use, never 800): the files are the ones the package already shipped as legacy (`legacyFonts` still lists them), declared in `fonts.css` with a metric-matched fallback (CLS 0), never preloaded, never loaded from Google Fonts. `@krizaka/tokens` adds `--kz-font-product-display` and `--kz-font-mono-meta` (Courier Prime, for identifiers and times). In the product register of `blocks.css`, `--kz-font-display` is the product face (−0.015 em from 24 px, −0.022 em from 40 px, display steps at 550 / 650), identifiers use Courier Prime (`--kz-font-mono-meta`, `font-mono-meta`), code the system monospace (eyebrows follow in [#633](https://github.com/krizaka/krizaka-ui/issues/633)); the Cahier sites keep Young Serif and never fetch the face. The typography page of ui.krizaka.com shows the two registers side by side.

- [#687](https://github.com/krizaka/krizaka-ui/pull/687) [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - `NavBar.Session`: the bar's « who is here » island for every product, over one contract — `GET /api/me` answers 200 `{ signedIn, signupOpen, account? }` with `Cache-Control: private, no-store` and `Vary: Cookie` (`meResponse`, `meHeaders`, `meSchema` from the server-safe `@krizaka/ui/nav-bar/me` entry); signed out is never a 401 and its schema rejects an account. It takes `ProductBarActions` and the account menu for the two states, uses `@krizaka/query` with the app's credential policy, and falls back to signed out even if a failed refetch leaves a cached account.

- [#681](https://github.com/krizaka/krizaka-ui/pull/681) [`8a65333`](https://github.com/krizaka/krizaka-ui/commit/8a65333d4ec58f164178d5eab7b81709374bb45c) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - The product register, 2027 (ADR-006 §3, krizaka-ui#669). A product's root (`data-surface="product"`, or its `.brand-<id>` on `<html>` / `<body>`) now wears, from `@krizaka/ui/blocks.css` and in both themes: the slate ink (title `#222a3a`, primary `#242c3d`, secondary `[#576275](https://github.com/krizaka/krizaka-ui/issues/576275)`, muted `#646d80` — the mockup's `#8c96a8` is 2.9:1 and refused), the surfaces `#fbfbfa` / `#ffffff` / `#f4f4f2` and `[#111318](https://github.com/krizaka/krizaka-ui/issues/111318)` / `#171a21` / `#1e222b`, translucent hairlines (4 % / 8 %) on cards and separators, radius 4 / 8 / 8 / 14 / 14 / 14, titles at 700, and on an interactive card (a link or a button) the brand border, a soft shadow and a 1 px lift in 150 ms (none under reduced motion). The Cahier sites are unchanged.
  
  New roles in `@krizaka/tokens` (Cahier values, no existing value changes): `--kz-text-title`, `--kz-border-control` (a field, a checkbox, a radio: ≥ 3:1 on surfaces 0–2 in the register, WCAG 1.4.11), `--kz-border-hover`, `--kz-shadow-hover`, plus `--kz-control-row`, `--kz-density-gap` and `--kz-density-pad` tightened by `[data-density="compact"]`. `@krizaka/tailwind` maps them (`border-control`, `border-hover`, `text-fg-title`, `shadow-hover`). `Field`, `Combobox`, `SearchField`, `DatePicker`, `DateField`, `Chat`, `Checkbox` and `RadioGroup` draw `border-control`: on the Cahier sites a field's edge is now the strong border. Contrast of every role is tested per theme and per brand.

### Patch Changes

- Updated dependencies [[`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`ba195fb`](https://github.com/krizaka/krizaka-ui/commit/ba195fb1d4ec5458803777bf62abfd77ba5aa827), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`8a65333`](https://github.com/krizaka/krizaka-ui/commit/8a65333d4ec58f164178d5eab7b81709374bb45c), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`68cad54`](https://github.com/krizaka/krizaka-ui/commit/68cad54b00f217ecaf4de93a62f57d894a408cac), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`4339b89`](https://github.com/krizaka/krizaka-ui/commit/4339b898aab59b2c29343cb5feab7e8d201aba65), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812)]:
  - @krizaka/ui@3.55.0
  - @krizaka/tokens@3.55.0

## 3.54.0

### Patch Changes

- Updated dependencies [[`19958df`](https://github.com/krizaka/krizaka-ui/commit/19958dfb9051591865da3a2b2e299c56b1a2f273)]:
  - @krizaka/ui@3.54.0
  - @krizaka/tokens@3.54.0

## 3.53.0

### Patch Changes

- Updated dependencies [[`da1630c`](https://github.com/krizaka/krizaka-ui/commit/da1630c4707f1be592845bd421b10dc34ea0e815)]:
  - @krizaka/ui@3.53.0
  - @krizaka/tokens@3.53.0

## 3.52.0

### Patch Changes

- Updated dependencies [[`b17498e`](https://github.com/krizaka/krizaka-ui/commit/b17498ee584faafe0794c917079c31902041ad31), [`35ccec0`](https://github.com/krizaka/krizaka-ui/commit/35ccec073b0ed569feb9ac01c16b3daac2245a45)]:
  - @krizaka/ui@3.52.0
  - @krizaka/tokens@3.52.0

## 3.51.0

### Patch Changes

- Updated dependencies [[`88c7a0e`](https://github.com/krizaka/krizaka-ui/commit/88c7a0e62254fb0c700f8e35ce954c53cdc29140)]:
  - @krizaka/ui@3.51.0
  - @krizaka/tokens@3.51.0

## 3.50.0

### Patch Changes

- Updated dependencies [[`56e2dc4`](https://github.com/krizaka/krizaka-ui/commit/56e2dc4fe3adb8191b884e60ee5402645d372023)]:
  - @krizaka/ui@3.50.0
  - @krizaka/tokens@3.50.0

## 3.49.0

### Patch Changes

- Updated dependencies [[`07d8b52`](https://github.com/krizaka/krizaka-ui/commit/07d8b5295454c01f0f4056b27ab836b75b5e769e), [`f1e97a9`](https://github.com/krizaka/krizaka-ui/commit/f1e97a9ded3b90f3d35ee12c39d29d170c9c8881)]:
  - @krizaka/ui@3.49.0
  - @krizaka/tokens@3.49.0

## 3.48.0

### Patch Changes

- Updated dependencies [[`39d780d`](https://github.com/krizaka/krizaka-ui/commit/39d780d124fcb16d54fe80763f3bbd2ca4657de8), [`ceae548`](https://github.com/krizaka/krizaka-ui/commit/ceae548da212413518ebb17a18b342c45932e5fb)]:
  - @krizaka/ui@3.48.0
  - @krizaka/tokens@3.48.0

## 3.47.0

### Patch Changes

- Updated dependencies [[`dab0bb9`](https://github.com/krizaka/krizaka-ui/commit/dab0bb93c5dd7eb6b2dbc45afbe1308a8097a96c)]:
  - @krizaka/ui@3.47.0
  - @krizaka/tokens@3.47.0

## 3.46.0

### Patch Changes

- Updated dependencies [[`b4000e2`](https://github.com/krizaka/krizaka-ui/commit/b4000e2ef8fb950557c9c589cb85d2e17bf0910f)]:
  - @krizaka/ui@3.46.0
  - @krizaka/tokens@3.46.0

## 3.45.0

### Patch Changes

- Updated dependencies [[`2c7ff73`](https://github.com/krizaka/krizaka-ui/commit/2c7ff7346a4a38228784c5e9de072883e5153628), [`c2e5d17`](https://github.com/krizaka/krizaka-ui/commit/c2e5d17c9cce68d5a5be8e9d7a42b5fc69ce45b9)]:
  - @krizaka/ui@3.45.0
  - @krizaka/tokens@3.45.0

## 3.44.0

### Patch Changes

- Updated dependencies [[`c4a6ce1`](https://github.com/krizaka/krizaka-ui/commit/c4a6ce1091e1c7f64b943e3cf8681cf52c169195), [`c4a6ce1`](https://github.com/krizaka/krizaka-ui/commit/c4a6ce1091e1c7f64b943e3cf8681cf52c169195)]:
  - @krizaka/ui@3.44.0
  - @krizaka/tokens@3.44.0

## 3.43.1

### Patch Changes

- Updated dependencies [[`f032b3b`](https://github.com/krizaka/krizaka-ui/commit/f032b3b5693e233c397e579b0452951033ed9932)]:
  - @krizaka/ui@3.43.1
  - @krizaka/tokens@3.43.1

## 3.43.0

### Minor Changes

- [#474](https://github.com/krizaka/krizaka-ui/pull/474) [`f354137`](https://github.com/krizaka/krizaka-ui/commit/f354137cca01e24652ec46ee9c25d250441d6f43) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - feat: **Krizaka Cahier**, our own pen — derived from Caveat (SIL OFL 1.1, renamed, FONTLOG shipped), weight 500, tabular lining figures, a 1.25 em line box, French alphabet and § — as the `cahier` role: `--kz-font-cahier` (tokens), `font-cahier` (tailwind), `fontStack("cahier")`, `fontFamily("cahier")` (fonts). For margin marks, folios, notes and the café chalkboard line; never headings or body text (krizaka-ui#472).

### Patch Changes

- Updated dependencies [[`03c4880`](https://github.com/krizaka/krizaka-ui/commit/03c4880ae3d8c95d8c3e51568e636a98bceda488), [`f354137`](https://github.com/krizaka/krizaka-ui/commit/f354137cca01e24652ec46ee9c25d250441d6f43), [`f354137`](https://github.com/krizaka/krizaka-ui/commit/f354137cca01e24652ec46ee9c25d250441d6f43), [`398abbc`](https://github.com/krizaka/krizaka-ui/commit/398abbcc9e49188da5bbc7cb72d9651e9e715741), [`03f349d`](https://github.com/krizaka/krizaka-ui/commit/03f349dc014414c2b4c87817ce5c912b271ab998), [`0b1d80d`](https://github.com/krizaka/krizaka-ui/commit/0b1d80dfe9fc742e902ce64916efda27f52e9505)]:
  - @krizaka/ui@3.43.0
  - @krizaka/tokens@3.43.0

## 3.42.0

### Patch Changes

- Updated dependencies [[`d66fd35`](https://github.com/krizaka/krizaka-ui/commit/d66fd35b25c40dbbe3ca411f4da0b25d0c56528c), [`8875459`](https://github.com/krizaka/krizaka-ui/commit/887545936a29f32d6b231e4a17b54aaf5c0895bb)]:
  - @krizaka/ui@3.42.0
  - @krizaka/tokens@3.42.0

## 3.41.1

### Patch Changes

- Updated dependencies [[`cc3738c`](https://github.com/krizaka/krizaka-ui/commit/cc3738cde0d17e5821f64c990d00a762237708e1)]:
  - @krizaka/ui@3.41.1
  - @krizaka/tokens@3.41.1

## 3.41.0

### Patch Changes

- Updated dependencies [[`1931976`](https://github.com/krizaka/krizaka-ui/commit/19319768f0bb428cc33e4f18d33d0db604e893bf)]:
  - @krizaka/ui@3.41.0
  - @krizaka/tokens@3.41.0

## 3.40.1

### Patch Changes

- Updated dependencies [[`02bedd2`](https://github.com/krizaka/krizaka-ui/commit/02bedd2173ae66ae331f13a2c3d3b1bbdcc996a6)]:
  - @krizaka/ui@3.40.1
  - @krizaka/tokens@3.40.1

## 3.40.0

### Patch Changes

- Updated dependencies [[`bf2e799`](https://github.com/krizaka/krizaka-ui/commit/bf2e799ed24c31858532bb6d3bca1e95b7b105ce), [`e34eb65`](https://github.com/krizaka/krizaka-ui/commit/e34eb65ba5831766eb8faf9299a94204f2e66637)]:
  - @krizaka/ui@3.40.0
  - @krizaka/tokens@3.40.0

## 3.39.0

### Minor Changes

- [#435](https://github.com/krizaka/krizaka-ui/pull/435) [`9905a43`](https://github.com/krizaka/krizaka-ui/commit/9905a4386e18de2c16a2c55d5fc0e455bc89405e) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Lining figures (ADR-004, krizaka-ui#417): Young Serif draws old-style digits by default, so a statistic's « 4 514 » and « 39 » sat on uneven heights. `--kz-figures` (`lining-nums tabular-nums`) is the token for every figure; the preset makes `tabular-nums` lining too (an explicit `oldstyle-nums` still wins); NumberTicker, the stat band, the price, the chapter and error numbers, the decision numbers and the story's stats read the token; native `fontVariant` asks for `lining-nums`.

### Patch Changes

- Updated dependencies [[`9d66d26`](https://github.com/krizaka/krizaka-ui/commit/9d66d260d3f83a30e782f703db1d2b7a66eca2af), [`5c1be17`](https://github.com/krizaka/krizaka-ui/commit/5c1be17e633ae3133bf539a4f396aca746e54fad), [`9905a43`](https://github.com/krizaka/krizaka-ui/commit/9905a4386e18de2c16a2c55d5fc0e455bc89405e)]:
  - @krizaka/ui@3.39.0
  - @krizaka/tokens@3.39.0

## 3.38.0

### Patch Changes

- Updated dependencies [[`bf3ed81`](https://github.com/krizaka/krizaka-ui/commit/bf3ed81e5d4891609679eddceca0291ce3efd176)]:
  - @krizaka/ui@3.38.0
  - @krizaka/tokens@3.38.0

## 3.37.0

### Patch Changes

- Updated dependencies [[`a3f8f85`](https://github.com/krizaka/krizaka-ui/commit/a3f8f85c4c37252f126c55cb307b61fd645b56d8)]:
  - @krizaka/ui@3.37.0
  - @krizaka/tokens@3.37.0

## 3.36.0

### Minor Changes

- [#423](https://github.com/krizaka/krizaka-ui/pull/423) [`01cfb77`](https://github.com/krizaka/krizaka-ui/commit/01cfb7758294d04434af401f9ae92e292643e405) Thanks [@oussamaABID](https://github.com/oussamaABID)! - **Cahier — the flock's field notebook (ADR-004, [#417](https://github.com/krizaka/krizaka-ui/issues/417)), the foundations.** The template tells are retired at the source, by value (no token renamed or removed):
  
  - **Colour:** paper and blue ink in light, slate and chalk in dark (surfaces, borders, text); the steel accent and every product colour unchanged; no section wash (every brand's section gradient is the page surface). New roles `--kz-paper-rule-major/-minor/-margin`, `--kz-paper-tag/-tag-edge/-tag-ink`, `--kz-paper-module` (32 px), `--kz-paper-line` (8 px), native `paper*`.
  - **Shape:** radius 2 px on controls, 0 on cards, dialogs and sheets; every Tailwind radius (`rounded-xs` … `rounded-4xl`) reads a token.
  - **Elevation:** solid offsets of paper, never a blur; no sheen, no light edge; `glass` is an opaque sheet (no backdrop blur); `shadow-glow` is an ink line; `bg-halo` an ink rule; `node-lit` without a glow.
  - **Type:** the faces of `@krizaka/fonts` 0.3.0; display steps at one weight (400) with line heights on the 8 px line; `overline` is a lower-case note (no tracking); `font-synthesis-weight: none`.
  - **Motion:** the ease is the pen's (`cubic-bezier(0.45, 0, 0.2, 1)`); `[data-reveal]` settles in place (no travel, no blur), `data-reveal="ink"` writes left to right; the backdrop's drifting glows, dome and perspective grid draw nothing; a backdrop photograph is printed, not blurred.
  - **Blocks:** `Page` and `Section` take `paper="ruled" | "lines"` (the Seyès ruling) and `margin` (the red line); `SectionHeading`/`Section` take `number` (`§ 2`, hung in the margin). The eyebrow and the labels are lower-case notes in the typewriter face; no uppercase tracked overline in the primitives.
  - **Chrome:** no frosted glass in the bar, headers, dialogs, loaders, sticky actions; the bar's current item is an ink underline.
  - New utilities `ruled`, `ruled-lines`; colours `rule-major`, `rule-minor`, `margin`, `tag`, `tag-edge`, `fg-tag`; `ease-ink`.
  - **The Cahier's signature blocks:** `@krizaka/ui/specimen-tag` (`SpecimenTag`, `Stamp` — a product's or a component's status and record on a manila tag, the stamp in lower case), `@krizaka/ui/bird-plate` (`BirdPlate` — the flock as a naturalist's plate, numbered figures and their promises), `@krizaka/ui/anatomy-plate` (`AnatomyPlate` — a component's parts numbered around the live specimen), `@krizaka/ui/page-index` (`PageIndex` — a book's index with dotted leaders and page numbers), `@krizaka/ui/footnote` (`Caption`, `FootnoteRef`, `Footnotes`). Each with its meta, examples, stories and tests; native follows ([#421](https://github.com/krizaka/krizaka-ui/issues/421)).

### Patch Changes

- Updated dependencies [[`01cfb77`](https://github.com/krizaka/krizaka-ui/commit/01cfb7758294d04434af401f9ae92e292643e405)]:
  - @krizaka/tokens@3.36.0
  - @krizaka/ui@3.36.0

## 3.35.0

### Patch Changes

- Updated dependencies [[`4fca4cc`](https://github.com/krizaka/krizaka-ui/commit/4fca4ccb3e0696c31d4e49c2fcce274b4cdf7644)]:
  - @krizaka/ui@3.35.0
  - @krizaka/tokens@3.35.0

## 3.34.0

### Patch Changes

- Updated dependencies [[`4d0dec1`](https://github.com/krizaka/krizaka-ui/commit/4d0dec17a5e0ed3efd658cfc51d2e654b5d7938b), [`5bea576`](https://github.com/krizaka/krizaka-ui/commit/5bea576b1b4b38da2f9d7db86113050c3d495b30), [`bf46e00`](https://github.com/krizaka/krizaka-ui/commit/bf46e00276b5701fdeb7ccaafd2991d46d78009a), [`960fe68`](https://github.com/krizaka/krizaka-ui/commit/960fe68737cf6e4d8944bde1d7c255578ce006cf), [`ba85188`](https://github.com/krizaka/krizaka-ui/commit/ba85188842da039c8bafc7af44da8201c88b4237)]:
  - @krizaka/ui@3.34.0
  - @krizaka/tokens@3.34.0

## 3.33.1

### Patch Changes

- Updated dependencies [[`f552d5e`](https://github.com/krizaka/krizaka-ui/commit/f552d5eee4d81b66103b5e7492b450919805b1b5)]:
  - @krizaka/ui@3.33.1
  - @krizaka/tokens@3.33.1

## 3.33.0

### Patch Changes

- Updated dependencies [[`7a6103f`](https://github.com/krizaka/krizaka-ui/commit/7a6103f44af8af79627f304c717bf794742d9888), [`719a57b`](https://github.com/krizaka/krizaka-ui/commit/719a57b1eab537ffa5a39e0a69cd9c49142e37f4)]:
  - @krizaka/ui@3.33.0
  - @krizaka/tokens@3.33.0

## 3.32.0

### Minor Changes

- [#396](https://github.com/krizaka/krizaka-ui/pull/396) [`91d044f`](https://github.com/krizaka/krizaka-ui/commit/91d044f157d2b60e06a77913c4782c90f102a840) Thanks [@oussamaABID](https://github.com/oussamaABID)! - **A steel blue, one button shape, a quiet hover** (krizaka-ui#393, ADR-003).
  
  - **Tokens.** The Krizaka accent is a steel blue, hue 208 — the exact complement of the Orazaka orange — at ≤ 60 % saturation, instead of the electric `#196df5`: `accent` `hsl(208 46% 45%)` / light `hsl(208 54% 36%)`, `accent-text` `hsl(206 58% 72%)` / `hsl(208 54% 33%)`, a slate section gradient, and every product's `info` on the same steel. AA tested in both themes. The Krizaka mark follows (`marks.krizaka`). The products' colours do not change.
  - **Button.** One shape: an 8 px radius (`--kz-radius-sm`, the radius of a field), `pill` on demand. `shape="cut"` is a deprecated alias of it (a warning in development); `shimmer` and `magnetic` are deprecated no-ops.
  - **The quiet hover.** A hover changes a colour, never a position: the cards of the blocks (LinkCard, ArgumentCard, CardGrid), Card `interactive`, ServiceCard and GlowCard step their surface and hairline in 150 ms, with a 2 px focus ring. No lift, no zoom, no light following the pointer. `PointerLight`/`usePointerLight`, `CardGrid light`/`hover`, `LinkCard hover`, `ArgumentCard hover` and `GlowCard glow="spotlight"` are deprecated no-ops; GlowCard's ring is still; MotionObserver no longer follows the pointer. The examples `link-card/hover-light` and `argument-card/hover-light` are removed.

### Patch Changes

- Updated dependencies [[`91d044f`](https://github.com/krizaka/krizaka-ui/commit/91d044f157d2b60e06a77913c4782c90f102a840)]:
  - @krizaka/tokens@3.32.0
  - @krizaka/ui@3.32.0

## 3.31.0

### Patch Changes

- Updated dependencies [[`b2bf5dd`](https://github.com/krizaka/krizaka-ui/commit/b2bf5dd7a50ba60f166001eb06d60e753e0f3af6), [`6d2f740`](https://github.com/krizaka/krizaka-ui/commit/6d2f740164267cd3583814c12011612a0507ab30), [`b1b2ee1`](https://github.com/krizaka/krizaka-ui/commit/b1b2ee1e4bc7f50d0096f474bd8a2b3878678fed), [`6d2f740`](https://github.com/krizaka/krizaka-ui/commit/6d2f740164267cd3583814c12011612a0507ab30), [`b2bf5dd`](https://github.com/krizaka/krizaka-ui/commit/b2bf5dd7a50ba60f166001eb06d60e753e0f3af6)]:
  - @krizaka/ui@3.31.0
  - @krizaka/tokens@3.31.0

## 3.30.0

### Patch Changes

- Updated dependencies [[`ec6d0cb`](https://github.com/krizaka/krizaka-ui/commit/ec6d0cb46cb7722b92f8620df19a86665baa5345), [`4bd80a7`](https://github.com/krizaka/krizaka-ui/commit/4bd80a762c03c0484fa71f12fa40e0d76892d8c8)]:
  - @krizaka/ui@3.30.0
  - @krizaka/tokens@3.30.0

## 3.29.0

### Patch Changes

- Updated dependencies [[`520c85a`](https://github.com/krizaka/krizaka-ui/commit/520c85aff59dfecf102afdda3990dd1e7fbf8afc), [`2d7e80a`](https://github.com/krizaka/krizaka-ui/commit/2d7e80a8967b11727e1646e4c25b630b3e542de8)]:
  - @krizaka/ui@3.29.0
  - @krizaka/tokens@3.29.0

## 3.28.0

### Patch Changes

- Updated dependencies [[`d4386c9`](https://github.com/krizaka/krizaka-ui/commit/d4386c9ac330cd25dc033742e0086619d74faa3f), [`83f266f`](https://github.com/krizaka/krizaka-ui/commit/83f266f514bcc3b31574b5b64f00e4fd94c666c8)]:
  - @krizaka/ui@3.28.0
  - @krizaka/tokens@3.28.0

## 3.27.0

### Patch Changes

- Updated dependencies [[`4b91705`](https://github.com/krizaka/krizaka-ui/commit/4b917052a32cb7e1f51f8159d93483774639af94), [`a38ba39`](https://github.com/krizaka/krizaka-ui/commit/a38ba39fbab4769d75f297f3377caa56bd0cca47), [`159e685`](https://github.com/krizaka/krizaka-ui/commit/159e685ea5de50e1d3d968dfdd8aef96399881b1), [`edce6c3`](https://github.com/krizaka/krizaka-ui/commit/edce6c3530393a5925b8dd3b97f37f706594eb90), [`df6aecb`](https://github.com/krizaka/krizaka-ui/commit/df6aecb8c58b527a0da24a8a76ccbba81060e72c), [`b2688ce`](https://github.com/krizaka/krizaka-ui/commit/b2688cecb66c7260a3a2b7e867513a7fe9dd6378)]:
  - @krizaka/ui@3.27.0
  - @krizaka/tokens@3.27.0

## 3.26.0

### Patch Changes

- Updated dependencies [[`022a3cd`](https://github.com/krizaka/krizaka-ui/commit/022a3cd17ec971df4aa0fdf3a713e7bd8a418d17)]:
  - @krizaka/ui@3.26.0
  - @krizaka/tokens@3.26.0

## 3.25.0

### Patch Changes

- Updated dependencies [[`5ffbac7`](https://github.com/krizaka/krizaka-ui/commit/5ffbac71e68bc3997124e4b16a708c2c86527b9e), [`aa04764`](https://github.com/krizaka/krizaka-ui/commit/aa04764f91992a81e5484e1ac8244470a5377f1b), [`d4ad371`](https://github.com/krizaka/krizaka-ui/commit/d4ad3712534f89e18c0d4e3bb69443082aa7af5d)]:
  - @krizaka/ui@3.25.0
  - @krizaka/tokens@3.25.0

## 3.24.0

### Patch Changes

- Updated dependencies [[`0187e71`](https://github.com/krizaka/krizaka-ui/commit/0187e71b95394f0a77016316b182a42049e6f505)]:
  - @krizaka/ui@3.24.0
  - @krizaka/tokens@3.24.0

## 3.23.0

### Patch Changes

- Updated dependencies [[`08aab96`](https://github.com/krizaka/krizaka-ui/commit/08aab961e16999c9ef393c7bca57acf499e6ba3f), [`9b7a4d7`](https://github.com/krizaka/krizaka-ui/commit/9b7a4d7c6b48ca69adaf51e3d2c7d65329b19e25), [`840cff6`](https://github.com/krizaka/krizaka-ui/commit/840cff69dcb2aaebbd9159058e67c6f0ebd06b29), [`c77236d`](https://github.com/krizaka/krizaka-ui/commit/c77236d8ddad35c2a49e861bcfee6d6dd5c45482), [`ffa3402`](https://github.com/krizaka/krizaka-ui/commit/ffa34028fa60befc174ab98f0b65cdf269755ee6), [`75762cc`](https://github.com/krizaka/krizaka-ui/commit/75762cce12331e3cd02ad084073c35ce9653e01d), [`80f530d`](https://github.com/krizaka/krizaka-ui/commit/80f530dcf40c077f54737ef7adb23087fb509fb3), [`ffa3402`](https://github.com/krizaka/krizaka-ui/commit/ffa34028fa60befc174ab98f0b65cdf269755ee6), [`5798ea6`](https://github.com/krizaka/krizaka-ui/commit/5798ea6b183d8b2fa6033b9fc5007b168a7e1993), [`fba8ca4`](https://github.com/krizaka/krizaka-ui/commit/fba8ca409e5bfc8a206f88c3243f0f1cc7757f63), [`4dfbbc9`](https://github.com/krizaka/krizaka-ui/commit/4dfbbc904efa0d97549f7b16bc939e94dd28bc22), [`e74e415`](https://github.com/krizaka/krizaka-ui/commit/e74e415348782780c8d06560d319cb016fffe04a), [`c10fd78`](https://github.com/krizaka/krizaka-ui/commit/c10fd78250a8ff8936b95b56626ec49b16c657aa), [`528be7e`](https://github.com/krizaka/krizaka-ui/commit/528be7ee412c18d5d79b6d34c260d469163e822a), [`4dfbbc9`](https://github.com/krizaka/krizaka-ui/commit/4dfbbc904efa0d97549f7b16bc939e94dd28bc22), [`07efd21`](https://github.com/krizaka/krizaka-ui/commit/07efd218c85f87f97be91b1081ad22215c013b53), [`57a123f`](https://github.com/krizaka/krizaka-ui/commit/57a123f5527aab2edcb091a0d40e2feb7ab21ad6)]:
  - @krizaka/ui@3.23.0
  - @krizaka/tokens@3.23.0

## 3.22.0

### Patch Changes

- [#308](https://github.com/krizaka/krizaka-ui/pull/308) [`284468a`](https://github.com/krizaka/krizaka-ui/commit/284468a656417b92e30eb9cb853c4546409b09f5) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Focus rings only for the keyboard. A mouse click on a link (the brand, a nav item, a card) no longer shows a blue outline: the preset's base layer hides the outline of any element that is focused without `:focus-visible`, and gives keyboard focus on an element without its own ring the token ring (`--kz-ring`, the signature offset). The skip link's ring follows `:focus-visible` too.
- Updated dependencies [[`9c804b3`](https://github.com/krizaka/krizaka-ui/commit/9c804b3274ac5e3169138cd1290f653e642deb4a), [`284468a`](https://github.com/krizaka/krizaka-ui/commit/284468a656417b92e30eb9cb853c4546409b09f5), [`2cb1c7d`](https://github.com/krizaka/krizaka-ui/commit/2cb1c7d6e2a33d3a9cc0014744a0241419ef3fc1), [`d08b205`](https://github.com/krizaka/krizaka-ui/commit/d08b2052441939a4c6d6914d03b38bcf4125bd36), [`3c92001`](https://github.com/krizaka/krizaka-ui/commit/3c92001306cf61bfd15c533d2e447f203897bc53)]:
  - @krizaka/ui@3.22.0
  - @krizaka/tokens@3.22.0

## 3.21.0

### Patch Changes

- Updated dependencies [[`74961d3`](https://github.com/krizaka/krizaka-ui/commit/74961d3a1d8c5745bc0a97b4a757315a070158a6), [`92d4fad`](https://github.com/krizaka/krizaka-ui/commit/92d4fade4897b966ae970661a93a0233d6dd8570)]:
  - @krizaka/ui@3.21.0
  - @krizaka/tokens@3.21.0

## 3.20.0

### Patch Changes

- Updated dependencies [[`dbac304`](https://github.com/krizaka/krizaka-ui/commit/dbac304839ab3264c7f6af455b383f15294f80c1), [`e89d93a`](https://github.com/krizaka/krizaka-ui/commit/e89d93ab3c118674d756d363dbc3f12e0e40571b), [`ef85add`](https://github.com/krizaka/krizaka-ui/commit/ef85add0cacb882f358a689a6a19102bffa3a89c), [`a3539a6`](https://github.com/krizaka/krizaka-ui/commit/a3539a6d5955303eb958ad2dd145b466b3cdc00a)]:
  - @krizaka/ui@3.20.0
  - @krizaka/tokens@3.20.0

## 3.19.0

### Patch Changes

- Updated dependencies [[`97ea37e`](https://github.com/krizaka/krizaka-ui/commit/97ea37ea4c01e9a2265343124fed39f4c53cb1d2), [`fc5e2e0`](https://github.com/krizaka/krizaka-ui/commit/fc5e2e0c539558873f15a3e2440bf4b43764d075)]:
  - @krizaka/ui@3.19.0
  - @krizaka/tokens@3.19.0

## 3.18.2

### Patch Changes

- Updated dependencies [[`1ceaa22`](https://github.com/krizaka/krizaka-ui/commit/1ceaa2202dce57169a698d0de7926dd6f1d832e4)]:
  - @krizaka/ui@3.18.2
  - @krizaka/tokens@3.18.2

## 3.18.1

### Patch Changes

- Updated dependencies [[`f1c16df`](https://github.com/krizaka/krizaka-ui/commit/f1c16dfb7836ed394f96409f8383891614f8ccb5)]:
  - @krizaka/ui@3.18.1
  - @krizaka/tokens@3.18.1

## 3.18.0

### Patch Changes

- Updated dependencies [[`a9a8dcf`](https://github.com/krizaka/krizaka-ui/commit/a9a8dcf098e6bc6d31b1ccb6aa6c3d7abc081c72)]:
  - @krizaka/ui@3.18.0
  - @krizaka/tokens@3.18.0

## 3.17.0

### Patch Changes

- Updated dependencies [[`dad5abb`](https://github.com/krizaka/krizaka-ui/commit/dad5abb9324ae94a7fba575e868f770d960c2475)]:
  - @krizaka/ui@3.17.0
  - @krizaka/tokens@3.17.0

## 3.16.1

### Patch Changes

- Updated dependencies [[`e5ef0fc`](https://github.com/krizaka/krizaka-ui/commit/e5ef0fc5c088235d279db1118169b2c159f03929)]:
  - @krizaka/ui@3.16.1
  - @krizaka/tokens@3.16.1

## 3.16.0

### Patch Changes

- Updated dependencies [[`a2703e6`](https://github.com/krizaka/krizaka-ui/commit/a2703e6dc1205a7227d9322ac4804be40b13e16c)]:
  - @krizaka/ui@3.16.0
  - @krizaka/tokens@3.16.0

## 3.15.0

### Patch Changes

- Updated dependencies [[`b31934f`](https://github.com/krizaka/krizaka-ui/commit/b31934f3183fa229d8d02dea266c2213ea5ba75c), [`bd53e0c`](https://github.com/krizaka/krizaka-ui/commit/bd53e0c279034f364513b2530812a94a1043b267)]:
  - @krizaka/ui@3.15.0
  - @krizaka/tokens@3.15.0

## 3.14.0

### Patch Changes

- Updated dependencies [[`24b4e1d`](https://github.com/krizaka/krizaka-ui/commit/24b4e1d8c96f6858708bc37cd357caaeae6ea3a1)]:
  - @krizaka/ui@3.14.0
  - @krizaka/tokens@3.14.0

## 3.13.0

### Patch Changes

- Updated dependencies [[`bab3e55`](https://github.com/krizaka/krizaka-ui/commit/bab3e55003effe5ed2f5fa802e368d1b93199a43)]:
  - @krizaka/tokens@3.13.0
  - @krizaka/ui@3.13.0

## 3.12.0

### Patch Changes

- Updated dependencies [[`37026c0`](https://github.com/krizaka/krizaka-ui/commit/37026c021f83467b2232b5f0004c6626aa1c48a7), [`0fd4768`](https://github.com/krizaka/krizaka-ui/commit/0fd4768b5b3a96ecd7f49edb7552ea161db4ed4b), [`a155470`](https://github.com/krizaka/krizaka-ui/commit/a155470425733014970cbe8fda23b97e78d5d951)]:
  - @krizaka/ui@3.12.0
  - @krizaka/tokens@3.12.0

## 3.11.0

### Patch Changes

- Updated dependencies [[`053b4fd`](https://github.com/krizaka/krizaka-ui/commit/053b4fd79deca79542a29774ecb56ced33c36e18), [`9deecc8`](https://github.com/krizaka/krizaka-ui/commit/9deecc88ac4cadfec76bb1029dd2a174cdb0f766)]:
  - @krizaka/ui@3.11.0
  - @krizaka/tokens@3.11.0

## 3.10.0

### Patch Changes

- Updated dependencies [[`be56fb5`](https://github.com/krizaka/krizaka-ui/commit/be56fb5997859a7f7fdc6319651696ed9d18f0df)]:
  - @krizaka/ui@3.10.0
  - @krizaka/tokens@3.10.0

## 3.9.0

### Minor Changes

- [#178](https://github.com/krizaka/krizaka-ui/pull/178) [`dbf4e2d`](https://github.com/krizaka/krizaka-ui/commit/dbf4e2d9ed12caf7c580fc89588aa02b59d6c703) Thanks [@oussamaABID](https://github.com/oussamaABID)! - The next bricks of the stack (decisions S5, S8, S10).
  
  - **`code-block` on TanStack Highlight** (replaces the regex highlighter): grammars for TS, TSX, JS, JSX, JSON, YAML, Bash, HTML (XML), CSS, Java, Kotlin, diff and `.properties`; the colours are the tokens' text roles (the `th-*` classes, no inline colour); `lineNumbers` and `annotations` (highlight, added, removed, focus — the rest is dimmed —, dim, error, warning). `highlight(code, language)` keeps its signature and now returns `th-*` spans (the old `kz-tk-*` classes are gone). `copyLabel` / `copiedLabel` are optional: without them a block has no copy button.
  - **`markdown`** (new, web and `./native/markdown`): TanStack Markdown's AST on the tokens — headings, lists and tasks, quotes, tables, links, images, footnotes, fenced code in `CodeBlock`. Raw HTML is never rendered and executable URLs are dropped; `streaming` closes the unfinished end of a text that arrives in pieces (an AI answer) and shows a caret; React Native draws the same AST in `Text` and `View`.
  - **`recipes`** (new): `defineRecipe` writes a component's variants once as classes of the tokens — `tv(recipe)` on the web, `nativeRecipe(recipe).resolve(props, theme)` on the phone. Button, Badge, Chip and Card are built on it, web and native, with a parity test (every variant resolves on both sides, on roles that exist in both themes, and nothing is left unresolved but what only the web has). On the phone, buttons and badges take their weight and tracking, chips their size, from the same classes as the web (buttons and badges `font-semibold`, badges `tracking-wider`, small chips 12 pt sides).
  - **`app-shell`**: the keyboard — ⌘/Ctrl+B folds the sidebar (`collapseShortcut`), `AppShell.Search` is the header's search that opens your `CommandDialog` (⌘/Ctrl+K), `AppShell.Item shortcut="g p"` goes to a section by a sequence or a combination, with the keys shown on hover and `aria-keyshortcuts`; `useShortcuts`, `formatShortcut`. A new `console` template: sections with shortcuts, the palette, a page header with its links, a server-side table on `@krizaka/query` and a form that creates a row.
  - **`file-upload` and `search-field` run on `@krizaka/pacer`**: `useUploadQueue` is a queue of uploads (new `retries`, `backoff`, `shouldRetry`; pause by aborting the signal, as before) and the search fields debounce with its hooks, on the web and on the phone. The local debounce helper is gone.

### Patch Changes

- [#179](https://github.com/krizaka/krizaka-ui/pull/179) [`e3bcc51`](https://github.com/krizaka/krizaka-ui/commit/e3bcc51692773c3cea99ec6198cd0011f026a70e) Thanks [@oussamaABID](https://github.com/oussamaABID)! - The documentation moved to **https://ui.krizaka.com**, built from this repository (`apps/site`) at every change: the
  packages' `homepage` (what npm shows) and READMEs point there — `@krizaka/tokens` to /foundations/tokens, `@krizaka/icons`
  to /foundations/icons, `@krizaka/fonts` to /foundations/typography, the packages without UI to /packages/<name>.
- Updated dependencies [[`dbf4e2d`](https://github.com/krizaka/krizaka-ui/commit/dbf4e2d9ed12caf7c580fc89588aa02b59d6c703), [`e3bcc51`](https://github.com/krizaka/krizaka-ui/commit/e3bcc51692773c3cea99ec6198cd0011f026a70e)]:
  - @krizaka/ui@3.9.0
  - @krizaka/tokens@3.9.0

## 3.8.0

### Minor Changes

- [#176](https://github.com/krizaka/krizaka-ui/pull/176) [`336293a`](https://github.com/krizaka/krizaka-ui/commit/336293a904d6d0fc844add376ce6dd56e57c4ba9) Thanks [@oussamaABID](https://github.com/oussamaABID)! - a former product is renamed **a former product**: retired exports, `ProductLogo` / `ProductMark` id retired exports in `brands/scoped.css`, retired exports. The old names (retired exports, id retired exports) stay as deprecated aliases for one minor version.

### Patch Changes

- Updated dependencies [[`336293a`](https://github.com/krizaka/krizaka-ui/commit/336293a904d6d0fc844add376ce6dd56e57c4ba9)]:
  - @krizaka/tokens@3.8.0
  - @krizaka/ui@3.8.0

## 3.7.1

### Patch Changes

- Updated dependencies [[`3028240`](https://github.com/krizaka/krizaka-ui/commit/3028240cc34c0bfe3562d80102add8046c94943d)]:
  - @krizaka/ui@3.7.1
  - @krizaka/tokens@3.7.1

## 3.7.0

### Patch Changes

- Updated dependencies [[`45ab77b`](https://github.com/krizaka/krizaka-ui/commit/45ab77b1b731058c167d184906085a39ad588c1b), [`1a17d81`](https://github.com/krizaka/krizaka-ui/commit/1a17d816ce419e3cb5ce29bcc4cb0ce48aa8b2ca), [`e53f6c5`](https://github.com/krizaka/krizaka-ui/commit/e53f6c575e6fc46753ff4698040a752c8ff297be)]:
  - @krizaka/ui@3.7.0
  - @krizaka/tokens@3.7.0

## 3.6.0

### Minor Changes

- [#157](https://github.com/krizaka/krizaka-ui/pull/157) [`1d23271`](https://github.com/krizaka/krizaka-ui/commit/1d232714beb074a958a723828ba93bfe035ef703) Thanks [@oussamaABID](https://github.com/oussamaABID)! - `engines` is `node >=22` for every package: Node 20 reached end of life, and the products already run on Node 22. No compatibility shim.

### Patch Changes

- Updated dependencies [[`76dfbba`](https://github.com/krizaka/krizaka-ui/commit/76dfbba54ba376ed47ee1b336f66518a529aeb8a), [`73ea416`](https://github.com/krizaka/krizaka-ui/commit/73ea41619af7d5ef193a9a0856b8be0cdea609eb), [`1d23271`](https://github.com/krizaka/krizaka-ui/commit/1d232714beb074a958a723828ba93bfe035ef703), [`debffad`](https://github.com/krizaka/krizaka-ui/commit/debffad6a764420e10415e1cd33f8c03f599339d), [`6c576b0`](https://github.com/krizaka/krizaka-ui/commit/6c576b0c637187a15721a2d4ca553b8995f4ef40), [`9eef77f`](https://github.com/krizaka/krizaka-ui/commit/9eef77fdb3ab8b576aa4a713f905c5e5f0210038), [`9c5c7ca`](https://github.com/krizaka/krizaka-ui/commit/9c5c7cabb8f78c07aefd5bbb52651a16a6a5fdf6), [`6695970`](https://github.com/krizaka/krizaka-ui/commit/669597042290c56c577dacd30204426c188a7092)]:
  - @krizaka/ui@3.6.0
  - @krizaka/tokens@3.6.0

## 3.5.0

### Patch Changes

- Updated dependencies [[`7b63c08`](https://github.com/krizaka/krizaka-ui/commit/7b63c08ee6718a0106f983cc024417c43b9c75d1)]:
  - @krizaka/ui@3.5.0
  - @krizaka/tokens@3.5.0

## 3.4.0

### Patch Changes

- [#143](https://github.com/krizaka/krizaka-ui/pull/143) [`d0e43fd`](https://github.com/krizaka/krizaka-ui/commit/d0e43fd7defaba8be14d61c3b84799fec817dad5) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Package homepage points to the documentation on krizaka.com (the page the npm listing links to is the one that explains the package).
- Updated dependencies [[`4978908`](https://github.com/krizaka/krizaka-ui/commit/49789080247338b7009e0fde98884d8cb97f3381), [`fb1e90a`](https://github.com/krizaka/krizaka-ui/commit/fb1e90af44db93e2e571d8b4ef95178b3fa6b983), [`d0e43fd`](https://github.com/krizaka/krizaka-ui/commit/d0e43fd7defaba8be14d61c3b84799fec817dad5), [`96cc209`](https://github.com/krizaka/krizaka-ui/commit/96cc209e1089b58a4aa855e1622d7972e11e7f83), [`86eb46b`](https://github.com/krizaka/krizaka-ui/commit/86eb46b5de2fe74df388eaae5a2e8706e20a8e6d), [`097641a`](https://github.com/krizaka/krizaka-ui/commit/097641aa010f090e579d15e88a70e728be96a1df), [`bf3bfb8`](https://github.com/krizaka/krizaka-ui/commit/bf3bfb8a2aeb4e425c781949e5ba737fb534bb60)]:
  - @krizaka/ui@3.4.0
  - @krizaka/tokens@3.4.0

## 3.3.0

### Patch Changes

- Updated dependencies [[`990cfb9`](https://github.com/krizaka/krizaka-ui/commit/990cfb9bb36cad0aebb0258a9eb3b60a546a7799)]:
  - @krizaka/ui@3.3.0
  - @krizaka/tokens@3.3.0

## 3.2.0

### Patch Changes

- Updated dependencies [[`e414534`](https://github.com/krizaka/krizaka-ui/commit/e414534cb63dfe68be426f6646ba2f9454659be9)]:
  - @krizaka/ui@3.2.0
  - @krizaka/tokens@3.2.0

## 3.1.0

### Patch Changes

- Updated dependencies [[`3dca7b7`](https://github.com/krizaka/krizaka-ui/commit/3dca7b7d8e298fde5531506cc7c4dadfd64c85be), [`3dca7b7`](https://github.com/krizaka/krizaka-ui/commit/3dca7b7d8e298fde5531506cc7c4dadfd64c85be)]:
  - @krizaka/ui@3.1.0
  - @krizaka/tokens@3.1.0

## 3.0.0

### Patch Changes

- Updated dependencies [[`59aa124`](https://github.com/krizaka/krizaka-ui/commit/59aa124fb88ac3c4cf0ec8d82c3a242f9f260134)]:
  - @krizaka/ui@3.0.0
  - @krizaka/tokens@3.0.0

## 2.10.0

### Patch Changes

- Updated dependencies [[`05d097f`](https://github.com/krizaka/krizaka-ui/commit/05d097f1dde51092b9f86d54abede4fe0553cd11), [`dc6156f`](https://github.com/krizaka/krizaka-ui/commit/dc6156fcac67f6285b966c2a27d56af75fc8db10)]:
  - @krizaka/ui@2.10.0
  - @krizaka/tokens@2.10.0

## 2.9.0

### Patch Changes

- Updated dependencies [[`815e47e`](https://github.com/krizaka/krizaka-ui/commit/815e47e3f0e58232016c5449dfd8c5cce6893291), [`3336895`](https://github.com/krizaka/krizaka-ui/commit/33368951b781d41323e086e24d8548c8c2801a11), [`32bf2c4`](https://github.com/krizaka/krizaka-ui/commit/32bf2c45beb6960b23bdacf318cb71c4b55ee819)]:
  - @krizaka/ui@2.9.0
  - @krizaka/tokens@2.9.0

## 2.8.0

### Patch Changes

- Updated dependencies [[`afce4b2`](https://github.com/krizaka/krizaka-ui/commit/afce4b2ec14c42c7550fc911af7db46d2a5d8bb6)]:
  - @krizaka/tokens@2.8.0
  - @krizaka/ui@2.8.0

## 2.7.0

### Patch Changes

- Updated dependencies [[`f88a70d`](https://github.com/krizaka/krizaka-ui/commit/f88a70dcb01bf141eacc9a5192f351b5593ae8f9)]:
  - @krizaka/ui@2.7.0
  - @krizaka/tokens@2.7.0

## 2.6.0

### Patch Changes

- Updated dependencies [[`a1d60b7`](https://github.com/krizaka/krizaka-ui/commit/a1d60b7cf3999e44e2a15f3141a36890b3ead7f0), [`17bc58b`](https://github.com/krizaka/krizaka-ui/commit/17bc58ba6e84c79ff9d45cde656517c8e5680b97)]:
  - @krizaka/ui@2.6.0
  - @krizaka/tokens@2.6.0

## 2.5.0

### Minor Changes

- [#76](https://github.com/krizaka/krizaka-ui/pull/76) [`62906f4`](https://github.com/krizaka/krizaka-ui/commit/62906f4cc2a56675499253d139df2921123cdd6e) Thanks [@oussamaABID](https://github.com/oussamaABID)! - **The Krizaka material — tokens and utilities (BRAND.md §6, "Surfaces & materials", and §6.1, "the griffe").** Light
  comes from above: what you press rises, what you fill sinks, what floats is glass, only what acts glows.
  
  - `@krizaka/tokens`: new roles in `material.tokens.json` — `--kz-surface-sheen`, `--kz-fill-shade`, `--kz-edge-light`,
    `--kz-edge-on-fill`, `--kz-edge-well`, `--kz-glass-bg` / `-border` / `-blur`, `--kz-ring-width` / `-offset` / `-halo`,
    `--kz-control-sm|md|lg|field` (tightened under `[data-density="compact"]`), the griffe `--kz-cut-shape` (`bevel`) and
    `--kz-cut-size`; the ink-tinted multi-layer shadows `--kz-shadow-raised|floating|overlay`; the status tints
    `--kz-success-soft|warning-soft|danger-soft`; `--kz-radius-xs` and `--kz-radius-2xl`; `--kz-ease-spring` and
    `--kz-duration-instant|fast|base` — **0 ms under `prefers-reduced-motion`** (a generated block). Native: the new colour
    roles in `themes.*`, `radius.xs` / `radius["2xl"]`, `motion.spring` and `motion.duration`, `shadows.<theme>` as React
    Native `boxShadow` strings, `cut.size`. Contrast tests: text on glass over anything the page shows, text on the status
    tints, on-accent down to the shaded bottom of a fill in every brand and both themes.
  - `@krizaka/tailwind`: `bg-sheen`, `bg-fill-shade`, `bg-halo`, `glass` (+ `bg-glass`, `border-glass-border`),
    `shadow-raised|floating|overlay`, `shadow-glow(-lg)` (the brand's glow, composed where used), `inset-shadow-edge`,
    `inset-shadow-edge-fill`, `inset-shadow-well`, `focus-ring` / `focus-ring-inset` (the signature focus ring),
    `node` / `node-lit`, `ease-spring`, `bg-*-soft`. (`--kz-radius-xs` and `--kz-radius-2xl` are tokens, not mapped: Tailwind's own `rounded-xs` / `rounded-2xl` keep their sizes.)
  - `@krizaka/ui/native`: `Theme`, `Radius` and `Motion` follow the new roles; `useTheme().motion.duration` is 0 ms when
    the system reduces motion.
  
  Nothing changes visually yet: the primitives adopt the material in the next release.

### Patch Changes

- Updated dependencies [[`62906f4`](https://github.com/krizaka/krizaka-ui/commit/62906f4cc2a56675499253d139df2921123cdd6e)]:
  - @krizaka/tokens@2.5.0
  - @krizaka/ui@2.5.0

## 2.4.0

### Minor Changes

- [#66](https://github.com/krizaka/krizaka-ui/pull/66) [`1ebdb61`](https://github.com/krizaka/krizaka-ui/commit/1ebdb61ce394a3e584dce40c5740b3193da8ea5e) Thanks [@oussamaABID](https://github.com/oussamaABID)! - The Krizaka typography in the tokens. `--kz-font-sans` is Inter, `--kz-font-display` Plus Jakarta Sans (no longer an
  alias of sans), `--kz-font-mono` JetBrains Mono — each followed by its metric-matched fallback of `@krizaka/fonts` —
  and `--kz-font-text` aliases sans. The type scale `--kz-type-<step>-{size,line-height,weight,tracking}` (display-2xl …
  display-sm, title-lg, title-md, body-lg/md/sm, caption, overline, mono-md, mono-sm), exported as `typeScale` (index: CSS;
  native: dp, with the role of each step). `@krizaka/tailwind`: `font-text` and `text-<step>` (size, line height, weight
  and tracking together: `font-display text-display-xl`). Products that override `--kz-font-*` keep their faces.

### Patch Changes

- Updated dependencies [[`e4c3dc4`](https://github.com/krizaka/krizaka-ui/commit/e4c3dc42045edff501a493f5d1fd93b1e327e0b7), [`1ebdb61`](https://github.com/krizaka/krizaka-ui/commit/1ebdb61ce394a3e584dce40c5740b3193da8ea5e)]:
  - @krizaka/ui@2.4.0
  - @krizaka/tokens@2.4.0

## 2.3.0

### Minor Changes

- [#65](https://github.com/krizaka/krizaka-ui/pull/65) [`f14a096`](https://github.com/krizaka/krizaka-ui/commit/f14a096eb668f010e975df9617a941cc77fe3b36) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Signature components and next-level feedback (DS2, wave W1 of [#49](https://github.com/krizaka/krizaka-ui/issues/49)) — additions only, the 2.x API is unchanged:
  
  - **New entries.** `./iso` (the isometric kit: `IsoHub` from data, `IsoScene`, `IsoPrism`, `IsoStack`, `IsoDome`, `IsoTile`, `IsoLink`, `IsoNode`, `IsoLabel` — server-rendered SVG, no client JavaScript), `./nav-bar` (floating bar that tightens on scroll, one light gliding between items, accessible menus, mobile panel), `./loader` (`Loader`: delay, minimum duration, ETA, drawn and announced endings; `LoadingRegion`: content ⇄ skeleton hand-over; `useDelayedWait`), `./number-ticker`, `./glow-card`, `./marquee`, `./stepper`, `./meter`, `./chip-link` (a filter that is a link, server-safe `chipVariants`, [#45](https://github.com/krizaka/krizaka-ui/issues/45)) and `./motion` (`MotionObserver`, `RotatingWord`).
  - **Motion ([#41](https://github.com/krizaka/krizaka-ui/issues/41)).** `MotionObserver` pauses what is off screen (`data-offscreen`), lets the first screen settle (`html[data-motion]`), drives `[data-kz-magnetic]`; `RotatingWord` keeps the width of its longest word (no layout shift); `[data-reveal="soft"]`; icon nodes light up and arrows lean in links and buttons.
  - **Button.** `shape="cut"` (45° corners), `loading` draws the Krizaka loader glyph (`indicator={false}` to keep your own), `progress`, `status` success·error (drawn, a ring opens, an error shakes once), `announce`, `shimmer`, `magnetic`; `IconButton` swaps its icon for the glyph.
  - **Feedback.** `Spinner` is the Krizaka glyph (a hexagon traced by light around a node) and takes a `value`; `LoaderGlyph` exported. `Progress`: `showLabel`, `eta`, `buffer`, `segments`, `status` paused·error. `Skeleton`: one brand reflection across the page, `SkeletonText`, `SkeletonShape` (the real component as its own skeleton). `Toast`: a hairline counts the time left (paused on hover), `undoToast`, `progressToast`, `groupedToast`.
  - **Tabs** glide one light to the active tab in every variant. **Dialog** `placement="left"` ([#43](https://github.com/krizaka/krizaka-ui/issues/43)), drawers slide from their edge.
  - Visual changes (new screenshots): Spinner, Button loading, Skeleton, Tabs, the side dialog's entrance.

### Patch Changes

- Updated dependencies [[`f14a096`](https://github.com/krizaka/krizaka-ui/commit/f14a096eb668f010e975df9617a941cc77fe3b36)]:
  - @krizaka/ui@2.3.0
  - @krizaka/tokens@2.3.0

## 2.2.0

### Patch Changes

- Updated dependencies [[`430dc6d`](https://github.com/krizaka/krizaka-ui/commit/430dc6dacf233e8c9f754d4e5ccc1ab8cbac23ce)]:
  - @krizaka/ui@2.2.0
  - @krizaka/tokens@2.2.0

## 2.1.0

### Patch Changes

- Updated dependencies [[`248927c`](https://github.com/krizaka/krizaka-ui/commit/248927c06c4c2735bca2e3f5fabe54e140d91913)]:
  - @krizaka/tokens@2.1.0
  - @krizaka/ui@2.1.0

## 2.0.0

### Major Changes

- [#39](https://github.com/krizaka/krizaka-ui/pull/39) [`561300f`](https://github.com/krizaka/krizaka-ui/commit/561300f9c6b9d7c03181cf4769df94608f5bf8cb) Thanks [@oussamaABID](https://github.com/oussamaABID)! - **@krizaka/ui 2.0.0 — stable.** The primitives layer the products were missing, on one token vocabulary. `@krizaka/tokens`
  and `@krizaka/tailwind` ship with it at **2.0.0**: they form one `fixed` group with `@krizaka/ui` (one version for the
  foundations and the primitives), so they skip 1.x.
  
  Migrating from `@krizaka/ui` 1.x:
  
  - **Nothing changes for the marks and the motion signature**: `KrizakaLogo`, `OrazakaLogo`, a retired export,
    `ProductLogo`, the `/native` marks and `motion.css` keep their names and props.
  - **New: the primitives**, one entry each (`@krizaka/ui/button`, `/card`, `/dialog`, `/toast`, `/tabs`, `/command`,
    `/countdown`…), their React Native parity in `@krizaka/ui/native`, and the registry (`@krizaka/ui/registry/*`) that
    krizaka.com/docs/ui renders.
  - **Peers**: React 19 (`react`, `react-dom` ≥ 19 recommended — 18 still resolves), Tailwind CSS ^4.1 with
    `@krizaka/tailwind` 2 (`@import "tailwindcss"; @import "@krizaka/tailwind";`), React Native ≥ 0.76 and
    react-native-svg ≥ 15 for `/native`.
  - **Theme**: one mechanism (`html.light`, the `--kz-*` tokens); a product's identity is a brand theme
    (`@krizaka/tokens/brands/<id>.css`), never a fork.
  
  The support policy (N and N-1, 6 months, deprecation with a codemod) is in `SUPPORT.md`.

### Minor Changes

- [#39](https://github.com/krizaka/krizaka-ui/pull/39) [`561300f`](https://github.com/krizaka/krizaka-ui/commit/561300f9c6b9d7c03181cf4769df94608f5bf8cb) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Status colours that read as text, and a section gradient that ends on the page.
  
  - **`--kz-success-text`, `--kz-warning-text`, `--kz-danger-text`, `--kz-info-text`** (native: `successText`…): the
    statuses as small text, ≥ 4.5:1 on every surface in both themes (tested) — the fills stay for dots, borders and
    icons (`danger` was 3.6:1 in light). Preset utilities `text-fg-success`, `text-fg-warning`, `text-fg-danger`,
    `text-fg-info`; `info-text` is a brand role. Used by `Countdown` (urgent), `Field.Error`, the danger
    `DropdownMenu.Item` and the native `Txt` tones `success`/`warning`/`danger`.
  - **`--kz-brand-gradient-to` is an alias of `--kz-surface-0`** (krizaka/krizaka-ui#38), in `tokens.css` and every
    brand file: an app that changes its page surface no longer gets a line under each `SectionBackdrop`. The resolved
    values (`values`, `brands`, `/native`) are unchanged.

- [#33](https://github.com/krizaka/krizaka-ui/pull/33) [`07eb219`](https://github.com/krizaka/krizaka-ui/commit/07eb2192da82fddd7525dc1dd382b262f9cbdc8b) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Brand themes: one colour per Krizaka brand. a retired export (a product's
  identity, dark and light, imported after the tokens), `brands/scoped.css` (`.brand-<id>` classes for pages that show
  several brands), `brands` in the web and native modules (`<ThemeProvider overrides={brands.orazaka}>`). Orazaka is
  orange (from its mark: `hsl(26 92% 55%)` dark under near-black text, `#b45309` light under white), a former product velvet →
  magenta, Krizaka ink + blue (the platform default). New roles: `--kz-accent-text` (the accent as text, ≥ 4.5:1 on
  every surface; `text-fg-accent`) and the section gradient `--kz-brand-gradient-{from,via,to}`
  (`from-brand-from via-brand-via to-brand-to`), every pair tested at WCAG AA in both themes. `BRAND.md` documents the
  brand system: colours, marks, icons and the visual language of pages.

### Patch Changes

- Updated dependencies [[`561300f`](https://github.com/krizaka/krizaka-ui/commit/561300f9c6b9d7c03181cf4769df94608f5bf8cb), [`561300f`](https://github.com/krizaka/krizaka-ui/commit/561300f9c6b9d7c03181cf4769df94608f5bf8cb), [`561300f`](https://github.com/krizaka/krizaka-ui/commit/561300f9c6b9d7c03181cf4769df94608f5bf8cb), [`07eb219`](https://github.com/krizaka/krizaka-ui/commit/07eb2192da82fddd7525dc1dd382b262f9cbdc8b), [`2c0c91f`](https://github.com/krizaka/krizaka-ui/commit/2c0c91f14e890d8c9485c61d89e9b1bb840f4aab), [`07eb219`](https://github.com/krizaka/krizaka-ui/commit/07eb2192da82fddd7525dc1dd382b262f9cbdc8b), [`7de0337`](https://github.com/krizaka/krizaka-ui/commit/7de0337830983f4f2e1794d0a2cad1c77a77bda0), [`5167bcb`](https://github.com/krizaka/krizaka-ui/commit/5167bcbb4857022b1e9562a10f17bc58e8691301), [`2c0c91f`](https://github.com/krizaka/krizaka-ui/commit/2c0c91f14e890d8c9485c61d89e9b1bb840f4aab), [`c612967`](https://github.com/krizaka/krizaka-ui/commit/c612967ca62df35017c701aeeaba4b062e313318), [`f5bf3c5`](https://github.com/krizaka/krizaka-ui/commit/f5bf3c5622d5c3d7068ba011b29b64b61dfb059f), [`8147bb6`](https://github.com/krizaka/krizaka-ui/commit/8147bb658fa2841f53e81230d216d6882a182e4b)]:
  - @krizaka/tokens@2.0.0
  - @krizaka/ui@2.0.0

## 2.0.0-beta.6

### Patch Changes

- Updated dependencies [[`5167bcb`](https://github.com/krizaka/krizaka-ui/commit/5167bcbb4857022b1e9562a10f17bc58e8691301)]:
  - @krizaka/ui@2.0.0-beta.6
  - @krizaka/tokens@2.0.0-beta.6

## 2.0.0-beta.5

### Minor Changes

- [#33](https://github.com/krizaka/krizaka-ui/pull/33) [`07eb219`](https://github.com/krizaka/krizaka-ui/commit/07eb2192da82fddd7525dc1dd382b262f9cbdc8b) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Brand themes: one colour per Krizaka brand. a retired export (a product's
  identity, dark and light, imported after the tokens), `brands/scoped.css` (`.brand-<id>` classes for pages that show
  several brands), `brands` in the web and native modules (`<ThemeProvider overrides={brands.orazaka}>`). Orazaka is
  orange (from its mark: `hsl(26 92% 55%)` dark under near-black text, `#b45309` light under white), a former product velvet →
  magenta, Krizaka ink + blue (the platform default). New roles: `--kz-accent-text` (the accent as text, ≥ 4.5:1 on
  every surface; `text-fg-accent`) and the section gradient `--kz-brand-gradient-{from,via,to}`
  (`from-brand-from via-brand-via to-brand-to`), every pair tested at WCAG AA in both themes. `BRAND.md` documents the
  brand system: colours, marks, icons and the visual language of pages.

### Patch Changes

- Updated dependencies [[`07eb219`](https://github.com/krizaka/krizaka-ui/commit/07eb2192da82fddd7525dc1dd382b262f9cbdc8b), [`07eb219`](https://github.com/krizaka/krizaka-ui/commit/07eb2192da82fddd7525dc1dd382b262f9cbdc8b)]:
  - @krizaka/tokens@2.0.0-beta.5
  - @krizaka/ui@2.0.0-beta.5

## 2.0.0-beta.4

### Patch Changes

- Updated dependencies [[`c612967`](https://github.com/krizaka/krizaka-ui/commit/c612967ca62df35017c701aeeaba4b062e313318)]:
  - @krizaka/ui@2.0.0-beta.4
  - @krizaka/tokens@2.0.0-beta.4

## 2.0.0-beta.3

### Patch Changes

- Updated dependencies [[`8147bb6`](https://github.com/krizaka/krizaka-ui/commit/8147bb658fa2841f53e81230d216d6882a182e4b)]:
  - @krizaka/ui@2.0.0-beta.3
  - @krizaka/tokens@2.0.0-beta.3

## 2.0.0-beta.2

### Patch Changes

- Updated dependencies [[`2c0c91f`](https://github.com/krizaka/krizaka-ui/commit/2c0c91f14e890d8c9485c61d89e9b1bb840f4aab), [`2c0c91f`](https://github.com/krizaka/krizaka-ui/commit/2c0c91f14e890d8c9485c61d89e9b1bb840f4aab)]:
  - @krizaka/tokens@2.0.0-beta.2
  - @krizaka/ui@2.0.0-beta.2

## 2.0.0-beta.1

### Patch Changes

- Updated dependencies [[`7de0337`](https://github.com/krizaka/krizaka-ui/commit/7de0337830983f4f2e1794d0a2cad1c77a77bda0)]:
  - @krizaka/ui@2.0.0-beta.1
  - @krizaka/tokens@2.0.0-beta.1

## 2.0.0-beta.0

### Patch Changes

- Updated dependencies [[`f5bf3c5`](https://github.com/krizaka/krizaka-ui/commit/f5bf3c5622d5c3d7068ba011b29b64b61dfb059f)]:
  - @krizaka/ui@2.0.0-beta.0
  - @krizaka/tokens@2.0.0-beta.0

## 1.3.0

### Patch Changes

- Updated dependencies [[`559b9b7`](https://github.com/krizaka/krizaka-ui/commit/559b9b70478e3e42c98f6dd220515d477d3f0b78)]:
  - @krizaka/ui@1.3.0
  - @krizaka/tokens@1.3.0

## 1.2.0

### Minor Changes

- [#5](https://github.com/krizaka/krizaka-ui/pull/5) [`dae54c9`](https://github.com/krizaka/krizaka-ui/commit/dae54c96626ad15cf3c55ec9129c3011358a230d) Thanks [@oussamaABID](https://github.com/oussamaABID)! - @krizaka/tailwind: initial release — the Tailwind CSS v4 preset. `@import "@krizaka/tailwind"` brings the `--kz-*`
  tokens and the motion signature, maps every role to utilities with `@theme inline` (`bg-surface-1`, `text-fg-secondary`,
  `border-border-default`, `text-accent`, `rounded-xl`, `shadow-md`, `ease-kz`…), declares the illustration-only
  `light:` / `dark:` variants and makes `--kz-ease` the default transition easing.

### Patch Changes

- Updated dependencies [[`a46f9d4`](https://github.com/krizaka/krizaka-ui/commit/a46f9d423f1c151f37a10237f8cd5a27a25466ba), [`dae54c9`](https://github.com/krizaka/krizaka-ui/commit/dae54c96626ad15cf3c55ec9129c3011358a230d), [`adc494b`](https://github.com/krizaka/krizaka-ui/commit/adc494b9d1e0d7469e696ffe463e83f54bcbdde5)]:
  - @krizaka/ui@1.2.0
  - @krizaka/tokens@1.2.0
