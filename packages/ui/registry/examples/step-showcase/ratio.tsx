import { DeviceFrame } from "@krizaka/ui/step-showcase";

const clip = <div className="grid h-full place-items-center bg-surface-2 text-sm text-fg-secondary">3 : 2 clip</div>;

// The screen takes the recording's ratio (here 3 : 2), so the clip is never letterboxed.
export default function Ratio() {
  return (
    <DeviceFrame kind="browser" title="app.verikora.com" ratio={3 / 2}>
      {clip}
    </DeviceFrame>
  );
}
