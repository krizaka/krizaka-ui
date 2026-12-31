import { type HistorySetting, SettingHistory } from "@krizaka/ui/beta/setting-history";

const settings: HistorySetting[] = [
  { id: "late", name: "Reminder of a late rent", min: 1, max: 15, value: 3, format: (days) => (days === 1 ? "1 day" : `${days} days`) },
  { id: "copy", name: "Copy to the owner", value: false, words: { on: "Yes", off: "No" } },
];

// Move the slider or the switch: the change is written down, what it was and what it is.
export default function SettingHistoryReminders() {
  return <SettingHistory settings={settings} past={[{ id: "late", name: "Reminder of a late rent", before: "5 days", after: "3 days" }]} />;
}
