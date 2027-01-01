import { type HistorySetting, SettingHistory } from "@krizaka/ui/beta/setting-history";

const settings: HistorySetting[] = [
  { id: "size", name: "Largest file", min: 1, max: 100, value: 20, format: (size) => `${size} MB` },
  { id: "kept", name: "Kept after the end of a lease", min: 1, max: 7, value: 3, format: (years) => (years === 1 ? "1 year" : `${years} years`) },
];

// In one frame: each value in large figures with the two ends of its range, and under them what is not a choice.
export default function SettingHistoryCard() {
  return <SettingHistory look="card" settings={settings} aside={<p className="text-body-sm text-fg-secondary">Encryption is always on.</p>} />;
}
