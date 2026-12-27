import type { MDXComponents } from "mdx/types";
import type { AnchorHTMLAttributes, ComponentProps, ReactNode } from "react";
import { isValidElement } from "react";

import type { Locale } from "@/lib/i18n";
import { resolveDocHref } from "@/lib/urls";

import { ComponentCatalog } from "./ComponentCatalog";
import { ComponentHero } from "./ComponentHero";
import { CodeBlock, defaultMdxComponents, Pre } from "./fumadocs/server";

/** The text of a highlighted piece of code. */
function textOf(node: ReactNode): string {
  if (Array.isArray(node)) {return node.map(textOf).join("");}
  if (isValidElement<{ children?: ReactNode }>(node)) {return textOf(node.props.children);}
  return typeof node === "string" || typeof node === "number" ? String(node) : "";
}

/** A code block of a written page. It scrolls, so the keyboard stops on it: its first line is its name. */
const Code = ({ children, ...props }: Readonly<ComponentProps<typeof CodeBlock>>) => (
  <CodeBlock {...props} viewportProps={{ "aria-label": textOf(children).trim().split("\n", 1)[0] }}>
    <Pre>{children}</Pre>
  </CodeBlock>
);

/** The components a written page may use, and its links in the reader's language (lib/urls.ts). */
export function getMdxComponents(locale: Locale): MDXComponents {
  const Anchor = defaultMdxComponents.a;
  return {
    ...defaultMdxComponents,
    pre: Code,
    a: ({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => <Anchor href={resolveDocHref(href, locale)} {...props} />,
    ComponentCatalog: () => <ComponentCatalog locale={locale} />,
    ComponentHero: () => <ComponentHero locale={locale} />,
  };
}
