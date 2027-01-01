// The colours of the drawn scene: a station at the blue hour, lit by lanterns. The same night in both themes (it is a
// drawing in its frame, as a photo is). Only the birds, which are not drawn here, carry a bright colour.
export const INK = "#0b1633";
export const NIGHT = "#0a1330";
export const DUSK = "#14285a";
export const HORIZON = "#3c5e93";
export const HILL = "#223d72";
export const HILL_NEAR = "#1d3566";
export const TOWN = "#162b57";
export const WALL = "#11224a";
export const WALL_EDGE = "#274574";
export const PANE = "#1b3361";
export const ENGINE = "#1f3f72";
export const CREAM = "#f3ead3";
export const GOLD = "#e9b44c";
export const BRASS = "#8c6e21";
export const LAMP_LIGHT = "#ffe9b0";
export const WINDOW_LIGHT = "#f6c76b";
export const RED = "#ff5a4d";
export const GREEN = "#3ddc97";
export const ARM = "#d8483c";
export const SNOW = "#eef3fb";
export const STEEL = "#a9bddb";
export const SLEEPER = "#4f668d";
export const WHITE = "#fff";

/** Two colours of the palette, `share` of the second in the first. */
export function mix(from: string, to: string, share: number): string {
  const channel = (color: string, at: number) => Number.parseInt(color.slice(at, at + 2), 16);
  const one = (at: number) => Math.round(channel(from, at) + (channel(to, at) - channel(from, at)) * share);
  return `rgb(${one(1)},${one(3)},${one(5)})`;
}
/** A colour of the palette, seen through: `#rrggbb` and a share from 0 to 1. */
export function faded(color: string, share: number): string {
  const channel = (at: number) => Number.parseInt(color.slice(at, at + 2), 16);
  return `rgba(${channel(1)},${channel(3)},${channel(5)},${share.toFixed(3)})`;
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
/** A number from 0 to 1 that belongs to a place: the same house each time the road passes it. */
export function fixed(place: number, salt: number): number {
  const v = Math.sin(place * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
}
