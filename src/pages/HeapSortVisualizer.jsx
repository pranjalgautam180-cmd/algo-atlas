import BarVisualizer from '../components/BarVisualizer.jsx'
import { generateHeapSortFrames } from '../algorithms/heapSort.js'

const INITIAL_ARRAY = [8, 3, 9, 1, 6, 2, 7, 4, 5]

const legend = [
  { label: 'heapifying', color: 'bg-white' },
  { label: 'sorted', color: 'bg-teal' },
]

export default function HeapSortVisualizer() {
  return (
    <BarVisualizer
      title="Heap Sort"
      description="Heap sort uses a binary heap to repeatedly extract the maximum value and place it into the end of the array."
      initialArray={INITIAL_ARRAY}
      framesGenerator={generateHeapSortFrames}
      getBarClass={(frame, index) => {
        if (frame.sorted.includes(index)) return 'bg-teal'
        if (frame.comparing.includes(index)) return 'bg-white'
        return 'bg-border'
      }}
      legend={legend}
      accentLabel="sorting"
    />
  )
}
