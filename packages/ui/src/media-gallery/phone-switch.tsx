// @krizaka/ui/pausable-loop. Client (the viewport's width). Draws ONE of two versions of a medium: `phone` below 48 rem,
// `children` from 48 rem. Only the version shown is mounted, so only its files are requested.
import * as React from "react";

import { focusStyle, type LoopFocus, type LoopLabels, type LoopSources, PausableLoop } from "./pausable-loop";

const PHONE = "(max-width: 47.99rem)";

const subscribe = (notify: () => void) => {
  const query = globalThis.matchMedia?.(PHONE);
  query?.addEventListener?.("change", notify);
  return () => query?.removeEventListener?.("change", notify);
};

/** `true` below 48 rem; follows a resize. The server's render is the wide one. */
export function useIsPhone(): boolean {
  return React.useSyncExternalStore(
    subscribe,
    () => globalThis.matchMedia?.(PHONE).matches ?? false,
    () => false,
  );
}

export type PhoneSwitchProps = {
  /** The version drawn below 48 rem. */
  phone: React.ReactNode;
  /** The version drawn from 48 rem. */
  children: React.ReactNode;
};

export function PhoneSwitch({ phone, children }: Readonly<PhoneSwitchProps>) {
  return <>{useIsPhone() ? phone : children}</>;
}

export type StillLoopProps = {
  poster: string;
  sources: LoopSources;
  /** What the recording shows; absent: the still is decorative. */
  alt?: string;
  focus?: LoopFocus;
  /** The id of the heading that names the recording. */
  heading: string;
  labels?: LoopLabels;
};

/** A recording over its still, filling its box (a frame's screen), with the pause control at the bottom end. */
export function StillLoop({ poster, sources, alt, focus, heading, labels }: Readonly<StillLoopProps>) {
  const Wrap = alt ? "figure" : "div";
  return (
    <Wrap className="absolute inset-0 m-0 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden" data-focus={focus ? "" : undefined} style={focus ? focusStyle(focus) : undefined}>
        <img src={poster} alt={alt ?? ""} className="h-full w-full object-cover" loading="lazy" />
      </div>
      <PausableLoop sources={sources} poster={poster} labels={labels} focus={focus} control="bottom-end" describedBy={heading} />
    </Wrap>
  );
}
