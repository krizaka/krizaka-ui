---
"@krizaka/ui": patch
---

The arrows move the focus along every list by one internal rule (`roving.ts`); no change of keys, wrap or selector. In an open `LanguageSwitch`, ↑ from the button now goes to the last language instead of the one before it.
