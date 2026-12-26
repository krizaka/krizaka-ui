---
"@krizaka/ui": patch
---

`MotionObserver`: an element revealed on scroll stays visible when its component renders again with other classes. It gets the attribute `data-revealed`, which React does not write over, and still gets the class `kz-in`, for a page that draws with it.
