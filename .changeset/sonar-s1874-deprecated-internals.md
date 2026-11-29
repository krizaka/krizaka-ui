---
"@krizaka/ui": patch
---

Internal: the deprecated entries no longer lean on their own deprecated symbols (`withoutIgnoredProps` keeps the ignored `hover` and `light` props off the DOM; the style objects keep their exports). No change for consumers.
