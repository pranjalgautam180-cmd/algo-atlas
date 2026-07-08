import { useState } from 'react'

const PATTERNS = ['two-pointer', 'sliding-window', 'recursion', 'graph', 'DP', 'sorting']

export default function Tracker() {
  const [entries, setEntries] = useState([])
  const [name, setName] = useState('')
  const [pattern, setPattern] = useState(PATTERNS[0])

  function addEntry() {
    if (!name.trim()) return
    setEntries([...entries, { id: Date.now(), name, pattern }])
    setName('')
  }

  const countByPattern = PATTERNS.map((p) => ({
    pattern: p,
    count: entries.filter((e) => e.pattern === p).length,
  }))
  const maxCount = Math.max(1, ...countByPattern.map((c) => c.count))
  const solvedToday = entries.length

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-border bg-gradient-to-br from-panel to-[#11161d] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.2)] sm:p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-soft">study log</p>
        <h1 className="mt-2 text-2xl font-semibold text-white">Problem tracker</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Record the problems you practice and keep an eye on the patterns you revisit most often.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border bg-panel/80 p-5">
          <p className="text-3xl font-semibold text-white">{solvedToday}</p>
          <p className="mt-1 text-sm text-muted">logged problems</p>
        </div>
        <div className="rounded-2xl border border-border bg-panel/80 p-5">
          <p className="text-3xl font-semibold text-white">{PATTERNS.length}</p>
          <p className="mt-1 text-sm text-muted">focus patterns</p>
        </div>
        <div className="rounded-2xl border border-border bg-panel/80 p-5">
          <p className="text-3xl font-semibold text-white">{entries.length ? 'on track' : 'start'}</p>
          <p className="mt-1 text-sm text-muted">current momentum</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-[1.5rem] border border-border bg-panel/80 p-4 md:flex-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addEntry()}
          placeholder="Problem name (e.g. Two Sum)"
          className="flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none transition focus:border-teal"
        />
        <select
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          className="rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none transition focus:border-teal"
        >
          {PATTERNS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <button
          onClick={addEntry}
          className="rounded-lg bg-amber px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-amber-soft"
        >
          Log it
        </button>
      </div>

      <div className="space-y-3 rounded-[1.5rem] border border-border bg-panel/80 p-4">
        {countByPattern.map(({ pattern, count }) => (
          <div key={pattern} className="flex items-center gap-3 text-sm">
            <span className="w-32 text-muted">{pattern}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-border/60">
              <div
                className="h-full bg-teal transition-all duration-300"
                style={{ width: `${(count / maxCount) * 100}%` }}
              />
            </div>
            <span className="w-6 text-right text-white">{count}</span>
          </div>
        ))}
      </div>

      {entries.length > 0 && (
        <div className="rounded-[1.5rem] border border-border bg-panel/80 p-4">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-teal-soft">recent entries</p>
          <div className="space-y-2">
            {entries.slice().reverse().map((entry) => (
              <div key={entry.id} className="flex items-center justify-between rounded-xl border border-border/70 bg-bg/60 px-3 py-2 text-sm">
                <span className="text-white">{entry.name}</span>
                <span className="text-muted">{entry.pattern}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-muted">
        This resets on refresh for now — wire it to localStorage or a backend once the shape feels right.
      </p>
    </div>
  )
}
