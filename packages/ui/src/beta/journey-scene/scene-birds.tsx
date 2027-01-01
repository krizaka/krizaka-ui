// The four birds of the story, the real mascots, standing where the picture leaves them a place. They are drawn once in
// each mood they need; the scene shows one, so nothing is rendered again while the train rolls.
import * as React from "react";

import { Mascot, type MascotBird, type MascotMood } from "../../mascots";
import type { Spot, Spots } from "./world";

type SceneBird = keyof Pick<Spots, "duck" | "falcon" | "owl" | "pigeon">;
/** What each bird shows: its usual mood, then the others by name. */
const MOODS: Record<SceneBird, readonly MascotMood[]> = {
  duck: ["welcome", "error", "success"],
  falcon: ["error", "success"],
  owl: ["thinking", "success"],
  pigeon: ["welcome", "success"],
};
const BIRDS = Object.keys(MOODS) as SceneBird[];

export type BirdMoods = Record<SceneBird, MascotMood>;

/** Puts one bird on its spot, out of sight when its place is off the picture. */
function place(element: HTMLElement, spot: Spot, mood: MascotMood, width: number) {
  const { style } = element;
  style.width = `${spot.width}px`;
  style.height = `${spot.height}px`;
  style.translate = `${spot.left.toFixed(1)}px ${spot.top.toFixed(1)}px`;
  style.visibility = spot.left > width || spot.left < -200 ? "hidden" : "visible";
  style.setProperty("--kz-bird", `${spot.bird}px`);
  element.dataset.mood = mood;
  element.toggleAttribute("data-framed", spot.framed === true);
}
export function placeBirds(scene: HTMLElement, spots: Spots, moods: BirdMoods) {
  for (const element of scene.querySelectorAll<HTMLElement>("[data-scene-bird]")) {
    const bird = element.dataset.sceneBird as SceneBird;
    place(element, spots[bird], moods[bird], scene.clientWidth);
  }
}

export const SceneBirds = React.memo(function SceneBirds({ animated }: Readonly<{ animated: boolean }>) {
  return BIRDS.map((bird) => (
    <span key={bird} className="kz-scene-bird" data-scene-bird={bird}>
      {MOODS[bird].map((mood) => (
        <Mascot key={mood} bird={bird satisfies MascotBird} mood={mood} tone="own" size={100} animated={animated} life={mood === "welcome"} data-shows={mood} />
      ))}
    </span>
  ));
});
