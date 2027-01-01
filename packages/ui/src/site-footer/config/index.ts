/** @krizaka/ui/site-footer/config — the footer's data, server-safe (no client module; React only to create the marks' elements): `siteFooterConfig`, `footerFamily`, `resolveFooterSettings`, `footerSettingsProblems`. `@krizaka/ui/site-footer` re-exports them, as a client module. */
export {
  FOOTER_LIMITS,
  type FooterFamily,
  type FooterLink,
  type FooterMember,
  type FooterSettings,
  footerSettingsProblems,
  resolveFooterSettings,
  type SiteFooterConfig,
} from "../footer-config";
export { footerFamily, type FooterOrg, siteFooterConfig, type SiteFooterOptions } from "../org-footer";
