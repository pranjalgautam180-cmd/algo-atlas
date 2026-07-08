import BarVisualizer from '../components/BarVisualizer.jsx'
import { generateBubbleSortFrames } from '../algorithms/bubbleSort.js'

const INITIAL_ARRAY = [8, 3, 9, 1, 6, 2, 7, 4, 5]

const legend = [
  { label: 'comparing', color: 'bg-white' },
  { label: 'sorted', color: 'bg-teal' },
]

export default function BubbleSortVisualizer() {
  return (
    <BarVisualizer
      title="Bubble Sort"
      description="Watch larger values bubble toward the end as each pass compares adjacent elements and swaps when necessary."
      initialArray={INITIAL_ARRAY}
      framesGenerator={generateBubbleSortFrames}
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
