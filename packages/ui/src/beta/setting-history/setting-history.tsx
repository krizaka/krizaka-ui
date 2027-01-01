// Client (settings, a list). Settings whose changes are written down: each committed change adds one line on top, what it
// was and what it is. A demonstration on a public page: it saves nothing.
import * as React from "react";

import { cn } from "../../cn";
import { useInView, useLatest } from "../../media";
import { Slider } from "../../slider";
import { Switch } from "../../switch";

/** How many lines stay in the list. */
const KEPT = 4;

interface Named {
  /** A stable key. */
  id: string;
  /** The setting's name. */
  name: string;
}
export interface RangeSetting extends Named {
  min: number;
  max: number;
  step?: number;
  /** Where it starts. */
  value: number;
  /** The value in words (“5 days”). Default: the number. */
  format?: (value: number) => string;
}
export interface OnOffSetting extends Named {
  /** Where it starts. */
  value: boolean;
  /** Its two values in words. */
  words: { on: string; off: string };
}
export type HistorySetting = RangeSetting | OnOffSetting;

export interface SettingChange {
  /** The setting's key. */
  id: string;
  name: string;
  before: string;
  after: string;
}
export interface SettingHistoryLabels {
  /** The list's title. */
  history: string;
  /** In place of the list, before the first change. */
  empty: string;
  /** Between the two values, for a reader who does not see the arrow. */
  to: string;
}
export const settingHistoryLabels: SettingHistoryLabels = { history: "History", empty: "No change yet.", to: "to" };

export interface SettingHistoryProps extends Omit<React.ComponentProps<"div">, "children" | "onChange"> {
  /**
   * `plain`: the settings on the page. `card`: in one frame, each value in large figures and its two ends under the track.
   * @default "plain"
   */
  look?: "plain" | "card";
  /** Under the settings, in the same frame: what is fixed beside them. */
  aside?: React.ReactNode;
  /** The settings the reader can change. */
  settings: readonly HistorySetting[];
  /** Lines already in the list, the latest first. */
  past?: readonly SettingChange[];
  /** One change the block makes by itself, once, when it comes into view and nobody touched it. */
  shows?: { id: string; value: number | boolean };
  /** Called at each committed change of the reader. */
  onChange?: (change: SettingChange) => void;
  /** The block's own words, translated. */
  labels?: SettingHistoryLabels;
}

type Value = number | boolean;
type Values = Readonly<Record<string, Value>>;
interface Line extends SettingChange {
  readonly key: number;
}

const isOnOff = (setting: HistorySetting): setting is OnOffSetting => "words" in setting;
function inWords(setting: HistorySetting, value: Value): string {
  if (isOnOff(setting)) {
    return value ? setting.words.on : setting.words.off;
  }
  return setting.format?.(Number(value)) ?? String(value);
}

/** The committed values and their history: a change that changes nothing writes nothing. */
function useHistory({ settings, past, onChange }: Readonly<Pick<SettingHistoryProps, "settings" | "onChange"> & { past: readonly SettingChange[] }>) {
  const [held, setHeld] = React.useState<Values>(() => Object.fromEntries(settings.map((one) => [one.id, one.value])));
  const [lines, setLines] = React.useState<readonly Line[]>(() => past.map((one, i) => ({ ...one, key: -1 - i })));
  const [said, setSaid] = React.useState<SettingChange | null>(null);
  const commit = (setting: HistorySetting, value: Value, byReader: boolean) => {
    if (held[setting.id] === value) {
      return;
    }
    const change = { id: setting.id, name: setting.name, before: inWords(setting, held[setting.id]!), after: inWords(setting, value) };
    setHeld({ ...held, [setting.id]: value });
    setLines([{ ...change, key: Math.max(0, ...lines.map(({ key }) => key)) + 1 }, ...lines].slice(0, KEPT));
    if (byReader) {
      setSaid(change);
      onChange?.(change);
    }
  };
  return { held, lines, said, commit };
}

interface ControlProps {
  ends: boolean;
  setting: HistorySetting;
  held: Value;
  onTouch: () => void;
  onCommit: (value: Value) => void;
}
function Control({ ends, setting, held, onTouch, onCommit }: Readonly<ControlProps>) {
  // Where the thumb is while it is dragged; the history only knows where it was let go.
  const [dragged, setDragged] = React.useState<number | null>(null);
  if (isOnOff(setting)) {
    return (
      <Switch checked={Boolean(held)} onCheckedChange={onCommit}>
        {setting.name}
      </Switch>
    );
  }
  const move = (value: number) => {
    onTouch();
    setDragged(value);
  };
  const drop = (value: number) => {
    setDragged(null);
    onCommit(value);
  };
  const marks = ends ? [setting.min, setting.max].map((value) => ({ value, label: inWords(setting, value) })) : undefined;
  return <Slider marks={marks} label={setting.name} showLabel tone="solid" size="lg" min={setting.min} max={setting.max} step={setting.step} value={dragged ?? Number(held)} formatValue={(value) => inWords(setting, value)} onValueChange={move} onValueCommit={drop} />;
}

/** Settings, and the line each change leaves: its name, what it was, what it is. */
export function SettingHistory({ look = "plain", aside, settings, past = [], shows, onChange, labels = settingHistoryLabels, className, ...props }: Readonly<SettingHistoryProps>) {
  const { held, lines, said, commit } = useHistory({ settings, past, onChange });
  const root = React.useRef<HTMLDivElement>(null);
  const [touched, setTouched] = React.useState(false);
  const show = useLatest(() => {
    const setting = settings.find((one) => one.id === shows?.id);
    if (setting && shows) {
      commit(setting, shows.value, false);
    }
  });
  useInView(
    root,
    (visible) => {
      if (visible) {
        setTouched(true);
        show.current();
      }
    },
    Boolean(shows) && !touched,
  );
  const title = React.useId();
  return (
    <div ref={root} className={cn("kz-settings", className)} data-look={look === "card" ? look : undefined} {...props}>
      <div className="kz-settings-controls">
        {settings.map((setting) => (
          <Control
            key={setting.id}
            ends={look === "card"}
            setting={setting}
            held={held[setting.id]!}
            onTouch={() => setTouched(true)}
            onCommit={(value) => {
              setTouched(true);
              commit(setting, value, true);
            }}
          />
        ))}
        {aside}
      </div>
      <div className="kz-settings-history">
        <p id={title}>{labels.history}</p>
        {lines.length === 0 && <p className="kz-settings-empty">{labels.empty}</p>}
        <ol aria-labelledby={title}>
          {lines.map(({ key, name, before, after }) => (
            <li key={key} data-new={key > 0 ? "" : undefined}>
              <span>{name}</span> <span className="kz-settings-before">{before}</span> <span aria-hidden="true">→</span> <span className="sr-only">{labels.to}</span> <strong>{after}</strong>
            </li>
          ))}
        </ol>
      </div>
      <output className="sr-only">
        {said ? `${said.name}: ${said.before} ${labels.to} ${said.after}` : ""}
      </output>
    </div>
  );
}
