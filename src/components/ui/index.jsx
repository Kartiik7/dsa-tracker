// ─── Shared UI primitives ──────────────────────────────────────────────────
import { useState } from 'react'
import { ChevronDown, Check, Minus, ExternalLink, Flag, Star } from 'lucide-react'

// ── Badge ──────────────────────────────────────────────────────────────────
const DIFF_STYLES = {
  easy: 'bg-success/10 text-success',
  medium: 'bg-warn/10 text-warn',
  hard: 'bg-danger/10 text-danger',
}
const STATUS_STYLES = {
  solved: 'bg-success/10 text-success',
  attempted: 'bg-warn/10 text-warn',
  unsolved: 'bg-surface-4 text-ink-3',
}

export function DiffBadge({ difficulty }) {
  return (
    <span className={`badge ${DIFF_STYLES[difficulty] ?? 'bg-surface-4 text-ink-3'}`}>
      {difficulty}
    </span>
  )
}

export function StatusBadge({ status }) {
  return (
    <span className={`badge ${STATUS_STYLES[status] ?? 'bg-surface-4 text-ink-3'}`}>
      {status}
    </span>
  )
}

export function PatternTag({ pattern }) {
  return (
    <span className="tag bg-accent/10 text-accent-glow">{pattern}</span>
  )
}

// ── Confidence picker ─────────────────────────────────────────────────────
const CONF_LABELS = ['', 'Weak', 'Shaky', 'Okay', 'Good', 'Strong']
const CONF_COLORS = ['', 'text-danger', 'text-orange-400', 'text-warn', 'text-info', 'text-success']
const CONF_BG = ['', 'bg-danger/20 border-danger/40', 'bg-orange-400/20 border-orange-400/40',
  'bg-warn/20 border-warn/40', 'bg-info/20 border-info/40', 'bg-success/20 border-success/40']

export function ConfidencePicker({ value, onChange }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`w-7 h-7 rounded text-xs font-mono border transition-all ${
            value === n
              ? CONF_BG[n]
              : 'bg-surface-3 border-surface-5 text-ink-3 hover:border-surface-4'
          } ${CONF_COLORS[n]}`}
          title={CONF_LABELS[n]}
        >
          {n}
        </button>
      ))}
    </div>
  )
}

export function ConfidenceBar({ value, size = 'md' }) {
  if (!value) return <span className="text-ink-4 text-xs">—</span>
  const h = size === 'sm' ? 'h-1' : 'h-1.5'
  const fills = [
    '', 'w-1/5 bg-danger', 'w-2/5 bg-orange-400', 'w-3/5 bg-warn', 'w-4/5 bg-info', 'w-full bg-success'
  ]
  return (
    <div className={`flex items-center gap-1.5`}>
      <div className={`w-16 ${h} bg-surface-4 rounded-full overflow-hidden`}>
        <div className={`${h} rounded-full ${fills[value]} transition-all`} />
      </div>
      <span className={`text-xs mono ${CONF_COLORS[value]}`}>{CONF_LABELS[value]}</span>
    </div>
  )
}

// ── Progress bar ──────────────────────────────────────────────────────────
export function ProgressBar({ value, max, color = 'bg-accent', className = '' }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  return (
    <div className={`progress-bar ${className}`}>
      <div
        className={`progress-fill ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

// ── Stat card ─────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, icon: Icon, color = 'text-ink-1' }) {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between">
        <span className="text-xs text-ink-3">{label}</span>
        {Icon && <Icon size={14} className="text-ink-4" />}
      </div>
      <span className={`text-2xl font-mono font-medium ${color}`}>{value}</span>
      {sub && <span className="text-xs text-ink-3">{sub}</span>}
    </div>
  )
}

// ── Section header ────────────────────────────────────────────────────────
export function SectionHeader({ children, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="section-header">{children}</h2>
      {action}
    </div>
  )
}

// ── Empty state ───────────────────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, sub }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {Icon && <Icon size={32} className="text-ink-4 mb-3" />}
      <p className="text-ink-2 text-sm font-medium">{title}</p>
      {sub && <p className="text-ink-3 text-xs mt-1">{sub}</p>}
    </div>
  )
}

// ── Collapsible ───────────────────────────────────────────────────────────
export function Collapsible({ trigger, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div>
      <button
        className="w-full flex items-center justify-between"
        onClick={() => setOpen(o => !o)}
      >
        {trigger}
        <ChevronDown
          size={16}
          className={`text-ink-3 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="mt-2">{children}</div>}
    </div>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="card p-5 w-full max-w-lg max-h-[85vh] overflow-y-auto m-4"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-ink-1">{title}</h3>
          <button onClick={onClose} className="btn-ghost p-1">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ── Problem status toggle ─────────────────────────────────────────────────
export function StatusToggle({ status, onSolved, onAttempted, onUnsolved }) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={status === 'solved' ? onUnsolved : onSolved}
        className={`w-7 h-7 rounded flex items-center justify-center border transition-all ${
          status === 'solved'
            ? 'bg-success/20 border-success/40 text-success'
            : 'bg-surface-3 border-surface-5 text-ink-4 hover:border-success/40'
        }`}
        title="Mark solved"
      >
        <Check size={13} />
      </button>
      <button
        onClick={status === 'attempted' ? onUnsolved : onAttempted}
        className={`w-7 h-7 rounded flex items-center justify-center border transition-all ${
          status === 'attempted'
            ? 'bg-warn/20 border-warn/40 text-warn'
            : 'bg-surface-3 border-surface-5 text-ink-4 hover:border-warn/40'
        }`}
        title="Mark attempted"
      >
        <Minus size={13} />
      </button>
    </div>
  )
}

// ── Tooltip-like label ────────────────────────────────────────────────────
export function InlineLabel({ children, color = 'text-ink-3' }) {
  return <span className={`text-xs ${color}`}>{children}</span>
}
