import { useState } from 'react'
import { RotateCcw, CheckCircle2, AlertTriangle, Clock, Calendar, ExternalLink, Filter } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { ROADMAP } from '../data/roadmap.js'
import { daysUntil, formatDate } from '../utils/storage.js'
import { ConfidencePicker, ConfidenceBar, DiffBadge, EmptyState } from '../components/ui/index.jsx'

const FILTERS = ['all', 'overdue', 'today', 'this-week']

// ── Revision problem card ──────────────────────────────────────────────────
function RevisionCard({ prob, onRevised }) {
  const [showPicker, setShowPicker] = useState(false)
  const [conf, setConf]             = useState(prob.confidence || 3)

  const today = new Date().toISOString().split('T')[0]
  const isOverdue = prob.nextReviewDate < today
  const due       = daysUntil(prob.nextReviewDate)

  function handleRevise() {
    onRevised(prob.id, conf)
    setShowPicker(false)
  }

  const dueText =
    due < 0  ? `${Math.abs(due)}d overdue` :
    due === 0 ? 'Due today' :
                `Due in ${due}d`

  const dueColor =
    isOverdue ? 'text-danger' :
    due === 0  ? 'text-warn' :
                 'text-ink-3'

  return (
    <div className={`card-sm p-3 border-l-2 ${isOverdue ? 'border-l-danger/50' : 'border-l-accent/30'}`}>
      <div className="flex items-start gap-3">
        {/* Status indicator */}
        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${isOverdue ? 'bg-danger' : 'bg-warn'}`} />

        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-center gap-2 min-w-0">
            <a
              href={prob.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-1 hover:text-accent-glow transition-colors flex items-center gap-1 min-w-0"
            >
              <span className="truncate">{prob.title}</span>
              <ExternalLink size={10} className="flex-shrink-0 text-ink-4" />
            </a>
            <DiffBadge difficulty={prob.difficulty} />
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 mt-1.5">
            {prob.patterns?.[0] && (
              <span className="tag bg-surface-4 text-ink-3 text-xs">{prob.patterns[0]}</span>
            )}
            <span className="text-xs text-ink-4">
              Day {prob.dayNumber} — last reviewed {formatDate(prob.lastReviewDate)}
            </span>
            <ConfidenceBar value={prob.confidence} size="sm" />
          </div>

          {/* Collapse: show picker */}
          {showPicker && (
            <div className="mt-3 space-y-3 pt-3 border-t border-surface-4">
              <div>
                <p className="text-xs text-ink-3 mb-2">
                  Rate confidence after solving cold (no hints)
                </p>
                <ConfidencePicker value={conf} onChange={setConf} />
              </div>
              <div className="flex gap-2">
                <button onClick={handleRevise} className="btn-primary text-xs flex-1 justify-center">
                  <CheckCircle2 size={12} /> Mark Reviewed
                </button>
                <button onClick={() => setShowPicker(false)} className="btn-ghost text-xs px-3">
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right side */}
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className={`text-xs mono ${dueColor}`}>{dueText}</span>
          {!showPicker && (
            <button
              onClick={() => setShowPicker(true)}
              className="btn-ghost text-xs py-1"
            >
              <RotateCcw size={11} /> Review
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Weak topic group ───────────────────────────────────────────────────────
function WeakTopicGroup({ pattern, problems }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="card-sm overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-surface-4 transition-colors"
        onClick={() => setOpen(o => !o)}
      >
        <div className="flex items-center gap-2">
          <AlertTriangle size={13} className="text-danger flex-shrink-0" />
          <span className="text-sm text-ink-1">{pattern}</span>
          <span className="badge bg-danger/10 text-danger text-xs">{problems.length} weak</span>
        </div>
        <span className="text-xs text-ink-4">{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div className="border-t border-surface-4 px-3 py-2 space-y-1.5">
          {problems.map(p => (
            <a
              key={p.id}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 py-1 hover:bg-surface-3 rounded px-1 transition-colors group"
            >
              <span className="flex-1 text-xs text-ink-2 group-hover:text-ink-0 truncate">{p.title}</span>
              <ConfidenceBar value={p.confidence} size="sm" />
              <ExternalLink size={10} className="text-ink-4 flex-shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Upcoming reviews ───────────────────────────────────────────────────────
function UpcomingReviews({ allProblems, problemData }) {
  const today = new Date().toISOString().split('T')[0]
  const next7 = new Date()
  next7.setDate(next7.getDate() + 7)
  const next7Str = next7.toISOString().split('T')[0]

  const upcoming = allProblems
    .filter(p => {
      const state = problemData[p.id]
      return state?.status === 'solved' &&
             state.nextReviewDate > today &&
             state.nextReviewDate <= next7Str
    })
    .map(p => ({ ...p, ...problemData[p.id] }))
    .sort((a, b) => a.nextReviewDate < b.nextReviewDate ? -1 : 1)
    .slice(0, 10)

  if (!upcoming.length) return null

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Calendar size={14} className="text-ink-3" />
        <p className="text-sm font-medium text-ink-1">Coming up (next 7 days)</p>
        <span className="badge bg-surface-4 text-ink-3">{upcoming.length}</span>
      </div>
      <div className="space-y-1.5">
        {upcoming.map(p => (
          <div key={p.id} className="flex items-center gap-3">
            <span className="text-xs mono text-ink-4 w-16 flex-shrink-0">{formatDate(p.nextReviewDate)}</span>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-xs text-ink-2 hover:text-ink-0 truncate transition-colors"
            >
              {p.title}
            </a>
            <ConfidenceBar value={p.confidence} size="sm" />
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Revision page ─────────────────────────────────────────────────────────
export default function Revision() {
  const { revisionDue, weakProblems, allProblems, problemData, doRevision } = useApp()
  const [filter, setFilter] = useState('all')

  const today = new Date().toISOString().split('T')[0]

  const filtered =
    filter === 'overdue'   ? revisionDue.filter(p => p.nextReviewDate < today) :
    filter === 'today'     ? revisionDue.filter(p => p.nextReviewDate === today) :
    filter === 'this-week' ? revisionDue.filter(p => {
      const d = daysUntil(p.nextReviewDate)
      return d !== null && d >= 0 && d <= 7
    }) :
    revisionDue

  // Group weak by pattern
  const weakByPattern = weakProblems.reduce((acc, p) => {
    const key = p.patterns?.[0] || 'Misc'
    if (!acc[key]) acc[key] = []
    acc[key].push(p)
    return acc
  }, {})

  const overdueCnt = revisionDue.filter(p => p.nextReviewDate < today).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Revision</h1>
          <p className="text-xs text-ink-3 mt-1">
            Spaced repetition: +2, +5, +14, +30 day intervals
          </p>
        </div>
        {overdueCnt > 0 && (
          <span className="badge bg-danger/10 text-danger text-xs">
            {overdueCnt} overdue
          </span>
        )}
      </div>

      {/* Due today section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RotateCcw size={14} className="text-warn" />
            <h2 className="text-sm font-medium text-ink-1">Due for Review</h2>
            <span className="badge bg-warn/10 text-warn">{revisionDue.length}</span>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-2 py-1 rounded text-xs transition-colors ${
                  filter === f
                    ? 'bg-accent/20 text-accent-glow'
                    : 'text-ink-3 hover:text-ink-1'
                }`}
              >
                {f === 'this-week' ? 'week' : f}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card p-8 flex flex-col items-center text-center">
            <CheckCircle2 size={28} className="text-success mb-2" />
            <p className="text-sm font-medium text-ink-1">All caught up</p>
            <p className="text-xs text-ink-3 mt-1">
              {revisionDue.length === 0
                ? 'No reviews due. Solve more problems to build your revision queue.'
                : 'No items match this filter.'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(prob => (
              <RevisionCard
                key={prob.id}
                prob={prob}
                onRevised={doRevision}
              />
            ))}
          </div>
        )}
      </div>

      <hr className="border-surface-4" />

      {/* Weak topics */}
      {Object.keys(weakByPattern).length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle size={14} className="text-danger" />
            <h2 className="text-sm font-medium text-ink-1">Weak Topics</h2>
            <span className="badge bg-danger/10 text-danger">{weakProblems.length}</span>
          </div>
          <p className="text-xs text-ink-3">
            Problems with confidence ≤ 2. These need focused re-practice, not just re-reading.
          </p>
          <div className="space-y-2">
            {Object.entries(weakByPattern).map(([pattern, probs]) => (
              <WeakTopicGroup key={pattern} pattern={pattern} problems={probs} />
            ))}
          </div>
        </div>
      )}

      {!revisionDue.length && !weakProblems.length && (
        <EmptyState
          icon={RotateCcw}
          title="Revision queue is empty"
          sub="Mark problems as solved to start building your spaced repetition schedule."
        />
      )}

      <hr className="border-surface-4" />

      {/* Upcoming reviews */}
      <UpcomingReviews allProblems={allProblems} problemData={problemData} />
    </div>
  )
}
