// The steps of a journey and the event that names the one shown: what another block of the page needs to follow the
// scene, without its clock.
/** The six moments of a change, in order. */
export const JOURNEY_STEPS = ["ticket", "write", "refuse", "fix", "review", "arrive"] as const;
export type JourneyStepId = (typeof JOURNEY_STEPS)[number];

/** The name of the event a `JourneyScene` sends on `document` at each change; its `detail` is a `JourneyStepEvent`. */
export const JOURNEY_STEP_EVENT = "kz:journey-step";
export interface JourneyStepEvent {
  step: JourneyStepId;
  /** Whether the result of the step shows yet. */
  settled: boolean;
  /** Whether the clock runs. */
  running: boolean;
}
