import { useEffect, useMemo, useRef, useState } from 'react'
import Controls from './Controls.jsx'

export default function BarVisualizer({
  title,
  description,
  initialArray,
  framesGenerator,
  getBarClass,
  legend,
  accentLabel,
}) {
  const [inputArray, setInputArray] = useState(initialArray)
  const [frameIndex, setFrameIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(600)
  const intervalRef = useRef(null)

  const frames = useMemo(() => framesGenerator(inputArray), [framesGenerator, inputArray])
  const frame = frames[frameIndex]
  const maxValue = Math.max(...inputArray, 1)

  useEffect(() => {
    if (!isPlaying) return undefined

    intervalRef.current = setInterval(() => {
      setFrameIndex((prev) => {
        if (prev >= frames.length - 1) {
          setIsPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, speed)

    return () => clearInterval(intervalRef.current)
  }, [frames.length, isPlaying, speed])

  function handleReset() {
    setIsPlaying(false)
    setFrameIndex(0)
  }

  function handleShuffle() {
    const shuffled = [...inputArray].sort(() => Math.random() - 0.5)
    setIsPlaying(false)
    setFrameIndex(0)
    setInputArray(shuffled)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[1.75rem] border border-border bg-gradient-to-br from-panel to-[#11161d] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-teal-soft">{accentLabel}</p>
            <h1 className="text-2xl font-semibold text-white">{title}</h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted">{description}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-border/70 bg-bg/70 px-3 py-1.5 text-sm text-muted">
              step {frameIndex + 1} / {frames.length}
            </div>
            <button
              onClick={handleShuffle}
              className="rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-teal hover:text-amber"
            >
              ⤾ shuffle array
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-[1.5rem] border border-border bg-panel/80 p-5 shadow-inner">
        <div className="mb-4 flex items-center justify-between text-sm text-muted">
          <span>live trace</span>
          <span className="font-mono text-teal-soft">{frame.note}</span>
        </div>
        <div className="flex h-72 items-end gap-2 rounded-2xl border border-border/70 bg-bg/60 p-4">
          {frame.array.map((value, index) => (
            <div
              key={`${value}-${index}`}
              className={`flex flex-1 items-start justify-center rounded-t-lg pt-1 text-[11px] font-medium text-bg transition-all duration-300 ${getBarClass(frame, index)}`}
              style={{ height: `${Math.max(10, (value / maxValue) * 100)}%` }}
            >
              {value}
            </div>
          ))}
        </div>
      </div>

      <Controls
        currentIndex={frameIndex}
        totalFrames={frames.length}
        isPlaying={isPlaying}
        speed={speed}
        onStepBack={() => setFrameIndex((i) => Math.max(0, i - 1))}
        onStepForward={() => setFrameIndex((i) => Math.min(frames.length - 1, i + 1))}
        onPlayPause={() => setIsPlaying((p) => !p)}
        onSpeedChange={setSpeed}
        onReset={handleReset}
      />

      <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted">
        {legend.map((item) => (
          <span key={item.label}>
            <span className={`mr-1 inline-block h-3 w-3 rounded-sm ${item.color}`} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  )
}
