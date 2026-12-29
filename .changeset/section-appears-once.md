---
"@krizaka/ui": minor
---

The arrival of a public page, in CSS and once. `PageHero data-arrive`: its title is written sentence by sentence and the rest rises into place. `Section` takes `reveal="section"`: its title is written and its content rises as the reader reaches it. `data-reveal="rise"` and `data-reveal="write"` do the same for one block, `--kz-delay` staggers a list and `data-reveal-mark` lands a row's mark. Under reduced motion nothing moves. `reveal` alone and `data-reveal` keep their short fade, for working screens.

Nothing waits for the script any more. `[data-reveal]` was hidden in the HTML: a page whose script was late or off missed its content. `MotionObserver` now hides only what is below the screen, once it runs, so a site can drop its `noscript` rule. A section taller than the screen appears when its top enters, and the focus or an anchor that lands in a hidden block shows it at once.
