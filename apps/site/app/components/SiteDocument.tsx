import "@/app/globals.css";
/* The page blocks and the storytelling kit of @krizaka/ui (their live examples): their stylesheets, by package path. */
import "@krizaka/ui/blocks.css";
import "@krizaka/tokens/shop-presets.css"; // the look presets of the shop page examples (`data-shop-preset`)
import "@krizaka/ui/story.css";
import "@krizaka/ui/beta.css";
import "@krizaka/ui/product-page.css";

import { cn } from "@krizaka/ui/cn";
import { ThemeProvider, ThemeScript } from "@krizaka/ui/theme";
import type { ReactNode } from "react";

import { fontVariables } from "@/app/fonts";
import type { Locale } from "@/lib/i18n";
import { siteBarId } from "@/lib/site";

import { ThemeSync } from "./SiteTheme";

/** Fumadocs reads a `dark` class and the library sets only `light`: this line, before the first paint, says the other one (until
    krizaka-internal#8114). ThemeSync keeps it in step afterwards. */
const DARK_CLASS = 'document.documentElement.classList.contains("light")||document.documentElement.classList.add("dark")';

/** The document of one language, in the product register: the faces, the reader's theme (their choice, else their system's) before the
    first paint. `head`: what a page's document adds to it. */
export function SiteDocument({ locale, head, children }: Readonly<{ locale: Locale; head?: ReactNode; children: ReactNode }>) {
  return (
    <html lang={locale} data-surface="product" className={cn(fontVariables, "h-full")} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <ThemeScript defaultMode="system" />
        <script dangerouslySetInnerHTML={{ __html: DARK_CLASS }} />
        {/* The first paint waits for the whole bar: the page may arrive in pieces, and what comes late in the bar would move what is drawn. */}
        <link rel="expect" href={`#${siteBarId(locale)}`} blocking="render" />
        {head}
      </head>
      <body className="min-h-dvh flex flex-col">
        <ThemeProvider defaultMode="system">
          <ThemeSync />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
