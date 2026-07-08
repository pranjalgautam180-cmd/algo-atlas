// This component knows NOTHING about quicksort, trees, or graphs.
// It only knows: "there is a current frame index, a max, and callbacks."
// That's what makes it reusable for every future visualizer.

export default function Controls({
  currentIndex,
  totalFrames,
  isPlaying,
  speed,
  onStepBack,
  onStepForward,
  onPlayPause,
  onSpeedChange,
  onReset,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[1.25rem] border border-border bg-panel/80 px-4 py-4 shadow-inner sm:px-5">
      <button
        onClick={onReset}
        className="text-sm text-muted transition-colors hover:text-amber"
        aria-label="Reset to start"
      >
        ⟲ reset
      </button>

      <button
        onClick={onStepBack}
        disabled={currentIndex === 0}
        className="rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-teal disabled:cursor-not-allowed disabled:opacity-30"
      >
        ← step
      </button>

      <button
        onClick={onPlayPause}
        className="rounded-full bg-amber px-4 py-1.5 text-sm font-medium text-bg transition-colors hover:bg-amber-soft"
      >
        {isPlaying ? '⏸ pause' : '▶ play'}
      </button>

      <button
        onClick={onStepForward}
        disabled={currentIndex === totalFrames - 1}
        className="rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-teal disabled:cursor-not-allowed disabled:opacity-30"
      >
        step →
      </button>

      <div className="ml-auto flex items-center gap-2 rounded-full border border-border/70 bg-bg/70 px-3 py-2 text-sm text-muted">
        <label htmlFor="speed">speed</label>
        <input
          id="speed"
          type="range"
          min="200"
          max="1500"
          step="100"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="accent-teal"
        />
      </div>
    </div>
  )
}
