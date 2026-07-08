import BarVisualizer from '../components/BarVisualizer.jsx'
import { generateMergeSortFrames } from '../algorithms/mergeSort.js'

const INITIAL_ARRAY = [8, 3, 9, 1, 6, 2, 7, 4, 5]

const legend = [
  { label: 'merging', color: 'bg-white' },
  { label: 'sorted', color: 'bg-teal' },
]

export default function MergeSortVisualizer() {
  return (
    <BarVisualizer
      title="Merge Sort"
      description="This divide-and-conquer sort repeatedly splits the array and merges the pieces back together in order."
      initialArray={INITIAL_ARRAY}
      framesGenerator={generateMergeSortFrames}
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
