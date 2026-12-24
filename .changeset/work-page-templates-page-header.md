---
"@krizaka/ui": patch
---

fix(templates): the list page template wears `PageHeader` (the library's page title) and offers its create action in its empty state; the empty and error templates take the product's mark (`icon`, `mascot`); the detail template's status tone is `BadgeVariants["tone"]`; every page template that hands an event handler declares `"use client"`.
