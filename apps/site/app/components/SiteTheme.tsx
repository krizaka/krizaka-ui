"use client";

import { useTheme } from "@krizaka/ui/theme";
import { useCallback, useEffect, useSyncExternalStore } from "react";

/* The site's view of the @krizaka/ui theme (ThemeProvider + ThemeScript in SiteDocument.tsx, persisted as `kz-theme`): the mode
   resolved to the theme actually shown, for the builder's demo, and the two things the primitive leaves to the page — the browser's
   theme-color and the `dark` class Fumadocs reads for its own dark variants (until krizaka-internal#8114). */

const DARK_QUERY = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const query = globalThis.matchMedia(DARK_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useSiteTheme() {
  const { mode, setMode } = useTheme();
  const systemDark = useSyncExternalStore(subscribe, () => globalThis.matchMedia(DARK_QUERY).matches, () => true);
  const systemTheme = systemDark ? "dark" : "light";
  const theme: "dark" | "light" = mode === "system" ? systemTheme : mode;
  const toggleTheme = useCallback(() => setMode(theme === "dark" ? "light" : "dark"), [theme, setMode]);
  return { theme, toggleTheme };
}

/** Puts Fumadocs' `dark` class and every `<meta name="theme-color">` on the theme `html.light` says. */
function follow() {
  const root = document.documentElement;
  const dark = !root.classList.contains("light");
  if (root.classList.contains("dark") !== dark) {root.classList.toggle("dark", dark);}
  // The page surface token (not the body's colour: it transitions between themes).
  const surface = getComputedStyle(root).getPropertyValue("--kz-surface-0").trim();
  if (surface) {document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", surface));}
}

/** Keeps both in step while the page is open: a choice in the bar, a change of the system. Renders nothing. */
export function ThemeSync() {
  useEffect(() => {
    follow();
    const observer = new MutationObserver(follow);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return null;
}
