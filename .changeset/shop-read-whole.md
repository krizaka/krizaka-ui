---
"@krizaka/ui": minor
---

The shop page reads whole on a phone. `services · menu`: a name wraps and is never cut, the duration and the description have their own lines, the rows sit on a card and each row is one link (« Choose Short cut »). `booking · sticky` takes `nextTime` and `nextTimeLabel` and says them at the left of its action (`StickyAction` draws its `summary` in `phone` mode too); `booking · strip` with no time and no `emptyLabel` draws nothing. `VisitSection` takes `areas` (and `areasLabel`): the areas served as a list, in every variant. `MapGate`: on a phone, one button and no map file requested until it is pressed, then the map opens under it and takes the focus; from 40 rem the map is 300 px high at most and loads when it nears the screen. `OpeningHours` says « Closed » once. The starters put the services second.
