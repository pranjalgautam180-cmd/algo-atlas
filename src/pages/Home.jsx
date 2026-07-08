import { Link } from 'react-router-dom'

const highlights = [
  { label: 'sorting', value: '7' },
  { label: 'search', value: '1' },
  { label: 'graph', value: '1' },
]

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[2rem] border border-border/80 bg-gradient-to-br from-panel via-[#151b23] to-[#11161d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-teal-soft">algorithm atlas</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Watch the algorithm, <span className="text-amber">not the theory.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              Explore sorting, search, and graph ideas through step-by-step visualizations that make every pivot, swap, and update feel clear.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/algorithms"
                className="rounded-full bg-teal px-5 py-2.5 text-sm font-medium text-bg transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-soft"
              >
                Explore all algorithms →
              </Link>
              <Link
                to="/visualize/quicksort"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-teal hover:text-amber"
              >
                Start with quicksort
              </Link>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-border/70 bg-bg/70 p-5 shadow-inner">
            <p className="text-sm uppercase tracking-[0.3em] text-teal-soft">live trace</p>
            <div className="mt-4 space-y-3 text-sm text-muted">
              <div className="rounded-2xl border border-border/70 bg-panel/70 p-3">
                <p className="font-medium text-white">Fast feedback</p>
                <p className="mt-1">Step through each move and inspect the algorithm in motion.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-panel/70 p-3">
                <p className="font-medium text-white">Focused practice</p>
                <p className="mt-1">Use the tracker to keep a lightweight log of the patterns you practice.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.label} className="rounded-2xl border border-border bg-panel/80 p-5 shadow-sm transition-transform duration-200 hover:-translate-y-1">
            <p className="text-2xl font-semibold text-white">{item.value}</p>
            <p className="mt-1 text-sm text-muted">{item.label}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
