import { NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import PageTransition from './PageTransition.jsx'

const navItems = [
  { to: '/', label: 'home' },
  { to: '/algorithms', label: 'algorithms' },
  { to: '/tracker', label: 'tracker' },
]

export default function Layout() {
  const [theme, setTheme] = useState('dark')

  return (
    <div className={`flex min-h-screen flex-col ${theme === 'dark' ? 'bg-[radial-gradient(circle_at_top_left,_rgba(79,179,169,0.12),_transparent_30%),linear-gradient(135deg,_#0d1117_0%,_#10151c_100%)] text-slate-100' : 'bg-[radial-gradient(circle_at_top_left,_rgba(79,179,169,0.2),_transparent_30%),linear-gradient(135deg,_#f7f9fc_0%,_#eef3f8_100%)] text-slate-800'} `}>
      <header className="sticky top-0 z-30 border-b border-border/80 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-teal/40 bg-teal/10 text-sm font-semibold text-teal">
              A
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-amber">
                algo<span className="text-teal">_atlas</span>
              </p>
              <p className={`text-[11px] uppercase tracking-[0.28em] ${theme === 'dark' ? 'text-muted' : 'text-slate-500'}`}>
                visual learning
              </p>
            </div>
          </NavLink>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${theme === 'dark' ? 'border-border/70 bg-panel/60 text-muted hover:text-white' : 'border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900'}`}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
            <nav className={`flex items-center gap-2 rounded-full border p-1 ${theme === 'dark' ? 'border-border/70 bg-panel/60' : 'border-slate-200 bg-white/80'}`}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isActive
                    ? `rounded-full px-3 py-1.5 text-sm ${theme === 'dark' ? 'bg-teal/15 text-teal' : 'bg-teal/15 text-teal-700'}`
                    : `rounded-full px-3 py-1.5 text-sm transition-colors ${theme === 'dark' ? 'text-muted hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          </div>
        </div>
      </header>
      <main className="mx-auto flex-1 w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
    </div>
  )
}
