import { Link } from 'react-router-dom'

const cards = [
  { title: 'Quicksort', to: '/visualize/quicksort', blurb: 'Partition-based sorting with fast pivots and recursive steps.', tag: 'sorting' },
  { title: 'Bubble Sort', to: '/visualize/bubblesort', blurb: 'A simple comparison sort that bubbles larger values to the end.', tag: 'sorting' },
  { title: 'Selection Sort', to: '/visualize/selectionsort', blurb: 'Finds the next smallest value and places it in position.', tag: 'sorting' },
  { title: 'Insertion Sort', to: '/visualize/insertionsort', blurb: 'Builds the sorted section one element at a time with local shifts.', tag: 'sorting' },
  { title: 'Merge Sort', to: '/visualize/mergesort', blurb: 'Uses divide-and-conquer to merge sorted halves efficiently.', tag: 'sorting' },
  { title: 'Heap Sort', to: '/visualize/heapsort', blurb: 'Leverages a binary heap to repeatedly extract the largest value.', tag: 'sorting' },
  { title: 'Binary Search', to: '/visualize/binarysearch', blurb: 'Cuts the search space in half until the target is found.', tag: 'search' },
  { title: 'Dijkstra', to: '/visualize/dijkstra', blurb: 'Finds the shortest paths by relaxing graph edges from the current best node.', tag: 'graph' },
]

export default function Algorithms() {
  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-border/80 bg-gradient-to-br from-panel to-[#11161d] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.2)] sm:p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-soft">algorithm library</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Explore classic patterns with live motion.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Each page highlights the essential decision points of the algorithm so you can study the flow without losing the bigger picture.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="group rounded-2xl border border-border bg-panel/80 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-teal hover:shadow-[0_10px_30px_rgba(79,179,169,0.12)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-teal-soft">{card.tag}</p>
                <h2 className="mt-2 text-lg font-semibold text-white">{card.title}</h2>
              </div>
              <span className="rounded-full border border-border px-2.5 py-1 text-sm text-teal-soft transition-group-hover:translate-x-1">→</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{card.blurb}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
