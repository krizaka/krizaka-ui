import type { MarkId } from "@krizaka/ui";

/** The marks the brand page shows (/docs/ui/brand-marks), in the order of the founder's sheet (krizaka-internal#3845, #7459). */
export const BRAND_MARKS = ["krizaka", "kridoc", "agents", "sovkora", "verikora", "folioviv"] as const satisfies readonly MarkId[];
