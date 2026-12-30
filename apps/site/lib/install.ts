/* The install lines, written once: the home, every component page and the platforms page (tests/home.test.mjs holds them to
   content/docs/installation.mdx, which a reader of the repository reads too). */
export const WEB_INSTALL = "npm install @krizaka/ui @krizaka/tailwind @krizaka/tokens tailwindcss";
export const NATIVE_INSTALL = "npx expo install react-native-svg\nnpm install @krizaka/ui @krizaka/tokens";

/** The stylesheet of a web app, and where a Next.js app keeps it. */
export const WEB_STYLESHEET = {
  file: "app/globals.css",
  code: `@import "tailwindcss";
@import "@krizaka/tailwind";        /* tokens + utilities + motion signature */
@import "@krizaka/ui/tailwind.css"; /* Tailwind generates the classes the primitives use */`,
};
