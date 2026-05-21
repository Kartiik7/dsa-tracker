import { useState } from 'react'
import { ExternalLink, ChevronDown, Flag, Bookmark, StickyNote, Check, Minus, X } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { DiffBadge, ConfidencePicker, ConfidenceBar } from './ui/index.jsx'

// ── Solve modal (inline expand) ───────────────────────────────────────────
function SolvePanel({ prob, state, onClose }) {
  const { markSolved, updateNotes } = useApp()
  const [conf, setConf]   = useState(state.confidence || 3)
  const [notes, setNotes] = useState(state.notes || '')

  function handleSave() {
    if (notes !== state.notes) updateNotes(prob.id, notes)
    markSolved(prob.id, conf)
    onClose()
  }

  return (
    <div className="mt-3 pt-3 border-t border-surface-4 space-y-3">
      <div>
        <p className="text-xs text-ink-3 mb-2">
          Confidence <span className="text-ink-4">(rate after cold attempt only)</span>
        </p>
        <ConfidencePicker value={conf} onChange={setConf} />
      </div>
      <div>
        <p className="text-xs text-ink-3 mb-2">Core insight / mistake (optional)</p>
        <textarea
          className="textarea text-xs"
          rows={2}
          placeholder="Why does this work? What did you get wrong?"
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />
      </div>
      <div className="flex gap-2">
        <button onClick={handleSave} className="btn-primary text-xs flex-1 justify-center">
          <Check size={12} /> Mark Solved
        </button>
        <button onClick={onClose} className="btn-ghost text-xs px-3">
          Cancel
        </button>
      </div>
    </div>
  )
}

// ── Main ProblemRow ───────────────────────────────────────────────────────
export default function ProblemRow({ prob, showDay = false }) {
  const { getPState, markAttempted, markUnsolved, toggleFlag, updateNotes } = useApp()
  const [showSolve, setShowSolve]   = useState(false)
  const [showNotes, setShowNotes]   = useState(false)
  const [editNotes, setEditNotes]   = useState('')

  const state = getPState(prob.id)
  const { status, confidence, notes, flagForRevision, flagForMock } = state

  const rowBg =
    status === 'solved'    ? 'border-l-2 border-l-success/40' :
    status === 'attempted' ? 'border-l-2 border-l-warn/30' :
                             'border-l-2 border-l-transparent'

  return (
    <div className={`card-sm px-3 py-2.5 ${rowBg} transition-all`}>
      {/* Main row */}
      <div className="flex items-center gap-2 min-w-0">

        {/* Status buttons */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {/* Solved btn */}
          <button
            onClick={() => {
              if (status === 'solved') markUnsolved(prob.id)
              else setShowSolve(s => !s)
            }}
            className={`w-6 h-6 rounded flex items-center justify-center border transition-all ${
              status === 'solved'
                ? 'bg-success/20 border-success/50 text-success'
                : 'bg-surface-4 border-surface-5 text-ink-4 hover:border-success/40 hover:text-success'
            }`}
            title={status === 'solved' ? 'Mark unsolved' : 'Mark solved'}
          >
            <Check size={11} />
          </button>

          {/* Attempted btn */}
          <button
            onClick={() => {
              if (status === 'attempted') markUnsolved(prob.id)
              else markAttempted(prob.id)
            }}
            className={`w-6 h-6 rounded flex items-center justify-center border transition-all ${
              status === 'attempted'
                ? 'bg-warn/20 border-warn/50 text-warn'
                : 'bg-surface-4 border-surface-5 text-ink-4 hover:border-warn/40 hover:text-warn'
            }`}
            title={status === 'attempted' ? 'Mark unsolved' : 'Mark attempted'}
          >
            <Minus size={11} />
          </button>
        </div>

        {/* Problem title */}
        <a
          href={prob.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 text-sm truncate transition-colors hover:text-accent-glow flex items-center gap-1.5 min-w-0 ${
            status === 'solved' ? 'text-ink-2 line-through decoration-ink-4' : 'text-ink-1'
          }`}
        >
          <span className="truncate">{prob.title}</span>
          <ExternalLink size={10} className="flex-shrink-0 text-ink-4" />
        </a>

        {/* Right side info */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {showDay && prob.dayNumber && (
            <span className="text-xs mono text-ink-4 hidden sm:block">D{prob.dayNumber}</span>
          )}

          {/* Pattern tag */}
          {prob.patterns?.[0] && (
            <span className="tag bg-surface-4 text-ink-3 hidden sm:inline-flex text-xs">
              {prob.patterns[0]}
            </span>
          )}

          <DiffBadge difficulty={prob.difficulty} />

          {/* Confidence */}
          {status === 'solved' && confidence > 0 && (
            <ConfidenceBar value={confidence} size="sm" />
          )}

          {/* Flag for revision */}
          <button
            onClick={() => toggleFlag(prob.id, 'flagForRevision')}
            className={`w-5 h-5 flex items-center justify-center rounded transition-colors ${
              flagForRevision ? 'text-danger' : 'text-ink-4 hover:text-ink-2'
            }`}
            title="Flag for revision"
          >
            <Flag size={11} />
          </button>

          {/* Flag for mock */}
          <button
            onClick={() => toggleFlag(prob.id, 'flagForMock')}
            className={`w-5 h-5 flex items-center justify-center rounded transition-colors ${
              flagForMock ? 'text-warn' : 'text-ink-4 hover:text-ink-2'
            }`}
            title="Flag for mock OA"
          >
            <Bookmark size={11} />
          </button>

          {/* Notes toggle */}
          <button
            onClick={() => {
              setShowNotes(s => !s)
              setEditNotes(notes || '')
            }}
            className={`w-5 h-5 flex items-center justify-center rounded transition-colors ${
              notes ? 'text-accent-glow' : 'text-ink-4 hover:text-ink-2'
            }`}
            title="Notes"
          >
            <StickyNote size={11} />
          </button>

          {/* Expand solve panel */}
          {status !== 'solved' && (
            <button
              onClick={() => setShowSolve(s => !s)}
              className="text-ink-4 hover:text-ink-2 transition-colors"
              title="Log solve"
            >
              <ChevronDown
                size={13}
                className={`transition-transform ${showSolve ? 'rotate-180' : ''}`}
              />
            </button>
          )}
        </div>
      </div>

      {/* Solve panel */}
      {showSolve && status !== 'solved' && (
        <SolvePanel
          prob={prob}
          state={state}
          onClose={() => setShowSolve(false)}
        />
      )}

      {/* Notes panel */}
      {showNotes && (
        <div className="mt-3 pt-3 border-t border-surface-4">
          <textarea
            className="textarea text-xs"
            rows={2}
            placeholder="Core insight, mistake, or revisit note…"
            value={editNotes}
            onChange={e => setEditNotes(e.target.value)}
            onBlur={() => {
              updateNotes(prob.id, editNotes)
              setShowNotes(false)
            }}
            autoFocus
          />
          <p className="text-xs text-ink-4 mt-1">Blur to save</p>
        </div>
      )}

      {/* Existing notes display */}
      {!showNotes && notes && (
        <p
          className="text-xs text-ink-3 mt-2 pl-14 italic cursor-pointer hover:text-ink-2"
          onClick={() => { setShowNotes(true); setEditNotes(notes) }}
        >
          {notes}
        </p>
      )}
    </div>
  )
}
