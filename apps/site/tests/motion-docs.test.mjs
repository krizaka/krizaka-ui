import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// The Motion section of ui.krizaka.com (Krizaka Motion roadmap, krizaka-lab#22): the principles, the one config
// vocabulary, the primitives that move, the reduced-motion policy, the budget, and how a motion is tested.
const page = readFileSync(new URL("../content/docs/foundations/motion.mdx", import.meta.url), "utf8");

test("states the config vocabulary every animated primitive follows", () => {
  for (const prop of ["speed", "duration", "easing", "stagger", "direction", "density", "trigger", "reducedMotion", "hue", "paused"]) assert.match(page, new RegExp(`\`${prop}\``), prop);
});

test("lists the primitives that move, with what they offer", () => {
  for (const name of ["EngineFlow", "Route", "Pulse", "NumberTicker", "TerminalReplay", "Stepper", "data-kz-arrive", "kz-grow", "`Toc`", "`ListShift`", "`StepTransition`"]) {
    assert.ok(page.includes(name), name);
  }
});

test("says what the conductor guarantees and what reduced motion keeps", () => {
  for (const phrase of ["data-offscreen", "MotionObserver", "requestAnimationFrame", "prefers-reduced-motion"]) assert.ok(page.includes(phrase), phrase);
});

test("asks for two tests of each motion, reduced motion off and on, and no longer sends anyone to the lab", () => {
  const testing = page.slice(page.indexOf("## Test a motion where it moves"));
  assert.match(testing, /reduced motion off/);
  assert.match(testing, /reduced motion on/);
  assert.doesNotMatch(page, /krizaka-lab|lab\.krizaka\.com/);
});

test("says that a beta is a trial, on its own path", () => {
  assert.match(page, /@krizaka\/ui\/beta\//);
});

test("keeps the page's own rules: no hover movement, no pointer light", () => {
  assert.match(page, /no pointer light/i);
});
