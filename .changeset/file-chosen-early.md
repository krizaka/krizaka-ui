---
"@krizaka/ui": patch
---

`Dropzone` and the form's `FileUpload` keep a file the person chose before the page was ready (a slow phone or connection). It goes through the same size and type rules as any other, once. Before, the file was forgotten and the form said that none was given.
