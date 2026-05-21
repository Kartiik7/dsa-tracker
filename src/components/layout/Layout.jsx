import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, CalendarDays, RotateCcw, BarChart3, Download, Upload } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { exportData, importData } from '../../utils/storage.js'
import { useRef } from 'react'

const NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/plan', icon: CalendarDays, label: '60-Day Plan' },
  { to: '/revision', icon: RotateCcw, label: 'Revision' },
  { to: '/progress', icon: BarChart3, label: 'Progress' },
]

export default function Layout({ children }) {
  const { stats, revisionDue, currentDay } = useApp()
  const importRef = useRef(null)

  function handleImport(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      const ok = importData(ev.target.result)
      if (ok) window.location.reload()
      else alert('Import failed — invalid file format.')
    }
    reader.readAsText(file)
  }

  return (
    <div className="flex h-screen bg-surface-0 overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className="w-52 flex-shrink-0 flex flex-col border-r border-surface-3 bg-surface-1">
        {/* Logo */}
        <div className="px-4 py-5 border-b border-surface-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-accent flex items-center justify-center">
              <span className="text-white text-xs font-mono font-medium">60</span>
            </div>
            <div>
              <p className="text-ink-0 text-sm font-medium leading-none">DSA Tracker</p>
              <p className="text-ink-3 text-xs mt-0.5">Day {currentDay} of 60</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 space-y-0.5">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={16} />
              <span>{label}</span>
              {label === 'Revision' && revisionDue.length > 0 && (
                <span className="ml-auto text-xs mono bg-danger/20 text-danger px-1.5 py-0.5 rounded-sm">
                  {revisionDue.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Stats strip */}
        <div className="px-3 py-3 border-t border-surface-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-3">Solved</span>
            <span className="mono text-ink-1">{stats.solved}/{stats.total}</span>
          </div>
          <div className="h-1 bg-surface-4 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all"
              style={{ width: `${stats.completion}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-3">Completion</span>
            <span className="mono text-success">{stats.completion}%</span>
          </div>
        </div>

        {/* Export/Import */}
        <div className="px-2 pb-3 flex gap-1">
          <button
            onClick={exportData}
            className="flex-1 btn-ghost text-xs flex items-center justify-center gap-1"
            title="Export backup"
          >
            <Download size={13} /> Export
          </button>
          <button
            onClick={() => importRef.current?.click()}
            className="flex-1 btn-ghost text-xs flex items-center justify-center gap-1"
            title="Import backup"
          >
            <Upload size={13} /> Import
          </button>
          <input ref={importRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-6">
          {children}
        </div>
      </main>
    </div>
  )
}
