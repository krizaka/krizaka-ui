/* The identity and the links of ui.krizaka.com: Krizaka UI, an open-source project of Krizaka. */

import type { Locale } from "./locales";

export { SITE_URL } from "./urls";

export const GITHUB_ORG = "krizaka";
export const GITHUB_ORG_URL = `https://github.com/${GITHUB_ORG}`;
export const NPM_ORG_URL = `https://www.npmjs.com/org/${GITHUB_ORG}`;
export const CONTACT_EMAIL = "bonjour@krizaka.com";

/** The company's site: the bar and the footer say "A Krizaka open-source project" and link it. */
export const KRIZAKA_URL = "https://www.krizaka.com";
/** Krizaka Java, the other open-source half (its own site, built from its repository). */
export const KRIZAKA_JAVA_URL = "https://java.krizaka.com";
/** The open-source hub of the company. */
export const KRIZAKA_OPEN_SOURCE_URL = `${KRIZAKA_URL}/open-source`;

/** This site's repository: the monorepo of the packages it documents (apps/site). */
export const KRIZAKA_UI_REPO_URL = `${GITHUB_ORG_URL}/krizaka-ui`;
export const KRIZAKA_UI_ISSUES_URL = `${KRIZAKA_UI_REPO_URL}/issues`;
export const KRIZAKA_UI_DISCUSSIONS_URL = `${KRIZAKA_UI_REPO_URL}/discussions`;

/** Krizaka UI Builder, the page editor of the live demo at /builder. */
export const KRIZAKA_UI_BUILDER_REPO_URL = `${GITHUB_ORG_URL}/krizaka-ui-builder`;

/** The id of the site's bar, one per language (the 404 holds both): the document's first paint waits for it (SiteDocument.tsx). */
export const siteBarId = (locale: Locale) => `site-bar-${locale}`;
