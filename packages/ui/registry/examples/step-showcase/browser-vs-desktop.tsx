import { DeviceFrame } from "@krizaka/ui/step-showcase";

const screen = <div className="grid h-full place-items-center bg-surface-2 text-sm text-fg-secondary">Screen</div>;

// A web app and a Mac app, told apart at a glance: the browser has an address field with a lock, the window a centred title.
export default function BrowserVsDesktop() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <DeviceFrame kind="browser" title="app.verikora.com">
        {screen}
      </DeviceFrame>
      <DeviceFrame kind="desktop" title="Verikora">
        {screen}
      </DeviceFrame>
    </div>
  );
}
