"use client";

import { format } from "@krizaka/i18n";
import { cn } from "@krizaka/ui/cn";
import { CodeBlock } from "@krizaka/ui/code-block";
import { Section } from "@krizaka/ui/page";
/* The examples of the published registry, as the package ships them: the very modules a builder copies. These four, never the module of
   all the examples (tests/route-weight.test.mjs). */
import AlertInfo from "@krizaka/ui/registry/examples/alert/info";
import ButtonSaveFlow from "@krizaka/ui/registry/examples/button/save-flow";
import CodeBlockAnnotated from "@krizaka/ui/registry/examples/code-block/annotated";
import TabsUnderline from "@krizaka/ui/registry/examples/tabs/underline";
import { Tabs } from "@krizaka/ui/tabs";
import type { ComponentType, ReactNode } from "react";

import type { TranslationDictionary } from "@/lib/i18n";

import type { ShownComponent } from "./examples";

const LIVE: Readonly<Record<ShownComponent, ComponentType>> = { button: ButtonSaveFlow, tabs: TabsUnderline, "code-block": CodeBlockAnnotated, alert: AlertInfo };
/** An example wider than half the panel is shown in two rows, light over dark. */
const WIDE: ReadonlySet<ShownComponent> = new Set(["code-block", "alert", "tabs"]);

export interface ShownExample {
  component: ShownComponent;
  /** The component's name, in the language of the code. */
  title: string;
  /** What it does, in one line of the reader's language. */
  line: string;
  file: string;
  exampleTitle: string;
  code: string;
}

type Words = TranslationDictionary["home"]["showcase"];

/** One theme: the tokens' own scope (`.theme-light`, `.theme-dark`) around the example, whatever the page wears. */
function Island({ theme, label, children }: Readonly<{ theme: "light" | "dark"; label: string; children: ReactNode }>) {
  return (
    <fieldset aria-label={label} className={cn(`theme-${theme}`, "m-0 flex min-h-44 min-w-0 flex-col gap-5 border-0 bg-surface-0 p-5 text-fg sm:p-6")}>
      <p className="m-0 text-caption text-fg-secondary">{label}</p>
      <div className="flex min-w-0 grow items-center">
        <div className="w-full min-w-0">{children}</div>
      </div>
    </fieldset>
  );
}

function Specimen({ shown, words, version }: Readonly<{ shown: ShownExample; words: Words; version: string }>) {
  const Live = LIVE[shown.component];
  return (
    <figure className="m-0" aria-label={format(words.live, { title: shown.title, example: shown.exampleTitle })}>
      <div lang="en" className={cn("grid overflow-hidden rounded-lg border border-border-default", !WIDE.has(shown.component) && "sm:grid-cols-2")}>
        <Island theme="light" label={words.light}>
          <Live />
        </Island>
        <Island theme="dark" label={words.dark}>
          <Live />
        </Island>
      </div>
      <figcaption className="mt-3 max-w-[70ch] text-caption text-fg-secondary">{format(words.caption, { example: shown.exampleTitle, version })}</figcaption>
      <CodeBlock className="mt-5" aria-label={words.code} code={shown.code} language="tsx" file={shown.file} copyLabel={words.copy} copiedLabel={words.copied} />
    </figure>
  );
}

/** The site's own real thing: components of the registry rendered live by this page, in both themes, with their code. The first one is in
    the HTML; the list is across on a phone and down from 64rem, by the stylesheet, so nothing moves when the page wakes up. `english`:
    the names of the components are read as English on a page of another language. */
export function Showcase({ words, english, examples, version }: Readonly<{ words: Words; english: boolean; examples: readonly ShownExample[]; version: string }>) {
  return (
    <Section aria-labelledby="shown" spacing="sm">
      <h2 id="shown" className="sr-only">
        {words.title}
      </h2>
      {/* @ephemeral: which example is looked at, not a view of the site */}
      <Tabs.Root orientation={{ base: "horizontal", lg: "vertical" }} defaultValue={examples[0]?.component} className="gap-x-10 gap-y-5">
        <Tabs.List aria-label={words.label} className="max-[22.5rem]:gap-0 lg:w-84">
          {examples.map((shown) => (
            <Tabs.Trigger key={shown.component} value={shown.component} description={shown.line} className="max-[22.5rem]:px-2">
              <span lang={english ? "en" : undefined}>{shown.title}</span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {examples.map((shown) => (
          <Tabs.Content key={shown.component} value={shown.component} className="min-w-0">
            <Specimen shown={shown} words={words} version={version} />
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </Section>
  );
}
