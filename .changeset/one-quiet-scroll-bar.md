---
"@krizaka/tokens": minor
"@krizaka/tailwind": minor
"@krizaka/ui": minor
"@krizaka/sovkora-design-system": minor
---

One quiet scroll bar for every site and product, given by `@krizaka/tailwind`: thin, on a transparent track, its thumb in the new token `--kz-scrollbar` (at least 3:1 on the surfaces 0 to 2 in both registers and both themes, and stronger under the pointer). In forced colours the system draws its own bar. An app deletes its own `scrollbar-*` and `::-webkit-scrollbar` rules; a region that hides its bar on purpose says `scrollbar-width: none`, because `::-webkit-scrollbar { display: none }` alone no longer hides it in Chromium. A `CodeBlock` wider than its frame no longer stands on a grey strip: the bar takes the room under the last line. `@krizaka/sovkora-design-system` drops its own copy of the rule. React Native draws its own scroll indicator: `@krizaka/tokens/native` does not carry the token.
