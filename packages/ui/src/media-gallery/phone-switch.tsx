// @krizaka/ui/pausable-loop. Client (the viewport's width). Draws ONE of two versions of a medium: `phone` below 48 rem,
// `children` from 48 rem. Only the version shown is mounted, so only its files are requested.
import * as React from "react";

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
