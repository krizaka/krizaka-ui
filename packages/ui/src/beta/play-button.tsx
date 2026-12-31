// What the betas that move by themselves share: the button that stops them, always in sight.
import { cn } from "../cn";

/** Pause and play in one button of 44 px, named by what it does. */
export function PlayButton({ playing, labels, onToggle, className }: Readonly<{ playing: boolean; labels: { play: string; pause: string }; onToggle: () => void; className?: string }>) {
  return (
    <button type="button" aria-label={playing ? labels.pause : labels.play} onClick={onToggle} className={cn("kz-beta-play", className)}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
        <path d={playing ? "M4 3h4v12H4zM10 3h4v12h-4z" : "M5 2.5v13l10-6.5z"} />
      </svg>
    </button>
  );
}
