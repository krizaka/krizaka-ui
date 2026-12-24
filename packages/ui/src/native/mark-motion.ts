import { useEffect, useState } from "react";
import { AccessibilityInfo, Animated, Easing } from "react-native";

import type { MarkTheme } from "../marks/drawing";

export interface NativeMarkProps {
  /** Width and height in points; below 32 the mark draws its small drawing. */
  size?: number;
  /** A slow breath of the whole mark (a loader, a splash); always still when the system asks to reduce motion. */
  animated?: boolean;
  /** An accessible name (the mark becomes an image); without it the mark is decorative. */
  title?: string;
  /** The colours of one theme, pinned; without it the mark follows the theme (`useTheme().scheme`). */
  theme?: MarkTheme;
  /**
   * @deprecated No effect since the 2026-12 marks (krizaka-internal#7459): they have no orbit or ring to colour. Kept so
   * no app breaks; removed in the next major.
   */
  neutral?: string;
}

/** An image with a name, or hidden from assistive technology. */
export const markA11y = (title?: string) =>
  title
    ? { accessible: true, accessibilityRole: "image" as const, accessibilityLabel: title }
    : { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" as const };

/**
 * The breath of a native mark, on the native driver: its opacity, 1 → .85 → 1 over 3.2 s. Nothing starts when
 * `animated` is false or the system reduces motion; at rest the mark is whole.
 */
export function useMarkBreath(animated: boolean) {
  const [breath] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!animated) {
      return;
    }
    let loop: Animated.CompositeAnimation | undefined;
    let cancelled = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce || cancelled) {
        return;
      }
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(breath, { toValue: 1, duration: 1600, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(breath, { toValue: 0, duration: 1600, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ]),
      );
      loop.start();
    });
    return () => {
      cancelled = true;
      loop?.stop();
    };
  }, [animated, breath]);
  return { Animated, breathStyle: { opacity: breath.interpolate({ inputRange: [0, 1], outputRange: [1, 0.85] }) } };
}
