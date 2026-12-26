// The native theme: the @krizaka/tokens roles (dark, light), a product's overrides on top, the mode chosen by the app
// or followed from the system. Same names as the web `./theme` (`mode`, `setMode`, `ThemeProvider`, `useTheme`).
import { motion as tokenMotion, radius as tokenRadius, themes as tokenThemes } from "@krizaka/tokens/native";
import * as React from "react";
import { AccessibilityInfo, useColorScheme } from "react-native";

// The token values are inlined in dist/native.js (no dependency for the app); their types are spelled out here so the
// declarations stand alone. theme.test.tsx checks that they match @krizaka/tokens/native both ways.
export type ThemeName = "dark" | "light";

/** The colour roles of one theme (the @krizaka/tokens roles). */
export type Theme = {
  readonly surface0: string;
  readonly surface1: string;
  readonly surface2: string;
  readonly surface3: string;
  readonly media: string;
  readonly borderSubtle: string;
  readonly borderDefault: string;
  readonly borderStrong: string;
  readonly borderControl: string;
  readonly borderHover: string;
  readonly scrollbar: string;
  readonly textTitle: string;
  readonly textPrimary: string;
  readonly textSecondary: string;
  readonly textMuted: string;
  readonly textOnMedia: string;
  readonly accent: string;
  readonly accentHover: string;
  readonly accentSoft: string;
  readonly accentText: string;
  readonly accent2: string;
  readonly onAccent: string;
  readonly ring: string;
  readonly brandGradientFrom: string;
  readonly brandGradientVia: string;
  readonly brandGradientTo: string;
  readonly success: string;
  readonly successText: string;
  readonly warning: string;
  readonly warningText: string;
  readonly danger: string;
  readonly dangerText: string;
  readonly info: string;
  readonly infoText: string;
  /** Tag markers (krizaka-ui#627; @krizaka/organize `MARKERS`): the dot reads ≥ 3:1, the text role ≥ 4.5:1. */
  readonly tagBlue: string;
  readonly tagBlueText: string;
  readonly tagGreen: string;
  readonly tagGreenText: string;
  readonly tagAmber: string;
  readonly tagAmberText: string;
  readonly tagRed: string;
  readonly tagRedText: string;
  readonly tagViolet: string;
  readonly tagVioletText: string;
  readonly tagGray: string;
  readonly tagGrayText: string;
  readonly scrim: string;
  readonly scrimStrong: string;
  readonly overlay: string;
  /** Status tints (a badge, an alert): the primary text reads ≥ 4.5:1 on them. */
  readonly successSoft: string;
  readonly warningSoft: string;
  readonly dangerSoft: string;
  /** The material (BRAND.md §6): the top of a raised surface catches the light… */
  readonly surfaceSheen: string;
  /** …the bottom of a fill is shaded a little… */
  readonly fillShade: string;
  /** …and a 1-pt edge of light runs along the top of what is raised (`edgeOnFill` on an accent fill)… */
  readonly edgeLight: string;
  readonly edgeOnFill: string;
  /** …what you fill (a field, a track) is a well. */
  readonly edgeWell: string;
  /** What floats over the screen (a toast, a sheet): an opaque sheet since Cahier (ADR-004). */
  readonly glassBg: string;
  readonly glassBorder: string;
  /** The notebook (Cahier, ADR-004): the ruling, the red margin, the specimen tag. */
  readonly paperRuleMajor: string;
  readonly paperRuleMinor: string;
  readonly paperRuleMargin: string;
  readonly paperTag: string;
  readonly paperTagEdge: string;
  readonly paperTagInk: string;
  /** The dot-grid and kraft papers (krizaka-ui#600). */
  readonly paperDot: string;
  readonly paperKraft: string;
  readonly paperKraftInk: string;
};

/** Corner radii, in points. */
export type Radius = {
  readonly xs: number;
  readonly sm: number;
  readonly md: number;
  readonly lg: number;
  readonly xl: number;
  readonly "2xl": number;
  readonly full: number;
};
/**
 * Motion: the cubic-bezier control points of the platform's ease (`Easing.bezier(...motion.ease)`), the short spring of
 * what answers the hand, and the micro-interaction durations in ms — `useTheme()` gives 0 ms when the system reduces motion.
 */
export type Motion = {
  readonly ease: readonly [number, number, number, number];
  readonly spring: readonly [number, number, number, number];
  readonly duration: { readonly instant: number; readonly fast: number; readonly base: number };
};

const themes: Readonly<Record<ThemeName, Theme>> = tokenThemes;
const radius: Radius = tokenRadius;
const motion: Motion = tokenMotion;
const stillMotion: Motion = { ...motion, duration: { instant: 0, fast: 0, base: 0 } };

export type Mode = "dark" | "light" | "system";

/** A product's colour roles per theme (e.g. `nativeTheme` of a product design system): only the roles it changes. */
export type ThemeOverrides = { readonly dark?: Partial<Theme>; readonly light?: Partial<Theme> };

/** Font families, when the app has loaded them (`expo-font`…). Absent: the system font. */
export type ThemeFonts = { readonly sans?: string; readonly display?: string; readonly mono?: string };

/**
 * A touch the hand feels: `selection` (a wheel's value, a slider's step, a radio picked), `impact` (a tactile button
 * pressed in), `success` / `warning` (an outcome).
 */
export type HapticKind = "selection" | "impact" | "success" | "warning";

/** The screen's safe-area insets, in points (`useSafeAreaInsets()` of react-native-safe-area-context). */
export type Insets = { readonly top: number; readonly right: number; readonly bottom: number; readonly left: number };

const NO_INSETS: Insets = { top: 0, right: 0, bottom: 0, left: 0 };

export type ThemeContextValue = {
  /** The chosen mode: dark, light or follow the system. */
  mode: Mode;
  setMode: (mode: Mode) => void;
  /** The resolved scheme: what `mode` gives on this device right now. */
  scheme: ThemeName;
  /** The colour roles of the resolved scheme, overrides applied. */
  theme: Theme;
  radius: Radius;
  motion: Motion;
  fonts: ThemeFonts;
  /** Plays a haptic (the app's `haptics`, through expo-haptics or another module); nothing without one. */
  haptic: (kind: HapticKind) => void;
  /** The safe-area insets the app passed (zero by default): the tab bar, the header and the FAB keep clear of them. */
  insets: Insets;
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);
const noop = () => undefined;

function resolve(mode: Mode, system: string | null | undefined): ThemeName {
  if (mode === "system") return system === "light" ? "light" : "dark";
  return mode;
}

export type ThemeProviderProps = {
  children: React.ReactNode;
  /** Controlled mode (with `onModeChange`). */
  mode?: Mode;
  /** Uncontrolled: the mode before the user picks one. Default: follow the system. */
  defaultMode?: Mode;
  /** Every change of mode — the app persists it (no storage dependency here). */
  onModeChange?: (mode: Mode) => void;
  /** The product's roles over the platform's, per theme. */
  overrides?: ThemeOverrides;
  /** Font families the app has loaded (`expo-font`…); absent: the system font. */
  fonts?: ThemeFonts;
  /**
   * Plays the haptics of the controls (a wheel's tick, a slider's step, a tactile button). The platform has no module:
   * the app passes one — `(kind) => kind === "selection" ? Haptics.selectionAsync() : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)`
   * with expo-haptics. Absent: no haptics.
   */
  haptics?: (kind: HapticKind) => void;
  /** The safe-area insets (`useSafeAreaInsets()` of react-native-safe-area-context): bars and floating buttons keep clear of them. */
  insets?: Insets;
};

/** Once, at the root of the app. Without it, `useTheme()` follows the system with the platform's roles. */
export function ThemeProvider({ children, mode: controlled, defaultMode = "system", onModeChange, overrides, fonts, haptics, insets }: Readonly<ThemeProviderProps>) {
  const system = useColorScheme();
  const [own, setOwn] = React.useState<Mode>(defaultMode);
  const mode = controlled ?? own;
  const setMode = React.useCallback(
    (next: Mode) => {
      if (controlled === undefined) setOwn(next);
      onModeChange?.(next);
    },
    [controlled, onModeChange],
  );
  const scheme = resolve(mode, system);
  const override = overrides?.[scheme];
  const reduce = useReducedMotion();
  const theme = React.useMemo(() => (override ? { ...themes[scheme], ...override } : themes[scheme]), [scheme, override]);
  const value = React.useMemo<ThemeContextValue>(
    () => ({ mode, setMode, scheme, theme, radius, motion: reduce ? stillMotion : motion, fonts: fonts ?? {}, haptic: haptics ?? noop, insets: insets ?? NO_INSETS }),
    [mode, setMode, scheme, theme, fonts, reduce, haptics, insets],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** The current theme: `{ mode, setMode, scheme, theme, radius, motion, fonts }`. */
export function useTheme(): ThemeContextValue {
  const context = React.useContext(ThemeContext);
  const system = useColorScheme();
  if (context) return context;
  const scheme = resolve("system", system);
  return { mode: "system", setMode: noop, scheme, theme: themes[scheme], radius, motion, fonts: {}, haptic: noop, insets: NO_INSETS };
}

/** True while the system asks to reduce motion: every loop and transition of /native stops. */
export function useReducedMotion(): boolean {
  const [reduce, setReduce] = React.useState(false);
  React.useEffect(() => {
    let alive = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (alive) setReduce(value);
    });
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduce);
    return () => {
      alive = false;
      subscription.remove();
    };
  }, []);
  return reduce;
}

/** A role at a lower opacity (`#rrggbb` → `rgba()`): the soft tints of the status tones. Other forms pass through. */
export function alpha(color: string, opacity: number): string {
  const hex = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color);
  if (!hex) return color;
  const [r, g, b] = hex.slice(1).map((part) => Number.parseInt(part, 16));
  return `rgba(${r},${g},${b},${opacity})`;
}

/** An id usable in an SVG `url(#…)` reference, unique per instance. */
export function useSvgId(prefix: string): string {
  return `${prefix}${React.useId().replaceAll(/[^a-zA-Z0-9_-]/g, "")}`;
}
