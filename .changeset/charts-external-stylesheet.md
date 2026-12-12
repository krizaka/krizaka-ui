---
"@krizaka/charts": minor
---

A chart draws under a `style-src 'self'` content security policy. The charts' stylesheet now also ships as a file, `@krizaka/charts/charts.css`, built from the same CSS the charts render inline, and `ChartsProvider` takes `styles="inline" | "external"`. With `external`, no chart, card or KPI renders a `<style>` element: import the file once instead. The default stays `inline`: an app that changes nothing renders as before.
