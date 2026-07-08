import BarVisualizer from '../components/BarVisualizer.jsx'
import { generateQuickSortFrames } from '../algorithms/quicksort.js'

const INITIAL_ARRAY = [8, 3, 9, 1, 6, 2, 7, 4, 5]

const legend = [
  { label: 'pivot', color: 'bg-amber' },
  { label: 'comparing', color: 'bg-white' },
  { label: 'sorted', color: 'bg-teal' },
]

export default function QuickSortVisualizer() {
  return (
    <BarVisualizer
      title="Quicksort"
      description="Quicksort picks a pivot and partitions the array around it, recursively sorting each side until everything is in place."
      initialArray={INITIAL_ARRAY}
      framesGenerator={generateQuickSortFrames}
      getBarClass={(frame, index) => {
        if (frame.sorted.includes(index)) return 'bg-teal'
        if (frame.pivot === index) return 'bg-amber'
        if (frame.comparing.includes(index)) return 'bg-white'
        return 'bg-border'
      }}
      legend={legend}
      accentLabel="sorting"
    />
  )
}
