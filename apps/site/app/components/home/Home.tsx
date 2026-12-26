import { footerFor } from "@krizaka/org";
import { Button } from "@krizaka/ui/button";
import { CodeBlock, CodeTabs } from "@krizaka/ui/code-block";
import { DescriptionList } from "@krizaka/ui/description-list";
import { List } from "@krizaka/ui/list";
import { Section } from "@krizaka/ui/page";
import { PageHero } from "@krizaka/ui/page-hero";
import Link from "next/link";
import { type CSSProperties, Fragment } from "react";

import { homePackages } from "@/lib/home-packages";
import { format, getDictionary, type Locale } from "@/lib/i18n";
import { NATIVE_INSTALL, WEB_INSTALL, WEB_STYLESHEET } from "@/lib/install";
import { packageVersion } from "@/lib/package-version";
import { SHOWN_COMPONENTS } from "@/lib/shown-components";
import { exampleSource, getRegistryItem } from "@/lib/ui-registry";
import { GET_STARTED_PATH, localePath } from "@/lib/urls";

import { SHOWN_EXAMPLES } from "./examples";
import { Showcase, type ShownExample } from "./Showcase";

type Words = ReturnType<typeof getDictionary>["home"];

/** The examples the page shows: their titles and their code are the registry's. */
function shownExamples(words: Words): ShownExample[] {
  return SHOWN_EXAMPLES.map(({ component, example: name }) => {
    const item = getRegistryItem(component);
    const example = item.web?.examples.find((one) => one.name === name);
    if (!example) {throw new Error(`the home shows ${component}/${name}, which the registry does not have`);}
    return { component, title: item.title, line: words.showcase.lines[component], file: `${name}.tsx`, exampleTitle: example.title, code: exampleSource(example) };
  });
}

/** The page's one action, the same in the hero and at the end: a link to the first guide. */
function Install({ locale, words }: Readonly<{ locale: Locale; words: Words }>) {
  return (
    <Button asChild variant="primary" size="lg" className="justify-self-start">
      <Link href={localePath(locale, GET_STARTED_PATH)}>{words.hero.action}</Link>
    </Button>
  );
}

/** The state of the library, in the page's own type: its sentences break between them, never inside one. */
function State({ sentences, className = "" }: Readonly<{ sentences: readonly string[]; className?: string }>) {
  return (
    <p className={`m-0 text-body-sm text-fg-secondary ${className}`} data-state-of-the-library="">
      {sentences.map((sentence, index) => (
        <Fragment key={sentence}>
          {index > 0 && " "}
          <span className="inline-block">{sentence}</span>
        </Fragment>
      ))}
    </p>
  );
}

/** Whole sentences between hairlines. */
const Sentences = ({ rows, label }: Readonly<{ rows: readonly string[]; label: string }>) => <List variant="plain" aria-label={label} items={rows} getId={(row) => row} row={(title) => ({ title })} />;

/** The home of ui.krizaka.com: the boards `accueil-*`, section for section and word for word (krizaka-internal#8113). */
export function Home({ locale }: Readonly<{ locale: Locale }>) {
  const words = getDictionary(locale).home;
  const copy = { copyLabel: words.showcase.copy, copiedLabel: words.showcase.copied };
  const { license } = footerFor("ui");
  const state = words.hero.state.map((sentence) => format(sentence, { licence: license || "" }));
  const guide = localePath(locale, GET_STARTED_PATH);
  return (
    <main id="content">
      <PageHero
        backdrop="none"
        asideOn="after"
        style={{ "--kz-hero-top": "clamp(2.5rem, 7vw, 5rem)", "--kz-hero-bottom": "0.5rem" } as CSSProperties}
        title={words.hero.title.map((line, index) => (
          <Fragment key={line}>
            {index > 0 && " "}
            <span className="md:block">{line}</span>
          </Fragment>
        ))}
        aside={
          <div className="grid max-w-120 gap-4">
            <p className="m-0 text-body-lg text-fg-secondary">{words.hero.lead}</p>
            <State sentences={state} />
            <Install locale={locale} words={words} />
          </div>
        }
      />

      <Showcase words={words.showcase} english={locale !== "en"} examples={shownExamples(words)} version={packageVersion("ui")} />

      <Section id="install" layout="split" title={words.install.title} lead={words.install.lead}>
        <CodeTabs
          label={words.install.platform}
          tabs={[
            { id: "web", label: words.install.web, content: <CodeBlock code={WEB_INSTALL} language="bash" file={words.install.terminal} {...copy} /> },
            { id: "native", label: words.install.native, content: <CodeBlock code={NATIVE_INSTALL} language="bash" file={words.install.terminal} {...copy} /> },
          ]}
        />
        <p className="mt-8 mb-3 text-body-md text-fg-secondary">{words.install.styles}</p>
        <CodeBlock code={WEB_STYLESHEET.code} language="css" file={WEB_STYLESHEET.file} {...copy} />
        <p className="mt-6 mb-0">
          <Button asChild variant="ghost" className="-ml-3 min-h-11">
            <Link href={guide}>{words.install.more}</Link>
          </Button>
        </p>
      </Section>

      <Section id="packages" layout="split" title={words.packages.title} lead={words.packages.lead}>
        <DescriptionList
          layout="rows"
          aria-label={words.packages.label}
          items={homePackages().map((one) => ({
            id: one.id,
            term: (
              <Link href={localePath(locale, one.path)} className="font-mono font-normal text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent">
                {one.name}
              </Link>
            ),
            details: words.packages.rows[one.id],
            hint: format(words.packages.version, { version: one.version }),
          }))}
        />
      </Section>

      <Section id="rules" layout="split" title={words.rules.title}>
        <Sentences rows={words.rules.rows} label={words.rules.title} />
      </Section>

      <Section id="limits" layout="split" title={words.limits.title}>
        <Sentences rows={words.limits.rows.map((row) => format(row, { count: SHOWN_COMPONENTS.length }))} label={words.limits.title} />
      </Section>

      <Section id="start" title={words.closing.title} lead={words.closing.lead}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 max-sm:flex-col max-sm:items-start">
          <Install locale={locale} words={words} />
          {/* On a phone the ghost button keeps its words on the left edge and its box (and its focus ring) inside the window. */}
          <Button asChild variant="ghost" size="lg" className="max-sm:-ml-3 max-sm:px-3">
            <Link href={localePath(locale, "/components")}>{words.closing.components}</Link>
          </Button>
        </div>
        <State className="mt-5" sentences={state} />
      </Section>
    </main>
  );
}
