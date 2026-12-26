---
"@krizaka/ui": patch
---

`MotionObserver`: an element revealed on scroll stays visible when its component renders again with other classes. It is marked with `data-revealed`, which React does not write over, instead of the class `kz-in`; `motion.css` still reads `kz-in` for a page that sets the class itself.
