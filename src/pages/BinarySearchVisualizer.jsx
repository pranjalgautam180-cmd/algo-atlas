import { useMemo, useState } from 'react'
import Controls from '../components/Controls.jsx'
import { generateBinarySearchFrames } from '../algorithms/binarySearch.js'

const INITIAL_ARRAY = [1, 3, 5, 7, 9, 11, 13, 15]
const TARGET = 11

export default function BinarySearchVisualizer() {
  const [frameIndex, setFrameIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(700)
  const frames = useMemo(() => generateBinarySearchFrames(INITIAL_ARRAY, TARGET), [])
  const frame = frames[frameIndex]
  const maxValue = Math.max(...INITIAL_ARRAY, 1)

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-gradient-to-br from-panel to-[#11161d] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-soft">search</p>
        <h1 className="mt-2 text-2xl font-semibold text-white">Binary Search</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          The search range shrinks by half on every step until the target is found or ruled out.
        </p>
      </div>

      <div className="flex h-64 items-end gap-2 rounded-2xl border border-border bg-panel/80 p-6 shadow-inner">
        {frame.array.map((value, index) => (
          <div
            key={`${value}-${index}`}
            className={`flex flex-1 items-start justify-center rounded-t-lg pt-1 text-[11px] font-medium text-bg transition-all duration-300 ${
              frame.comparing.includes(index) ? 'bg-white' : 'bg-border'
            }`}
            style={{ height: `${(value / maxValue) * 100}%` }}
          >
            {value}
          </div>
        ))}
      </div>

      <p className="min-h-[1.5rem] text-sm font-mono text-teal-soft">{frame.note}</p>

      <Controls
        currentIndex={frameIndex}
        totalFrames={frames.length}
        isPlaying={isPlaying}
        speed={speed}
        onStepBack={() => setFrameIndex((i) => Math.max(0, i - 1))}
        onStepForward={() => setFrameIndex((i) => Math.min(frames.length - 1, i + 1))}
        onPlayPause={() => setIsPlaying((p) => !p)}
        onSpeedChange={setSpeed}
        onReset={() => setFrameIndex(0)}
      />

      <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted">
        <span><span className="mr-1 inline-block h-3 w-3 rounded-sm bg-white" /> current search window</span>
      </div>
    </div>
  )
}
