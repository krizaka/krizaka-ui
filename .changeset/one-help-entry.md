---
"@krizaka/ui": minor
---

`AppFrame` takes `help={{ href }}`: « ? » in the top bar at every width (« ? Help » from 1024 px) and the same link in the account menu, both named « Help (new tab) » / « Aide (nouvel onglet) ». Without it, nothing changes. The shared words gain `help` and `newTab`.

`AppHeader` (and `AppFrame`): on a phone the product's name is whole or absent, never cut; with no room for it the mark stands alone and the link still says the name. A primary action of words alone ends in an ellipsis instead of pushing the account off the screen. A header that fits does not move.
