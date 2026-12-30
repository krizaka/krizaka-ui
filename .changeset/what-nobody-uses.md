---
"@krizaka/ui": minor
---

Thirty entries that no site or product uses are deprecated: they work as before, warn once in development, and leave in **7.0.0**.

| Deprecated | Use |
| :-- | :-- |
| `argument-card` | `link-card` |
| `bird-plate` | `card-grid` |
| `catalogue-page`, `comparison-table` | `data-table` |
| `chapter`, `decision-list` | `list` |
| `contact-page`, `promo-code-field` | `field` |
| `desktop-window` | `app-shell` |
| `docs-source` | `docs-nav` |
| `flock` | `media-gallery` |
| `goal-gauge`, `quota-meter` | `meter` |
| `grade-stamp` | `stat` |
| `legal-page`, `longform-page` | `docs-article-page` |
| `margin-layout`, `stage-banner` | `page` |
| `marketing-layout` | `landing-page` |
| `notification-preferences` | `settings-layout` |
| `page-index` | `toc` |
| `sketch` | `architecture-diagram` |
| `step-progress` | `stepper` |
| `terminal-replay` | `code-block` |
| `vertical-video` | `video-player` |
| `achievement`, `countdown`, `doodle`, `slot`, `waveform` | nothing replaces them |

The native twins of `countdown`, `goal-gauge`, `step-progress` and `waveform` are deprecated too.

The entries deprecated in 3.55 (`update-prompt`, `force-update-screen`, `maintenance-screen`, `swipe-deck`, `match-dialog`, and the native `markdown` and `vertical-video`) said « removed in 4.0.0 »: they leave in 7.0.0. `tree-view` leaves in 8.0.0. The native `ForceUpdateScreen` and `MaintenanceScreen` stay.
