---
"@krizaka/ui": patch
---

`DataTable`: a table wider than its frame scrolls sideways whatever its settings, typed columns or not, so the last columns are never cut. The scrolling frame takes a keyboard stop and the table's caption as its name only while it overflows; the layout in cards, never wider, keeps the clip.
