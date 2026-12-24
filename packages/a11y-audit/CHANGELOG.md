# @krizaka/a11y-audit

## 0.3.0

### Minor Changes

- [#1195](https://github.com/krizaka/krizaka-ui/pull/1195) [`3854c5a`](https://github.com/krizaka/krizaka-ui/commit/3854c5aa37e8d662612898f71016a28fc5e7ad8d) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - A plain audit run now fails when the baseline is higher than the count (a gain), naming the rule and both counts; `--a11y-update` lowers it.

## 0.2.0

### Minor Changes

- [#776](https://github.com/krizaka/krizaka-ui/pull/776) [`7c55d32`](https://github.com/krizaka/krizaka-ui/commit/7c55d32c28975965d617f61fb109e8c98d8aa67b) Thanks [@krizaka-agents](https://github.com/apps/krizaka-agents)! - First release: the accessibility guard of the page audits — axe-core (WCAG 2.1 AA) on a Playwright page, and a per-rule ratchet baseline that only goes down.
