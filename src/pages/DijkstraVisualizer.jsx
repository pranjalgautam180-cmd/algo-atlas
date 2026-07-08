import { useMemo, useState } from 'react'
import Controls from '../components/Controls.jsx'
import { generateDijkstraFrames } from '../algorithms/dijkstra.js'

const GRAPH = {
  A: { B: 4, C: 2 },
  B: { D: 5, E: 10 },
  C: { B: 1, D: 8, E: 3 },
  D: { E: 1 },
  E: {},
}

export default function DijkstraVisualizer() {
  const [frameIndex, setFrameIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(800)
  const frames = useMemo(() => generateDijkstraFrames(GRAPH, 'A'), [])
  const frame = frames[frameIndex]

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-gradient-to-br from-panel to-[#11161d] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-soft">graphs</p>
        <h1 className="mt-2 text-2xl font-semibold text-white">Dijkstra&apos;s Algorithm</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          The shortest known path expands outward from the start node while relaxing each edge and updating tentative distances.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-panel/80 p-6 shadow-inner">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-bg/70 p-4">
            <p className="text-sm text-muted">Current note</p>
            <p className="mt-2 font-mono text-sm text-teal-soft">{frame.note}</p>
          </div>
          <div className="rounded-xl border border-border bg-bg/70 p-4">
            <p className="text-sm text-muted">Current distances</p>
            <div className="mt-2 space-y-2 text-sm text-white">
              {Object.entries(GRAPH).map(([node]) => (
                <div key={node} className="flex items-center justify-between">
                  <span>{node}</span>
                  <span className="font-mono text-teal-soft">{frame.array[Object.keys(GRAPH).indexOf(node)]}</span>
                </div>
              ))}
            </div>
          </div>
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
        onReset={() => setFrameIndex(0)}
      />
    </div>
  )
}
