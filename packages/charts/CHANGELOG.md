# @krizaka/charts

## 1.1.1

### Patch Changes

- [#1236](https://github.com/krizaka/krizaka-ui/pull/1236) [`4f28467`](https://github.com/krizaka/krizaka-ui/commit/4f284676bd9dfbd6b8e37469c306ab6aa640d728) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - What follows the screen reads what is on screen now: an `IntersectionObserver` may give several entries of one element in one call, oldest first, and several components read the first one. A film (`PausableLoop`, `VideoPlayer`, `MediaCarousel`) or a recording stayed stopped while the reader looked at it. `NumberTicker`, `DepthField`, `Route`, `TerminalReplay`, `StepShowcase`, `Flock`, `MediaGallery`, `StickyAction` and `Toc` read the last entry too, as do the turning globe of `@krizaka/charts` and `ClipPlayer` of `@krizaka/sovkora-design-system`.
  
  A film whose files change while it runs (the theme changes) goes on in the new take: `PausableLoop`, `MediaCarousel` and `StepShowcase` left the new `<video>` stopped.
- Updated dependencies [[`3e2ec54`](https://github.com/krizaka/krizaka-ui/commit/3e2ec5496f5302d00bb4a4e83006c98595032eb1), [`b58e143`](https://github.com/krizaka/krizaka-ui/commit/b58e143fc6c6e48cb1a98898a282a17ac5c0323d), [`4f28467`](https://github.com/krizaka/krizaka-ui/commit/4f284676bd9dfbd6b8e37469c306ab6aa640d728), [`5487f5f`](https://github.com/krizaka/krizaka-ui/commit/5487f5f44dec662af54936cf80137a55b0a6be80), [`336fff2`](https://github.com/krizaka/krizaka-ui/commit/336fff26003879ca573bb3dacce7353c9eba8a05)]:
  - @krizaka/ui@5.16.0

## 1.1.0

### Minor Changes

- [#1176](https://github.com/krizaka/krizaka-ui/pull/1176) [`6502b85`](https://github.com/krizaka/krizaka-ui/commit/6502b8556c0567f6cadae5387e15ca2184d7874c) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - A chart draws under a `style-src 'self'` content security policy. The charts' stylesheet now also ships as a file, `@krizaka/charts/charts.css`, built from the same CSS the charts render inline, and `ChartsProvider` takes `styles="inline" | "external"`. With `external`, no chart, card or KPI renders a `<style>` element: import the file once instead. The default stays `inline`: an app that changes nothing renders as before. The package now declares `sideEffects: ["*.css"]`, so a bundler keeps the stylesheet import. `external` is for client-rendered pages: server-rendered HTML still carries the charts' `style=""` attributes.

## 1.0.3

### Patch Changes

- Updated dependencies [[`823c2a5`](https://github.com/krizaka/krizaka-ui/commit/823c2a5b3c957fa105963d879dffac5c68878175), [`ced1eb8`](https://github.com/krizaka/krizaka-ui/commit/ced1eb87ddf4acf899820900670f470ed2ee9b1f), [`7d98989`](https://github.com/krizaka/krizaka-ui/commit/7d98989a05efeb8bde6c5ec733cc74518bc0731e)]:
  - @krizaka/ui@5.0.0

## 1.0.2

### Patch Changes

- [#1057](https://github.com/krizaka/krizaka-ui/pull/1057) [`a95c742`](https://github.com/krizaka/krizaka-ui/commit/a95c74215c6f08e76f3aa3bfec39f2ca44aae64f) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Internal: nested ternaries replaced by named functions and lookups (Sonar S3358); behaviour unchanged.
- Updated dependencies [[`e682e5d`](https://github.com/krizaka/krizaka-ui/commit/e682e5d9f3a0ed111890537f68d6dd295450622b), [`8fd9894`](https://github.com/krizaka/krizaka-ui/commit/8fd989450807f9f07e682789e928abfaa2ec249d)]:
  - @krizaka/ui@4.14.0

## 1.0.1

### Patch Changes

- [#1031](https://github.com/krizaka/krizaka-ui/pull/1031) [`aab3ac6`](https://github.com/krizaka/krizaka-ui/commit/aab3ac6af65fb3613f2bf551ff5292246b1c1c58) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Mechanical SonarCloud cleanup, no behaviour change: component props are typed `Readonly<…>` (S6759, enforced by the new ast-grep rule `props-readonly`), plus `globalThis`, `replaceAll`, `.at()`, `Number.*` and `export … from` where the unicorn rules ask for them.
- Updated dependencies [[`aab3ac6`](https://github.com/krizaka/krizaka-ui/commit/aab3ac6af65fb3613f2bf551ff5292246b1c1c58)]:
  - @krizaka/ui@4.7.1

## 1.0.0

### Major Changes

- [#966](https://github.com/krizaka/krizaka-ui/pull/966) [`d536d8e`](https://github.com/krizaka/krizaka-ui/commit/d536d8e39f60dbf389ff09c582a7d54ab4db8031) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - The commercial names replace the code names everywhere (2026-11-06, krizaka-internal#2664): no code name is published any more.
  
  - `@krizaka/tokens`: the brand themes are `sovkora`, `verikora` and `folioviv` — `@krizaka/tokens/brands/sovkora.css` (was `orazaka.css`), `verikora.css` (`yomizaka.css`), `folioviv.css` (`akinaza.css`); the scope classes are `.brand-sovkora`, `.brand-verikora`, `.brand-folioviv`; the keys of `brands`, `marks` and the native themes follow.
  - `@krizaka/ui`: `SovkoraLogo`, `VerikoraLogo`, `FoliovivLogo` (and the native `SovkoraMark`, `VerikoraMark`, `FoliovivMark`) are the marks — `OrazakaLogo`, `YomizakaLogo`, `AkinazaLogo` and their native twins are gone; `ProductLogo`, `ProductLockup`, `BrandId`, `MarkId`, `SiteId` and the family sites take `sovkora | verikora | folioviv | kridoc`. `CodeNameLine` and the `codeName` prop of `ProductLockup` are removed: a screen never shows a code name. `ActivityFeed` takes `now` from the host (required): the feed never reads the clock, its time moves a minute every minute from `now` while `ticking`.
  - `@krizaka/charts`: `BrandId` is `"krizaka" | "sovkora"` (the palette was `orazaka`). `CreditUsage` draws the run-out date only when the host passes `now` (it no longer reads the clock).
  - `@krizaka/email`: the themes are `sovkora`, `verikora`, `folioviv` (`getTheme("sovkora")`); the logos are read under `brand/<id>/` on the CDN.

### Patch Changes

- Updated dependencies [[`d536d8e`](https://github.com/krizaka/krizaka-ui/commit/d536d8e39f60dbf389ff09c582a7d54ab4db8031), [`feed5f2`](https://github.com/krizaka/krizaka-ui/commit/feed5f285eb3a3e25ce9e003d85d400c831502be)]:
  - @krizaka/ui@4.0.0

## 0.8.0

### Minor Changes

- [#856](https://github.com/krizaka/krizaka-ui/pull/856) [`7072887`](https://github.com/krizaka/krizaka-ui/commit/7072887e009582863469a80428d77e39ee181777) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Four products left the organisation (krizaka/.github#413): their brands, marks, sites, avatars and chart palettes are removed. The family is Krizaka, Orazaka, Yomizaka and Akinaza. Removed: the brand themes and `brands/<id>.css` of the four, their web and native marks (`ProductLogo` and `ProductMark` take the four remaining ids), their entries in `SiteId`, `SiteMark`, `DefaultAvatarBrand`, the charts' `BrandId` and the email brands. The marks are parked in krizaka-lab.

### Patch Changes

- Updated dependencies [[`7072887`](https://github.com/krizaka/krizaka-ui/commit/7072887e009582863469a80428d77e39ee181777), [`4831379`](https://github.com/krizaka/krizaka-ui/commit/483137931106b7a5c8a78927ec24041f4b830588), [`d8ae175`](https://github.com/krizaka/krizaka-ui/commit/d8ae1755e2774b0e929f2dfeb34b224608e607b2), [`4831379`](https://github.com/krizaka/krizaka-ui/commit/483137931106b7a5c8a78927ec24041f4b830588)]:
  - @krizaka/ui@3.74.0

## 0.7.1

### Patch Changes

- [#781](https://github.com/krizaka/krizaka-ui/pull/781) [`209618f`](https://github.com/krizaka/krizaka-ui/commit/209618fc4e32e620ae426b0598f1f7889ba7a1d9) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Fix 37 SonarCloud bugs in the published packages (comparators, regular expressions, number parsing). No API change. @krizaka/tokens and @krizaka/tailwind follow @krizaka/ui (fixed group).
- Updated dependencies [[`209618f`](https://github.com/krizaka/krizaka-ui/commit/209618fc4e32e620ae426b0598f1f7889ba7a1d9)]:
  - @krizaka/ui@3.67.1

## 0.7.0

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
  - @krizaka/intl@0.4.1

## 0.6.2

### Patch Changes

- Updated dependencies [[`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`ba195fb`](https://github.com/krizaka/krizaka-ui/commit/ba195fb1d4ec5458803777bf62abfd77ba5aa827), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`8a65333`](https://github.com/krizaka/krizaka-ui/commit/8a65333d4ec58f164178d5eab7b81709374bb45c), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`68cad54`](https://github.com/krizaka/krizaka-ui/commit/68cad54b00f217ecaf4de93a62f57d894a408cac), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`4339b89`](https://github.com/krizaka/krizaka-ui/commit/4339b898aab59b2c29343cb5feab7e8d201aba65), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812), [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812)]:
  - @krizaka/ui@3.55.0
  - @krizaka/intl@0.4.0

## 0.6.1

### Patch Changes

- Updated dependencies [[`a4ba630`](https://github.com/krizaka/krizaka-ui/commit/a4ba6302e98a5bbef7d86b90e491fee6d0584d76), [`b17498e`](https://github.com/krizaka/krizaka-ui/commit/b17498ee584faafe0794c917079c31902041ad31), [`35ccec0`](https://github.com/krizaka/krizaka-ui/commit/35ccec073b0ed569feb9ac01c16b3daac2245a45)]:
  - @krizaka/intl@0.3.0
  - @krizaka/ui@3.52.0

## 0.6.0

### Minor Changes

- [#314](https://github.com/krizaka/krizaka-ui/pull/314) [`2cb1c7d`](https://github.com/krizaka/krizaka-ui/commit/2cb1c7d6e2a33d3a9cc0014744a0241419ef3fc1) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Data-driven UI (ADR-082, krizaka/orazaka#207): `@krizaka/ui/genui` draws the interface a model describes in A2UI v0.9 — `GenUiStream` (a model's answer, its prose and its `a2ui` fence, growing as it streams), `GenUiSurface`, the strict validator (`validateMessage`: catalog `krizaka:genui/v1` only, unknown components and properties refused, tree-only, prototype-safe JSON pointers, size and depth caps), the store (`readStream`, `applyMessage`) and the base catalog (`Column`, `Row`, `Text`, `Card`, `Callout`, `Table`). `@krizaka/charts/genui` adds `chartsGenUiCatalog` (`KpiStat`, `ChartCard` with line · bar · area · pie).

### Patch Changes

- Updated dependencies [[`9c804b3`](https://github.com/krizaka/krizaka-ui/commit/9c804b3274ac5e3169138cd1290f653e642deb4a), [`284468a`](https://github.com/krizaka/krizaka-ui/commit/284468a656417b92e30eb9cb853c4546409b09f5), [`2cb1c7d`](https://github.com/krizaka/krizaka-ui/commit/2cb1c7d6e2a33d3a9cc0014744a0241419ef3fc1), [`d08b205`](https://github.com/krizaka/krizaka-ui/commit/d08b2052441939a4c6d6914d03b38bcf4125bd36), [`3c92001`](https://github.com/krizaka/krizaka-ui/commit/3c92001306cf61bfd15c533d2e447f203897bc53)]:
  - @krizaka/ui@3.22.0

## 0.5.0

### Minor Changes

- [#283](https://github.com/krizaka/krizaka-ui/pull/283) [`e89d93a`](https://github.com/krizaka/krizaka-ui/commit/e89d93ab3c118674d756d363dbc3f12e0e40571b) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Platform parity — web · native · desktop. Every component's meta now declares `parity`: why it is not on the platform it lacks (`gap` ✗ with the issue that tracks it, or `n/a` with the reason and the component that answers there) and its desktop form (the Orazaka Mac app renders the web components: `"web"`, `"desktop"` or an absence). The registries carry it (`registry/<name>.json` and `registry/index.json`: `parity.{web,native,desktop}.state`), ui.krizaka.com draws the matrix from it, and the registry tests fail on a component without a decision.

### Patch Changes

- Updated dependencies [[`dbac304`](https://github.com/krizaka/krizaka-ui/commit/dbac304839ab3264c7f6af455b383f15294f80c1), [`e89d93a`](https://github.com/krizaka/krizaka-ui/commit/e89d93ab3c118674d756d363dbc3f12e0e40571b), [`ef85add`](https://github.com/krizaka/krizaka-ui/commit/ef85add0cacb882f358a689a6a19102bffa3a89c), [`a3539a6`](https://github.com/krizaka/krizaka-ui/commit/a3539a6d5955303eb958ad2dd145b466b3cdc00a)]:
  - @krizaka/ui@3.20.0

## 0.4.0

### Minor Changes

- [#269](https://github.com/krizaka/krizaka-ui/pull/269) [`de51549`](https://github.com/krizaka/krizaka-ui/commit/de51549a3539596ced38aea3def2667a8d728c16) Thanks [@oussamaABID](https://github.com/oussamaABID)! - A next-generation visual language for charts ([#253](https://github.com/krizaka/krizaka-ui/issues/253)).
  
  - **`ChartCard`** (`@krizaka/charts/card`): one frame for every chart — title, a one-line **insight**, the chart, a footer — on the kit's Card; the chart inside takes its heading from the card. **`KpiStat`**: a key figure on the kit's `Stat`, its change against the previous period computed and written in words (`good="down"` for latency, spend), a sparkline of the period.
  - **Actions menu (⋯)** on every chart, replacing the "Show data" and export buttons: *View as table* (the kit `DataTable` in a `Sheet`, loaded when it opens), *Download CSV / PNG / SVG*, *Copy data*. The accessible table stays in the page. `actionsMenu={false}` keeps the former inline buttons. `@krizaka/ui` (>= 3.18.2) is now a peer dependency.
  - **Legend chips that filter**: line, area and bar legends, and the donut/pie legend (with each part's value and share), are toggle buttons (`aria-pressed`); the last visible one cannot be switched off.
  - **Sparse and empty data**: `autoRange` (with `minPoints`) zooms a time axis on the period that has data and says how sparse it is; a calmer empty state.
  - A designed Orazaka palette (orange with a cool counterpoint, colour-vision checks green), a softer `danger` tone for failed series, tabular numerals, staggered bar entrance. `title` is optional inside a `ChartCard`; new `insight` prop.

### Patch Changes

- [#271](https://github.com/krizaka/krizaka-ui/pull/271) [`ba7b7ec`](https://github.com/krizaka/krizaka-ui/commit/ba7b7ec412fbf212ce404e51d3f8fc192eb35358) Thanks [@oussamaABID](https://github.com/oussamaABID)! - `@krizaka/ui` is a peer on the workspace protocol (`^3`), so the packed-package check installs it with the package on a release pull request.
- Updated dependencies [[`97ea37e`](https://github.com/krizaka/krizaka-ui/commit/97ea37ea4c01e9a2265343124fed39f4c53cb1d2), [`fc5e2e0`](https://github.com/krizaka/krizaka-ui/commit/fc5e2e0c539558873f15a3e2440bf4b43764d075)]:
  - @krizaka/ui@3.19.0

## 0.3.1

### Patch Changes

- [#179](https://github.com/krizaka/krizaka-ui/pull/179) [`e3bcc51`](https://github.com/krizaka/krizaka-ui/commit/e3bcc51692773c3cea99ec6198cd0011f026a70e) Thanks [@oussamaABID](https://github.com/oussamaABID)! - The documentation moved to **https://ui.krizaka.com**, built from this repository (`apps/site`) at every change: the
  packages' `homepage` (what npm shows) and READMEs point there — `@krizaka/tokens` to /foundations/tokens, `@krizaka/icons`
  to /foundations/icons, `@krizaka/fonts` to /foundations/typography, the packages without UI to /packages/<name>.
- Updated dependencies [[`e3bcc51`](https://github.com/krizaka/krizaka-ui/commit/e3bcc51692773c3cea99ec6198cd0011f026a70e)]:
  - @krizaka/intl@0.2.1

## 0.3.0

### Minor Changes

- [#157](https://github.com/krizaka/krizaka-ui/pull/157) [`1d23271`](https://github.com/krizaka/krizaka-ui/commit/1d232714beb074a958a723828ba93bfe035ef703) Thanks [@oussamaABID](https://github.com/oussamaABID)! - `engines` is `node >=22` for every package: Node 20 reached end of life, and the products already run on Node 22. No compatibility shim.

### Patch Changes

- Updated dependencies [[`1d23271`](https://github.com/krizaka/krizaka-ui/commit/1d232714beb074a958a723828ba93bfe035ef703)]:
  - @krizaka/intl@0.2.0

## 0.2.1

### Patch Changes

- [#143](https://github.com/krizaka/krizaka-ui/pull/143) [`d0e43fd`](https://github.com/krizaka/krizaka-ui/commit/d0e43fd7defaba8be14d61c3b84799fec817dad5) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Package homepage points to the documentation on krizaka.com (the page the npm listing links to is the one that explains the package).
- Updated dependencies [[`d0e43fd`](https://github.com/krizaka/krizaka-ui/commit/d0e43fd7defaba8be14d61c3b84799fec817dad5)]:
  - @krizaka/intl@0.1.1

## 0.2.0

### Minor Changes

- [#78](https://github.com/krizaka/krizaka-ui/pull/78) [`1704427`](https://github.com/krizaka/krizaka-ui/commit/1704427332e19c2b3b95a5225bda582f72e3fa83) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Ready-made charts, named for the screens of the Krizaka apps, web and React Native: `EarningsChart` (`./earnings`:
  earnings per period in money minor units, the total, the last period's change, the payout threshold), `JobThroughput`
  (`./throughput`: jobs per period stacked by status, the total and the success rate), `LatencyChart` (`./latency`: p50
  and p95 per item in the unit that fits, against an objective; `formatDuration`), `CreditUsage` (`./credits`: what is
  left of an allowance, a meter in tones, the use per day, the run-out date), `GoalProgress` (`./goal`: a pot towards its
  goal, its supporters and the time left) and `PriceTicker` (`./ticker`: a live auction's price, the change since the
  opening, the bids as steps, the reserve). Each one leads with its key figure in words; `@krizaka/charts/native` has
  them all. Every chart's documentation now carries a `tier` — `ready-made`, `core` or `advanced` (radar, heatmap,
  calendar, sankey, funnel, candlestick, treemap, scatter, `Chart`, the map and the globe: no product screen uses them
  today). Fix: a `live` line chart no longer hides its line and dots while the entrance is suppressed.

## 0.1.0

### Minor Changes

- [#67](https://github.com/krizaka/krizaka-ui/pull/67) [`f675ca8`](https://github.com/krizaka/krizaka-ui/commit/f675ca8adcc4be1f8318028e93aaaec12f4843d9) Thanks [@oussamaABID](https://github.com/oussamaABID)! - New package: `@krizaka/charts`, the Krizaka data visualisation (epic [#49](https://github.com/krizaka/krizaka-ui/issues/49), wave W3). Typed, declarative React charts —
  LineChart, AreaChart, BarChart (grouped, stacked, horizontal), PieChart / DonutChart, Gauge, Sparkline, GeoMap,
  Globe3D, RadarChart, Heatmap, CalendarHeatmap, Sankey, Funnel, Candlestick, Treemap, ScatterChart and the low-level
  `Chart` (any ECharts option) — on the `--kz-*` tokens and per-brand colour-blind-checked palettes. Every chart carries
  a data table, a written summary, keyboard navigation, loading / empty / error states, SSR without layout shift,
  reduced motion, export (PNG, SVG, CSV), thresholds and markers; figures through `@krizaka/intl`. The simple types draw
  in plain SVG (8–13 kB); the rich ones load ECharts only when they near the screen; the globe needs no WebGL.
  `@krizaka/charts/native` brings the simple types to React Native with the same props.
