// The colours of the drawn landscape: a daylight picture, the same in both themes (it is a drawing in its frame, as a photo is).
export const INK = "#26304a";
export const PINK = "#ef5d8f";
export const TEAL = "#2fb5b0";
export const AMBER = "#f6b73c";
export const VIOLET = "#7a5fd0";
export const BLUE = "#2a5e8d";
export const RED = "#dd3f2e";
export const GREEN = "#1b9a6c";
export const WHITE = "#fff";
export const WOOD = "#c99a78";
export const HAZE = "#dfeaf2";
export const GLASS = "#eaf6fb";
export const LAMP_LIGHT = "#fff6cf";
export const WINDOW_LIGHT = "#ffe9b0";

/** `from` tinted towards `to` by `share` (0 to 1), all `#rrggbb`. */
export function mix(from: string, to: string, share: number): string {
  const channel = (hex: string, at: number) => Number.parseInt(hex.slice(at, at + 2), 16);
  const mixed = [1, 3, 5].map((at) => Math.round(channel(from, at) + (channel(to, at) - channel(from, at)) * share));
  return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

const PRIME = 2147483647;
/** A repeatable draw of numbers from 0 to 1: the same landscape at each visit and in each capture. */
export function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % PRIME;
    return state / PRIME;
  };
}
