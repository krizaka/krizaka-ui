# @krizaka/email

## 1.3.0

### Minor Changes

- [#1263](https://github.com/krizaka/krizaka-ui/pull/1263) [`19f3efd`](https://github.com/krizaka/krizaka-ui/commit/19f3efd22fe79d33ea7fbd03a667f18e69adf3d5) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - `waitlistConfirm`: the « confirm your address » email of a product's waiting list, in the product's name (`brand`), in French and English. It shares its body with `newsletterConfirm`, whose output does not change.

## 1.2.3

### Patch Changes

- [#1076](https://github.com/krizaka/krizaka-ui/pull/1076) [`af9acfd`](https://github.com/krizaka/krizaka-ui/commit/af9acfdb3b28875694982c8384c1962edc8bef39) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Internal cleanup: no `void` operator in the in-memory delivery log, suppression list, idempotency store and the subscribe callbacks (Sonar S3735). No behaviour change.

## 1.2.2

### Patch Changes

- [#1052](https://github.com/krizaka/krizaka-ui/pull/1052) [`e89a078`](https://github.com/krizaka/krizaka-ui/commit/e89a0780b0941f92f2cac610c039319a8eec01cb) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - The email themes know Kridoc (generated from its brand in @krizaka/tokens), and `@krizaka/email` declares `@krizaka/tokens`, so a brand change runs its tests.

## 1.2.1

### Patch Changes

- [#1031](https://github.com/krizaka/krizaka-ui/pull/1031) [`aab3ac6`](https://github.com/krizaka/krizaka-ui/commit/aab3ac6af65fb3613f2bf551ff5292246b1c1c58) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Mechanical SonarCloud cleanup, no behaviour change: component props are typed `Readonly<…>` (S6759, enforced by the new ast-grep rule `props-readonly`), plus `globalThis`, `replaceAll`, `.at()`, `Number.*` and `export … from` where the unicorn rules ask for them.
- Updated dependencies [[`aab3ac6`](https://github.com/krizaka/krizaka-ui/commit/aab3ac6af65fb3613f2bf551ff5292246b1c1c58)]:
  - @krizaka/i18n@0.2.8

## 1.2.0

### Minor Changes

- [#997](https://github.com/krizaka/krizaka-ui/pull/997) [`0cd706d`](https://github.com/krizaka/krizaka-ui/commit/0cd706db24672bbfb17844929865daed6743ca11) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - feat(email): two generic templates, `verificationCode` (a 6-digit one-time code with its life in minutes and an optional purpose) and `notification` (a title, a line and an optional https action the caller words), both transactional, FR/EN, branded, dark mode, with a plain-text part. Products stop designing these mails themselves (ADR-033).

## 1.1.0

### Minor Changes

- [#996](https://github.com/krizaka/krizaka-ui/pull/996) [`2541975`](https://github.com/krizaka/krizaka-ui/commit/25419759422e0570326592259221bd6846bae77e) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - New `signupInvitation` template (transactional): an invitation to create an account from a product, with an `inviteUrl` (https), a link lifetime in `days` (1–30), an optional one-line `allowance`, FR/EN words and the brand themes.

## 1.0.0

### Major Changes

- [#966](https://github.com/krizaka/krizaka-ui/pull/966) [`d536d8e`](https://github.com/krizaka/krizaka-ui/commit/d536d8e39f60dbf389ff09c582a7d54ab4db8031) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - The commercial names replace the code names everywhere (2026-11-06, krizaka-internal#2664): no code name is published any more.
  
  - `@krizaka/tokens`: the brand themes are `sovkora`, `verikora` and `folioviv` — `@krizaka/tokens/brands/sovkora.css` (was `orazaka.css`), `verikora.css` (`yomizaka.css`), `folioviv.css` (`akinaza.css`); the scope classes are `.brand-sovkora`, `.brand-verikora`, `.brand-folioviv`; the keys of `brands`, `marks` and the native themes follow.
  - `@krizaka/ui`: `SovkoraLogo`, `VerikoraLogo`, `FoliovivLogo` (and the native `SovkoraMark`, `VerikoraMark`, `FoliovivMark`) are the marks — `OrazakaLogo`, `YomizakaLogo`, `AkinazaLogo` and their native twins are gone; `ProductLogo`, `ProductLockup`, `BrandId`, `MarkId`, `SiteId` and the family sites take `sovkora | verikora | folioviv | kridoc`. `CodeNameLine` and the `codeName` prop of `ProductLockup` are removed: a screen never shows a code name. `ActivityFeed` takes `now` from the host (required): the feed never reads the clock, its time moves a minute every minute from `now` while `ticking`.
  - `@krizaka/charts`: `BrandId` is `"krizaka" | "sovkora"` (the palette was `orazaka`). `CreditUsage` draws the run-out date only when the host passes `now` (it no longer reads the clock).
  - `@krizaka/email`: the themes are `sovkora`, `verikora`, `folioviv` (`getTheme("sovkora")`); the logos are read under `brand/<id>/` on the CDN.

## 0.5.0

### Minor Changes

- [#924](https://github.com/krizaka/krizaka-ui/pull/924) [`c7855d8`](https://github.com/krizaka/krizaka-ui/commit/c7855d88f52ef969413c8082c6c222244f375637) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - New `bookingReceipt` template (krizaka-internal#1910): the e-mail of a confirmed booking - business, service, when, who, where, the price line as the screen shows it (taxes included), the cancellation rule for that visit, and a button to the booking. EN/FR, branded.

## 0.4.0

### Minor Changes

- [#856](https://github.com/krizaka/krizaka-ui/pull/856) [`7072887`](https://github.com/krizaka/krizaka-ui/commit/7072887e009582863469a80428d77e39ee181777) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Four products left the organisation (krizaka/.github#413): their brands, marks, sites, avatars and chart palettes are removed. The family is Krizaka, Orazaka, Yomizaka and Akinaza. Removed: the brand themes and `brands/<id>.css` of the four, their web and native marks (`ProductLogo` and `ProductMark` take the four remaining ids), their entries in `SiteId`, `SiteMark`, `DefaultAvatarBrand`, the charts' `BrandId` and the email brands. The marks are parked in krizaka-lab.

## 0.3.0

### Minor Changes

- [#792](https://github.com/krizaka/krizaka-ui/pull/792) [`52d69f0`](https://github.com/krizaka/krizaka-ui/commit/52d69f057aa790d3c0583ddaeda7715662fb35c2) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - New `shareLink` template (EN/FR): a person shares a read-only link (sender name, link, expiry date, optional escaped note) and never the shared content. Wears the brand's tokens, so a product such as Yomizaka or Akinaza reuses it.

## 0.2.0

### Minor Changes

- [#735](https://github.com/krizaka/krizaka-ui/pull/735) [`8694d93`](https://github.com/krizaka/krizaka-ui/commit/8694d93088111feae412c77089d2cbb7a303c616) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Three account templates, in English and French: `confirmEmail` (a new account's address), `passwordReset` and `emailChange` (the link to the new address). Yomizaka sends them through `sendEmail` instead of a hand-written text (yomizaka#48).

## 0.1.2

### Patch Changes

- [#714](https://github.com/krizaka/krizaka-ui/pull/714) [`972f53c`](https://github.com/krizaka/krizaka-ui/commit/972f53c41f865139041c5df510e1c18a6bc72967) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Paused products (2026-10-25): the former products leave the family. The family switcher and the
  footer (`sites`) list only Krizaka, Orazaka, Yomizaka and Akinaza; `siteById` still finds a paused site (`pausedSites`), so
  a page that names one as `current` keeps rendering. Nothing published is removed: their marks (retired exports, the native `*Mark`s, their `ProductLogo` / `ProductMark` ids — the new
  `PausedBrandId`, `PausedSiteId`), their brand themes (a retired export
  and the `.brand-*` scopes, now headed DEPRECATED), the charts' a retired export palette and the email themes stay, marked
  `@deprecated`, and are removed in the next major. The examples, metas and docs speak of the products in focus only.

## 0.1.1

### Patch Changes

- [#396](https://github.com/krizaka/krizaka-ui/pull/396) [`91d044f`](https://github.com/krizaka/krizaka-ui/commit/91d044f157d2b60e06a77913c4782c90f102a840) Thanks [@oussamaABID](https://github.com/oussamaABID)! - **A steel blue, one button shape, a quiet hover** (krizaka-ui#393, ADR-003).
  
  - **Tokens.** The Krizaka accent is a steel blue, hue 208 — the exact complement of the Orazaka orange — at ≤ 60 % saturation, instead of the electric `#196df5`: `accent` `hsl(208 46% 45%)` / light `hsl(208 54% 36%)`, `accent-text` `hsl(206 58% 72%)` / `hsl(208 54% 33%)`, a slate section gradient, and every product's `info` on the same steel. AA tested in both themes. The Krizaka mark follows (`marks.krizaka`). The products' colours do not change.
  - **Button.** One shape: an 8 px radius (`--kz-radius-sm`, the radius of a field), `pill` on demand. `shape="cut"` is a deprecated alias of it (a warning in development); `shimmer` and `magnetic` are deprecated no-ops.
  - **The quiet hover.** A hover changes a colour, never a position: the cards of the blocks (LinkCard, ArgumentCard, CardGrid), Card `interactive`, ServiceCard and GlowCard step their surface and hairline in 150 ms, with a 2 px focus ring. No lift, no zoom, no light following the pointer. `PointerLight`/`usePointerLight`, `CardGrid light`/`hover`, `LinkCard hover`, `ArgumentCard hover` and `GlowCard glow="spotlight"` are deprecated no-ops; GlowCard's ring is still; MotionObserver no longer follows the pointer. The examples `link-card/hover-light` and `argument-card/hover-light` are removed.

## 0.1.0

### Minor Changes

- [#301](https://github.com/krizaka/krizaka-ui/pull/301) [`94c7726`](https://github.com/krizaka/krizaka-ui/commit/94c77268c0e5b58cb0a7b37db36cb01ef54b0b24) Thanks [@oussamaABID](https://github.com/oussamaABID)! - New package `@krizaka/email` — one branded, bilingual email system for every Krizaka app. Ten typed templates (newsletter confirm / welcome / new post / unsubscribed, contact auto-reply and team notification, sign-in link, comment reply, account deletion, data export) on React Email: email-safe HTML, a plain-text part always generated, dark mode (`prefers-color-scheme` and Outlook.com), one 600 px column, one theme per product brand generated from `@krizaka/tokens`. `sendEmail()` adds `List-Unsubscribe` / `List-Unsubscribe-Post`, idempotency keys, a delivery log and a suppression list; `handleMailgunWebhook()` feeds the suppression list from bounces and complaints. An ast-grep rule (`no-hand-written-email`) refuses hand-written HTML emails in apps.
