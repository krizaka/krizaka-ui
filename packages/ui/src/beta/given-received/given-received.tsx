// Client (a choice). One real example, what was given and what came back, side by side; two to four of them in tabs. The
// host passes every word and every result: the block holds none, and invents none.
import * as React from "react";

import { cn } from "../../cn";
import { useControllable } from "../../media";
import { FindingCard, type ProductFinding } from "../../product-page/blocks";
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "../../tabs";

export interface PairFinding extends ProductFinding {
  /** The finding explained, in one sentence. */
  text?: React.ReactNode;
}
export interface PairExample {
  /** A stable key. */
  id: string;
  /** Its tab. */
  tab: string;
  /** What was given, beside the word “Given”: the document's name. */
  detail?: React.ReactNode;
  /** What was given: text, with its passages marked by `MarkedText`. */
  given: React.ReactNode;
  /** The language of what was given, when it is not the page's. */
  givenLang?: string;
  /** What came back, in a few words. */
  verdict: React.ReactNode;
  /** The count, in a sentence (“Two clauses to check, eleven respected”). */
  count: React.ReactNode;
  /** Up to four findings; none: the example is respected. */
  findings?: readonly PairFinding[];
  /** What is not shown here (“And three others in the report”). */
  more?: React.ReactNode;
}
export interface GivenReceivedLabels {
  /** Above what was given. */
  given: string;
  /** Above what came back. */
  received: string;
  /** Said in place of the findings when there is none. */
  respected: string;
}

export interface GivenReceivedProps extends Omit<React.ComponentProps<"figure">, "children" | "defaultValue" | "onChange"> {
  /** What the examples are, for assistive technology (“Three leases, read”). */
  label: string;
  /** One to four examples. With one, no tab is drawn. */
  examples: readonly PairExample[];
  /** The block's own words, translated. */
  labels: GivenReceivedLabels;
  /** The example shown, when the host holds it. */
  value?: string;
  /** The example shown first. Default: the first one. */
  defaultValue?: string;
  /** Called with the example the reader opens. Lets the page change a word of its title. */
  onValueChange?: (id: string) => void;
  /** Under the pair: the day of the run, that the document is fictional. */
  caption?: React.ReactNode;
}

function Pair({ example, labels }: Readonly<{ example: PairExample; labels: GivenReceivedLabels }>) {
  const { detail, given, givenLang, verdict, count, findings = [], more } = example;
  return (
    <div className="kz-pair-sheet">
      <div className="kz-pair-given">
        <p className="kz-pair-label">
          <strong>{labels.given}</strong> {detail}
        </p>
        <div lang={givenLang} className="kz-pair-text">
          {given}
        </div>
      </div>
      <div className="kz-pair-received">
        <p className="kz-pair-label">
          <strong>{labels.received}</strong>
        </p>
        <p className="kz-pair-verdict">{verdict}</p>
        <p className="kz-pair-count">{count}</p>
        {findings.length > 0 ? (
          <ul>
            {findings.map(({ text, ...finding }) => (
              <li key={`${finding.title} ${finding.reference}`}>
                <FindingCard finding={finding} />
                {text && <p className="kz-pair-why">{text}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="kz-pair-respected">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            {labels.respected}
          </p>
        )}
        {more && <p className="kz-pair-more">{more}</p>}
      </div>
    </div>
  );
}

/** What was given and what came back: one example, or up to four in tabs. */
export function GivenReceived({ label, examples, labels, value, defaultValue, onValueChange, caption, className, ...props }: Readonly<GivenReceivedProps>) {
  const [shown, show] = useControllable(value, defaultValue ?? examples[0]!.id, onValueChange);
  // The marks are drawn by the pen when the reader opens an example; on the first one they are already there.
  const [opened, setOpened] = React.useState(false);
  const open = (id: string) => {
    setOpened(true);
    show(id);
  };
  const single = examples.length === 1;
  return (
    <figure aria-label={label} className={cn("kz-pair", className)} data-opened={opened ? "" : undefined} {...props}>
      {single ? (
        <Pair example={examples[0]!} labels={labels} />
      ) : (
        // @ephemeral: which example is open on a public home; the host can hold it (`value`), nobody shares its address
        <TabsRoot value={shown} onValueChange={open}>
          <TabsList aria-label={label} className="kz-pair-tabs">
            {examples.map((example) => (
              <TabsTrigger key={example.id} value={example.id}>
                {example.tab}
              </TabsTrigger>
            ))}
          </TabsList>
          {examples.map((example) => (
            <TabsContent key={example.id} value={example.id}>
              <Pair example={example} labels={labels} />
            </TabsContent>
          ))}
        </TabsRoot>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
