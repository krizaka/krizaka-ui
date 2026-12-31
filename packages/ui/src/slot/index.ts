/** @krizaka/ui/slot — `Slot` (what `asChild` renders) and `VisuallyHidden` (a name for assistive technology only), from Radix. */
import { Slot as SlotPrimitive, VisuallyHidden as VisuallyHiddenPrimitive } from "radix-ui";

/**
 * Merges its props, `className` and `ref` into its only child: the engine of every `asChild`.
 * @deprecated Since 5.17.0, removed in 7.0.0: no product or site uses it.
 */
export const Slot = SlotPrimitive.Root;
/**
 * Hidden on screen, read by assistive technology.
 * @deprecated Since 5.17.0, removed in 7.0.0: no product or site uses it.
 */
export const VisuallyHidden = VisuallyHiddenPrimitive.Root;
