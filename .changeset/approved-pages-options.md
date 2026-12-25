---
"@krizaka/ui": minor
---

The parts the approved pages drew by hand are options of the components; every default stays as it was.

- `PageHero`: `asideOn="after"` (title, lead, action, then the aside, on a phone too; two columns from 75rem), `status` (the state in one plain sentence), `stack` (what follows the lead in a column).
- `Section`: `layout="split"` (the heading beside its content, 1 : 1.6 from 64rem). An `id` without a title is now on the `section` itself; it was dropped.
- `List variant="plain"`: whole sentences between hairlines, no box, nothing cut.
- `DescriptionList layout="rows"`: a name beside its sentence, at the reading size.
- `Tabs.Trigger description` (a second line, the tab's accessible description) and `Tabs.Root orientation={{ base, lg }}` (a direction on a phone, then down from 64rem; the arrow keys follow). `Tabs.Trigger asChild` works: your element is the tab, with its count and its second line (it threw).

Two fixes for everyone: the glyph of a primary `ActionBar` action has the colour of its words (it was the accent on the accent), and `cn` knows the preset's type sizes (`text-body-sm`, `text-caption`…), so a size and a text colour no longer drop each other. A preset size carries its own line height, so `cn` now also drops a `leading-*` placed before it (`cn("leading-none", "text-body-sm")` gives `text-body-sm`): write the `leading-*` after the size to keep it.
