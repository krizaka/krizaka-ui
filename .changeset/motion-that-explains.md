---
"@krizaka/ui": minor
---

Motion that explains a change. A new path for trials, `@krizaka/ui/beta/<name>`: a beta is made for named product screens, has a review date, and may change or leave in a minor. No stable entry imports one.

- New entry `@krizaka/ui/beta/step-transition` — `StepTransition`: the next step arrives in the direction of travel, the height follows, the focus goes to its heading.
- New entry `@krizaka/ui/beta/list-shift` — `ListShift` (a row that arrives, leaves or changes place, in a list or a `DataTable`), `useChangedRows` and `changedMark` (a changed row washes once per change).
- `Agenda`: an item takes `changed` (`true`, or a count): its row washes once, and once more at each new count.
- `Toc`: one mark slides to the section being read. No change of API.
- `motion.css`: `data-kz-arrive="again"` plays the same wash a second time.

Under reduced motion every one of them shows its final state at once.
