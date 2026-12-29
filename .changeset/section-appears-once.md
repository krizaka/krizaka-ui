---
"@krizaka/ui": minor
---

`Section` takes `reveal="section"`: its heading and its content appear together, once, by opacity, as the reader reaches them. `reveal` alone still reveals the heading.

Nothing waits for the script any more. `[data-reveal]` was hidden in the HTML: a page whose script was late or off missed its content. `MotionObserver` now hides only what is below the screen, once it runs, so a site can drop its `noscript` rule. What is on the first screen is never hidden, a section taller than the screen appears when its top enters, and the focus or an anchor that lands in a hidden block shows it at once.
