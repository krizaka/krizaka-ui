---
"@krizaka/ui": patch
---

`PausableLoop`, `MediaGallery`, `MediaCarousel`, `CoverHero` and `StepShowcase` load the new clip when their video sources change (a theme or language switch): the `<video>` is keyed on its sources, since a browser keeps the first `<source>` it loaded.
