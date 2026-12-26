"use client";

// The old television of a shop page, loaded only by a page that draws it (krizaka-internal#8263): the hero and the video
// section import this small part, never `@krizaka/ui/retro-tv` itself. While its file loads, a box of the television's own
// ratio holds its place, so nothing moves when it arrives. A file that cannot be downloaded (an old tab after a deployment)
// takes nothing down: the box stays, and the page with it.
import type { RetroTvProps } from "@krizaka/ui/retro-tv";
import * as React from "react";

import { cn } from "../../cn";
import { useOnDemand } from "../on-demand";

const loadRetroTv = async () => (await import("@krizaka/ui/retro-tv")).RetroTv;

export type ShopTvProps = RetroTvProps;

/**
 * The television, on demand. Its props are `RetroTv`'s. It fills its container: give the width to the element around it, which
 * holds the box and the television alike.
 */
export function ShopTv(props: Readonly<ShopTvProps>) {
  const { Loaded: RetroTv, ask } = useOnDemand<RetroTvProps>(loadRetroTv);
  React.useEffect(ask, [ask]);
  return RetroTv ? <RetroTv {...props} /> : <div aria-hidden data-tv-box="" className={cn("aspect-[4/5] w-full", props.className)} />;
}
