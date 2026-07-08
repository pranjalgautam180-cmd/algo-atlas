import BarVisualizer from '../components/BarVisualizer.jsx'
import { generateInsertionSortFrames } from '../algorithms/insertionSort.js'

const INITIAL_ARRAY = [8, 3, 9, 1, 6, 2, 7, 4, 5]

const legend = [
  { label: 'comparing', color: 'bg-white' },
  { label: 'sorted', color: 'bg-teal' },
]

export default function InsertionSortVisualizer() {
  return (
    <BarVisualizer
      title="Insertion Sort"
      description="Build the sorted portion one element at a time by inserting each new value into the right place."
      initialArray={INITIAL_ARRAY}
      framesGenerator={generateInsertionSortFrames}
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
