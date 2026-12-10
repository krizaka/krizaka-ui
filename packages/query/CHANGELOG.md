# @krizaka/query

## 0.4.0

### Minor Changes

- [#1156](https://github.com/krizaka/krizaka-ui/pull/1156) [`c704c22`](https://github.com/krizaka/krizaka-ui/commit/c704c22b784796547b5d554800009d446d07e7c8) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Add `SessionBoundary` and `clearSession`: when the account changes, requests in flight are cancelled and the cache is emptied, so one account's data never shows to the next.

## 0.3.1

### Patch Changes

- [#1031](https://github.com/krizaka/krizaka-ui/pull/1031) [`aab3ac6`](https://github.com/krizaka/krizaka-ui/commit/aab3ac6af65fb3613f2bf551ff5292246b1c1c58) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Mechanical SonarCloud cleanup, no behaviour change: component props are typed `Readonly<…>` (S6759, enforced by the new ast-grep rule `props-readonly`), plus `globalThis`, `replaceAll`, `.at()`, `Number.*` and `export … from` where the unicorn rules ask for them.

## 0.3.0

### Minor Changes

- [#882](https://github.com/krizaka/krizaka-ui/pull/882) [`24f784d`](https://github.com/krizaka/krizaka-ui/commit/24f784d427242d4cf620bd43604ce6df696b225e) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - `@krizaka/query/url`, `/url/server`, `/url/next`: the URL as state, nuqs 2.10.2 behind the Krizaka door (ADR-006). `useQueryState`, `useQueryStates` and the `parseAs*` parsers, `withUrlDefaults` (replace history, shallow, default cleared), the server loader/cache/serializer and the Next.js App Router adapter. `next` is an optional peer.

## 0.2.2

### Patch Changes

- [#687](https://github.com/krizaka/krizaka-ui/pull/687) [`a01eca5`](https://github.com/krizaka/krizaka-ui/commit/a01eca5d9611a0e462ff5217ac2e597c2e572812) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - Dependencies: radix-ui 1.8, TanStack Table 9.3 / Virtual 3.14.21 / Query 5.104.5 and zod 4.6.7 (the monthly grouped update).

## 0.2.1

### Patch Changes

- [#179](https://github.com/krizaka/krizaka-ui/pull/179) [`e3bcc51`](https://github.com/krizaka/krizaka-ui/commit/e3bcc51692773c3cea99ec6198cd0011f026a70e) Thanks [@oussamaABID](https://github.com/oussamaABID)! - The documentation moved to **https://ui.krizaka.com**, built from this repository (`apps/site`) at every change: the
  packages' `homepage` (what npm shows) and READMEs point there — `@krizaka/tokens` to /foundations/tokens, `@krizaka/icons`
  to /foundations/icons, `@krizaka/fonts` to /foundations/typography, the packages without UI to /packages/<name>.
- Updated dependencies [[`e3bcc51`](https://github.com/krizaka/krizaka-ui/commit/e3bcc51692773c3cea99ec6198cd0011f026a70e)]:
  - @krizaka/realtime@0.2.1

## 0.2.0

### Minor Changes

- [#157](https://github.com/krizaka/krizaka-ui/pull/157) [`1d23271`](https://github.com/krizaka/krizaka-ui/commit/1d232714beb074a958a723828ba93bfe035ef703) Thanks [@oussamaABID](https://github.com/oussamaABID)! - `engines` is `node >=22` for every package: Node 20 reached end of life, and the products already run on Node 22. No compatibility shim.

### Patch Changes

- Updated dependencies [[`1d23271`](https://github.com/krizaka/krizaka-ui/commit/1d232714beb074a958a723828ba93bfe035ef703)]:
  - @krizaka/realtime@0.2.0

## 0.1.1

### Patch Changes

- [#143](https://github.com/krizaka/krizaka-ui/pull/143) [`d0e43fd`](https://github.com/krizaka/krizaka-ui/commit/d0e43fd7defaba8be14d61c3b84799fec817dad5) Thanks [@oussamaABID](https://github.com/oussamaABID)! - Package homepage points to the documentation on krizaka.com (the page the npm listing links to is the one that explains the package).
- Updated dependencies [[`d0e43fd`](https://github.com/krizaka/krizaka-ui/commit/d0e43fd7defaba8be14d61c3b84799fec817dad5)]:
  - @krizaka/realtime@0.1.2

## 0.1.0

### Minor Changes

- [#112](https://github.com/krizaka/krizaka-ui/pull/112) [`1ec774c`](https://github.com/krizaka/krizaka-ui/commit/1ec774c9af8717370b01110a281abdf969b7e039) Thanks [@oussamaABID](https://github.com/oussamaABID)! - New package — `@krizaka/query` 0.1.0: server state for every Krizaka app (stack decision S1). TanStack Query v5 and its
  devtools re-exported whole (products never import `@tanstack/*`), with `createQueryClient` (30 s fresh, retries that
  honour a 429's `retryAt` and never insist on a 4xx, `onUnauthorized`, errors to the boundary except lists),
  `krizakaFetch` (Standard Schema validation, RFC 9457 Problem Details → `KrizakaApiError` with `code`, `retryAt`,
  `fields`), `defineKeys`, `useLiveInvalidation` + `eventSourceLive` (realtime events → cache, de-duplicated, resync after
  a reconnection; any `@krizaka/realtime` `RealtimeBus` is a source), App Router hydration (`@krizaka/query/server`:
  `prefetch`, `KrizakaHydration`), the offline cache (`./persist`: `createPersister`, `mmkvStorage`), the device wiring
  (`./native`: `bindNativeLifecycle`, `nativeQueryDefaults`) and `./devtools`. Ships its `SKILL.md`.
