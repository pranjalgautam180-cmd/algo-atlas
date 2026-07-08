import BarVisualizer from '../components/BarVisualizer.jsx'
import { generateSelectionSortFrames } from '../algorithms/selectionSort.js'

const INITIAL_ARRAY = [8, 3, 9, 1, 6, 2, 7, 4, 5]

const legend = [
  { label: 'comparing', color: 'bg-white' },
  { label: 'sorted', color: 'bg-teal' },
]

export default function SelectionSortVisualizer() {
  return (
    <BarVisualizer
      title="Selection Sort"
      description="The algorithm repeatedly picks the smallest remaining element and places it into the next sorted position."
      initialArray={INITIAL_ARRAY}
      framesGenerator={generateSelectionSortFrames}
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
