/* The addresses that lead elsewhere, as pages: ui.krizaka.com is served as files, so a redirect is a small HTML file, never a
   rule of the host. Pure and without an import: plain `node` reads it (scripts/write-redirects.mjs writes the files after the
   build). Before krizaka-internal#8111 English was served at the root, and those addresses are published for good: the packages'
   READMEs, @krizaka/ui/catalog.json, the redirects of krizaka.com. */

/** A page that left the site (its path, without a language) → the page that replaces it. */
export const RETIRED: Readonly<Record<string, string>> = {};

const LANGUAGES = ["en", "fr"] as const;

/** `/components` → `/en/components/`, as the static host serves it. */
const addressOf = (language: string, path: string) => (path === "/" ? `/${language}/` : `/${language}${path}/`);

/** What a link to a page shows when it is shared or found: its title, its description and its card, as its head writes them. */
function cardOf(html: string): string {
  const [head = ""] = html.split("</head>", 1);
  const title = /<title>[^<]*<\/title>/.exec(head)?.[0] ?? "<title>Krizaka UI</title>";
  const metas = (head.match(/<meta [^>]*>/g) ?? []).filter((meta) => /="(?:description"|og:|twitter:)/.test(meta));
  return title + metas.join("");
}

/** The words are for a reader whose browser follows neither the script nor the refresh. */
const document = (head: string, body: string) =>
  `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light dark">${head}</head><body>${body}</body></html>\n`;

/** A page that sends to `to` and keeps the query and the anchor: the script wins over the refresh, which cannot carry them. */
function redirectPage(siteUrl: string, to: string, card: string): string {
  return document(
    `${card}<link rel="canonical" href="${siteUrl}${to}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace("${to}" + location.search + location.hash)</script>`,
    `<p><a href="${to}">${siteUrl}${to}</a></p>`,
  );
}

/** The door at `/`: French for a browser whose first language is French, else English. */
function doorPage(siteUrl: string, card: string): string {
  return document(
    String.raw`${card}<link rel="canonical" href="${siteUrl}/en/"><noscript><meta http-equiv="refresh" content="0; url=/en/"></noscript><script>location.replace((/^fr\b/i.test((navigator.languages || [])[0] || navigator.language) ? "/fr/" : "/en/") + location.search + location.hash)</script>`,
    `<p><a href="/en/" lang="en">English</a> · <a href="/fr/" lang="fr">Français</a></p>`,
  );
}

const fileOf = (path: string) => `${path.slice(1)}/index.html`;

/** The files to add to an export: `paths` are its English pages without their language (`/`, `/components/button`); `pageAt` reads the
    HTML of a page of the export by its address, so an old address is shared with the card of the page it leads to. */
export function redirectFiles(siteUrl: string, paths: readonly string[], pageAt: (address: string) => string, retired: Readonly<Record<string, string>> = RETIRED): Map<string, string> {
  const leadTo = (address: string) => redirectPage(siteUrl, address, cardOf(pageAt(address)));
  const files = new Map([["index.html", doorPage(siteUrl, cardOf(pageAt("/en/")))]]);
  for (const path of paths) {
    if (path !== "/") {files.set(fileOf(path), leadTo(addressOf("en", path)));}
  }
  for (const [path, replacement] of Object.entries(retired)) {
    files.set(fileOf(path), leadTo(addressOf("en", replacement)));
    for (const language of LANGUAGES) {files.set(fileOf(`/${language}${path}`), leadTo(addressOf(language, replacement)));}
  }
  return files;
}
