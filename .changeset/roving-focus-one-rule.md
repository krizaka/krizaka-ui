---
"@krizaka/ui": patch
---

The arrows move the focus along `SlotPicker`, `RailNav`, `ChipRow`, `ChoiceGrid` and `StepShowcase` by one internal rule (`roving.ts`): the same keys, ends and items as before.

Fixed: in an open `LanguageSwitch`, ↑ from the button goes to the last language, as the ARIA menu button pattern describes; it used to skip it.
