import type { ComponentMeta } from "../meta";

export const meta = {
  title: "App frame",
  summary: "The one signed-in frame of a Krizaka web product: the rail (a bottom tab bar on a phone), the family's top bar and the account menu, composed from data — sections, account and the primary action. The frame owns what must not differ between products: the account menu's content and order, the preferences living in the menu, a place being on the rail or under the avatar, never both.",
  status: "beta",
  category: "layouts",
  domain: "navigation-shell",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "On a phone the frame is a tab bar, a header and a screen: the native twin is the tabs shell template.", use: "tab-bar" }, desktop: "web" },
  whenToUse: [
    "Every signed-in screen of a product: Verikora, Folioviv, Sovkora — and each one's administration (`variant=\"admin\"`).",
    "When a fourth product needs the frame: write its sections, not another header.",
  ],
  whenNotToUse: [
    { when: "A console with grouped sections, counts and keyboard shortcuts in a collapsing sidebar of words.", use: "app-shell" },
    { when: "A public page of a site.", use: "nav-bar" },
    { when: "A desktop window (Tauri) with a title bar.", use: "app-shell" },
  ],
  bestPractices: [
    "Pass the sections the product has: `place: \"foot\"` puts one at the rail's foot; `gated` leaves one out for this person (a permission, a feature not open). Five main sections at most: a phone's tab bar carries five.",
    "The account menu is fixed: identity, Profile, Settings, Billing (only when you pass it), Administration (only for an admin), then Language and Theme, Help (when you pass it), then Sign out. Settings is one entry that lands on the settings home, never a tab.",
    "A place is on the rail or under the avatar, never both: a section with the id of an account link (`settings`, `billing`) leaves the rail.",
    "Pass the product's documentation, in the person's language, as `help`: « ? » stands in the top bar at every width and the same link is in the account menu, so help is at one place in every product. A product that had its own Help section on the rail removes it. On a phone the primary action keeps to one short word: the bar also holds the search, the help and the account.",
    "The theme and the language are always in the menu, never in the header: a phone's header has no room. The theme is the `ThemeProvider`'s unless you pass `theme`.",
    "Say the shared words with the shared vocabulary (`navWords`, EN/FR): Docs, Terms / Conditions d'utilisation, Settings / Réglages. Override one (`words`) only when the product truly says it otherwise (« Credits and usage »).",
    "The public bar is the other half of the family: `publicBarLinks` gives its flat links, four at most — How it works · Pricing · Docs · Download.",
    "`touchTargets` brings every control of the frame to 44 x 44 px (the rail's places go from 40 to 44 px on a desktop). A product turns it on when it audits touch targets (`smallTargets` of the page audit) and re-takes its visual baselines.",
    "The page inside is `<main id=\"content\">`; the frame does not draw it.",
  ],
  accessibility: {
    keyboard: [
      { keys: "Tab", action: "Moves through the rail's items, the search, the help, the primary action and the account menu." },
      { keys: "↑ ↓ (rail) · ← → (tab bar)", action: "Moves between the rail's items." },
      { keys: "Enter / Space / Arrow down", action: "Opens the account menu; Arrow right opens Language or Theme, Esc goes back." },
      { keys: "⌘K / Ctrl+K", action: "Opens the search (the host's command palette)." },
    ],
    notes: [
      "The rail is a `nav` named by `label`; the current section carries `aria-current=\"page\"`.",
      "Exactly one brand mark is visible at every width (the rail's on a desktop, the top bar's on a phone).",
      "The help entry says « Help (new tab) » at every width, in its name and its tooltip; the « ? » itself is decorative.",
      "A count on a section is said in words with `badgeLabel`.",
    ],
  },
  related: ["rail-nav", "app-header", "account-menu", "app-shell", "nav-bar"],
  web: {
    imports: ["AppFrame", "navWords", "publicBarLinks", "framePlaces"],
    examples: [
      { name: "app", title: "A product's signed-in app", description: "Verikora: four sections with a count, the search, the primary action « Check a document », and the account menu with Language and Theme.", template: true, purpose: "operate", why: "A person works in a few sections all day and finds their account, language and theme in the same place in every Krizaka product." },
      { name: "admin", title: "The administration", description: "`variant=\"admin\"` in French: the same frame, a chip that says where you are, and no way into the administration offered again.", template: true, purpose: "operate", why: "An administrator moves from the app to its administration without the frame changing under them." },
      { name: "touch", title: "Touch targets at 44 px", description: "`touchTargets`: the rail's places and mark, the home link, the search and the account are 44 x 44 px at least, so a thumb on a phone or a tablet reaches every control of the frame without a miss (WCAG 2.5.5)." },
      { name: "help", title: "Help at one place", description: "`help`, in French: « ? » in the top bar, « ? Aide » from 1024 px, and « Aide (nouvel onglet) » in the account menu, beside a chip, the search and a primary action." },
    ],
  },
} satisfies ComponentMeta;
