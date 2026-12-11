// Server-safe. The frame a product's recording plays in: a phone, a browser window or a macOS window — drawn with the
// tokens (no image), so it follows dark and light. The content fills the screen area (`object-cover` media).
import * as React from "react";

import { cn } from "../cn";
import { LockGlyph } from "../glyphs";

export type DeviceKind = "phone" | "browser" | "desktop";

export interface DeviceFrameProps extends React.ComponentProps<"div"> {
  /** The device: a phone, a browser window or a macOS window. */
  kind: DeviceKind;
  /** The browser's address or the window's title (“dev.sovkora.com”, “Sovkora”). */
  title?: string;
  /** The screen's width / height (a recording's 3 / 2 = 1.5): the screen takes it instead of the device's usual ratio. Phone included. */
  ratio?: number;
}

const screen: Record<DeviceKind, string> = {
  phone: "aspect-[9/19.5]",
  browser: "aspect-[16/10]",
  desktop: "aspect-[16/10]",
};

/** The screen's ratio: the content's when given, else the device's. */
function screenProps(kind: DeviceKind, ratio: number | undefined) {
  return ratio ? { className: "", style: { aspectRatio: String(ratio) } } : { className: screen[kind], style: undefined };
}

/** The bar of a browser (an address field with a lock, always) or of a macOS window (the title, centred on the whole bar). */
function FrameBar({ kind, title }: Readonly<{ kind: "browser" | "desktop"; title?: string }>) {
  return (
    <div data-frame-bar aria-hidden className="relative flex h-8 items-center gap-1.5 border-b border-border-subtle bg-surface-2 px-3">
      <span className="h-2.5 w-2.5 rounded-full bg-danger/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
      {kind === "browser" ? (
        <span data-frame-field className="mx-auto flex min-w-0 max-w-[70%] flex-1 items-center gap-1.5 rounded-md bg-surface-1 px-2.5 py-0.5 text-fg-secondary">
          <LockGlyph className="h-3 w-3 shrink-0" />
          <span className="truncate font-mono text-[11px]">{title}</span>
        </span>
      ) : (
        title && (
          <span data-frame-title className="pointer-events-none absolute inset-x-16 truncate text-center text-xs font-semibold text-fg-secondary">
            {title}
          </span>
        )
      )}
    </div>
  );
}

/** A phone, a browser window or a macOS window around a screen of content. */
export function DeviceFrame({ kind, title, ratio, className, children, ...props }: Readonly<DeviceFrameProps>) {
  const area = screenProps(kind, ratio);
  if (kind === "phone") {
    return (
      <div data-device="phone" className={cn("relative mx-auto w-full max-w-[18rem] rounded-[2.4rem] border border-border-strong bg-surface-3 p-2 shadow-2xl", className)} {...props}>
        <div data-frame-screen style={area.style} className={cn("relative overflow-hidden rounded-[1.9rem] bg-surface-0", area.className)}>
          {children}
          <span aria-hidden className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-surface-3" />
        </div>
      </div>
    );
  }
  return (
    <div data-device={kind} className={cn("relative w-full overflow-hidden rounded-xl border border-border-default bg-surface-1 shadow-2xl", className)} {...props}>
      <FrameBar kind={kind} title={title} />
      <div data-frame-screen style={area.style} className={cn("relative overflow-hidden bg-surface-0", area.className)}>
        {children}
      </div>
    </div>
  );
}
