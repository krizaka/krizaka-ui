---
"@krizaka/ui": minor
---

`SiteFooter`: `config.family` draws the family's strip with its marks and `config.links` the site's own links on one row. `siteFooterConfig(org, options)`, in the new server-safe entry `@krizaka/ui/site-footer/config`, builds the whole footer from `@krizaka/org`; give it `mark: ProductLogo` to draw the marks. The rows' links are 44 px targets. The legal line no longer shows the enterprise number (NEQ): the `neq` fields are deprecated and ignored.

The README's install command gives the current version, no longer the old `beta` tag.
