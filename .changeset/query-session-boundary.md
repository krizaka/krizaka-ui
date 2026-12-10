---
"@krizaka/query": minor
---

Add `SessionBoundary` and `clearSession`: when the account changes, requests in flight are cancelled and the cache is emptied, so one account's data never shows to the next.
