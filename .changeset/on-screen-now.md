---
"@krizaka/ui": patch
"@krizaka/charts": patch
"@krizaka/sovkora-design-system": patch
---

What follows the screen reads what is on screen now: an `IntersectionObserver` may give several entries of one element in one call, oldest first, and several components read the first one. A film (`PausableLoop`, `VideoPlayer`, `MediaCarousel`) or a recording stayed stopped while the reader looked at it. `NumberTicker`, `DepthField`, `Route`, `TerminalReplay`, `StepShowcase`, `Flock`, `MediaGallery`, `StickyAction` and `Toc` read the last entry too, as do the turning globe of `@krizaka/charts` and `ClipPlayer` of `@krizaka/sovkora-design-system`.

A film whose files change while it runs (the theme changes) goes on in the new take: `PausableLoop`, `MediaCarousel` and `StepShowcase` left the new `<video>` stopped.
