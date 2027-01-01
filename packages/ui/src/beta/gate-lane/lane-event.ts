/** The name of the event a `GateLane` sends on `document` at each case shown; its `detail` is a `LaneCaseEvent`. */
export const LANE_CASE_EVENT = "kz:lane-case";
export interface LaneCaseEvent {
  /** The `id` of the case shown. */
  id: string;
}

/** Says which case the lane shows, and keeps it on the page for a block that mounts after the lane. */
export function sendLaneCase(id: string) {
  document.documentElement.dataset.kzLaneCase = id;
  document.dispatchEvent(new CustomEvent<LaneCaseEvent>(LANE_CASE_EVENT, { detail: { id } }));
}
/** The case the page's lane shows now, if it has shown one. */
export const shownLaneCase = (): string | undefined => document.documentElement.dataset.kzLaneCase;
