import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ChevronDown, ChevronLeft, CheckCircle2, Circle,
  AlertCircle, Clock, BookOpen, Zap, Trash2, FileText
} from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { ROADMAP } from '../data/roadmap.js'
import { getCustomProblems, removeCustomProblem, getDayNote, saveDayNote } from '../utils/storage.js'
import ProblemRow from '../components/ProblemRow.jsx'
import AddCustomProblem from '../components/AddCustomProblem.jsx'
import { ProgressBar, EmptyState } from '../components/ui/index.jsx'

// ── Week completion status ─────────────────────────────────────────────────
function weekStatus(week, problemData) {
  const allProbs = week.days.flatMap(d => d.problems)
  if (!allProbs.length) return 'empty'
  const solved = allProbs.filter(p => problemData[p.id]?.status === 'solved').length
  if (solved === 0) return 'untouched'
  if (solved === allProbs.length) return 'complete'
  return 'partial'
}

// ── Day completion dot ─────────────────────────────────────────────────────
function DayDot({ day, problemData, currentDay, onClick, isActive }) {
  const total  = day.problems.length
  const solved = day.problems.filter(p => problemData[p.id]?.status === 'solved').length
  const pct    = total > 0 ? solved / total : 0
  const isToday = day.dayNumber === currentDay

  const ring = isActive ? 'ring-2 ring-accent ring-offset-1 ring-offset-surface-2' : ''

  const bg =
    pct === 1     ? 'bg-success text-white' :
    pct > 0       ? 'bg-warn/80 text-white' :
    day.isRevisionDay ? 'bg-accent/20 text-accent-glow' :
    day.isMockDay ?    'bg-warn/20 text-warn' :
                       'bg-surface-4 text-ink-3'

  return (
    <button
      onClick={onClick}
      className={`w-9 h-9 rounded-lg text-xs font-mono flex flex-col items-center justify-center transition-all ${bg} ${ring} hover:opacity-90`}
      title={`Day ${day.dayNumber}: ${day.topicName}`}
    >
      <span>{day.dayNumber}</span>
      {isToday && <span className="w-1 h-1 bg-white rounded-full mt-0.5 opacity-80" />}
    </button>
  )
}

// ── Week section ───────────────────────────────────────────────────────────
function WeekSection({ week, problemData, currentDay, selectedDay, onSelectDay }) {
  const status  = weekStatus(week, problemData)
  const defaultOpen =
    status === 'partial' ||
    week.days.some(d => d.dayNumber === currentDay) ||
    status === 'untouched' && week.days[0].dayNumber <= currentDay

  const [open, setOpen] = useState(defaultOpen)

  const allProbs  = week.days.flatMap(d => d.problems)
  const total     = allProbs.length
  const solved    = allProbs.filter(p => problemData[p.id]?.status === 'solved').length
  const pct       = total > 0 ? Math.round((solved / total) * 100) : 0

  const statusIcon =
    status === 'complete' ? <CheckCircle2 size={14} className="text-success" /> :
    status === 'partial'  ? <Clock size={14} className="text-warn" /> :
                            <Circle size={14} className="text-ink-4" />

  return (
    <div className="card overflow-hidden">
      {/* Week header */}
      <button
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-3 transition-colors"
        onClick={() => setOpen(o => !o)}
      >
        {statusIcon}
        <div className="flex-1 text-left min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs text-ink-3 mono">Week {week.weekNumber}</span>
            {status === 'complete' && (
              <span className="badge bg-success/10 text-success text-xs">Done</span>
            )}
          </div>
          <p className="text-sm font-medium text-ink-1 truncate">{week.weekLabel}</p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="text-right">
            <p className="text-xs mono text-ink-2">{solved}/{total}</p>
            <div className="w-20 h-1 bg-surface-4 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full rounded-full ${
                  pct === 100 ? 'bg-success' : pct > 0 ? 'bg-accent' : 'bg-surface-5'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <ChevronDown
            size={14}
            className={`text-ink-3 transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {/* Week body */}
      {open && (
        <div className="border-t border-surface-4 px-4 pb-4">
          {/* Week goal */}
          {week.weekGoal && (
            <p className="text-xs text-ink-3 italic mt-3 mb-3 leading-relaxed">
              {week.weekGoal}
            </p>
          )}

          {/* Day dots */}
          <div className="flex flex-wrap gap-2 mb-4">
            {week.days.map(day => (
              <DayDot
                key={day.dayNumber}
                day={day}
                problemData={problemData}
                currentDay={currentDay}
                isActive={selectedDay === day.dayNumber}
                onClick={() => onSelectDay(day.dayNumber === selectedDay ? null : day.dayNumber)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Day detail panel ──────────────────────────────────────────────────────
function DayPanel({ day, onClose }) {
  const { getPState, refresh, problemData } = useApp()
  const [note, setNote] = useState(() => getDayNote(day.dayNumber))
  const [customProbs, setCustomProbs] = useState(() => getCustomProblems(day.dayNumber))

  // Re-read custom probs when refresh fires
  useEffect(() => {
    setCustomProbs(getCustomProblems(day.dayNumber))
  }, [day.dayNumber, problemData])

  const total  = [...day.problems, ...customProbs].length
  const solved = [...day.problems, ...customProbs]
    .filter(p => getPState(p.id).status === 'solved').length
  const pct    = total > 0 ? Math.round((solved / total) * 100) : 0

  function handleRemoveCustom(probId) {
    removeCustomProblem(day.dayNumber, probId)
    setCustomProbs(getCustomProblems(day.dayNumber))
    refresh()
  }

  return (
    <div className="card p-5 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs text-ink-3 mono">Day {day.dayNumber}</span>
            <span className="badge bg-surface-4 text-ink-3">{day.patternFamily}</span>
            {day.isRevisionDay && <span className="badge bg-accent/10 text-accent-glow">Revision Day</span>}
            {day.isMockDay    && <span className="badge bg-warn/10 text-warn">Mock OA</span>}
          </div>
          <h2 className="text-base font-semibold text-ink-0">{day.topicName}</h2>
          {day.prerequisites?.length > 0 && (
            <p className="text-xs text-ink-4 mt-1">
              Prerequisites: {day.prerequisites.join(', ')}
            </p>
          )}
        </div>
        <button onClick={onClose} className="btn-ghost p-1 flex-shrink-0">
          <ChevronLeft size={16} />
        </button>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between text-xs text-ink-3 mb-1.5">
          <span>{solved} of {total} solved</span>
          <span className="mono">{pct}%</span>
        </div>
        <div className="h-1.5 bg-surface-4 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              pct === 100 ? 'bg-success' : pct > 0 ? 'bg-accent' : 'bg-surface-5'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Theory note */}
      {day.theoryNote && (
        <div className="bg-accent/5 border border-accent/20 rounded-lg px-3 py-2.5">
          <p className="text-xs text-ink-2 leading-relaxed">
            <span className="text-accent-glow font-medium">Core insight: </span>
            {day.theoryNote}
          </p>
        </div>
      )}

      {/* Problems */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs text-ink-3 uppercase tracking-wider">Problems</p>
          <AddCustomProblem dayNumber={day.dayNumber} />
        </div>

        {/* Roadmap problems */}
        {day.problems.map(prob => (
          <ProblemRow key={prob.id} prob={prob} />
        ))}

        {/* Custom problems */}
        {customProbs.length > 0 && (
          <>
            <p className="text-xs text-ink-4 pt-1">Custom</p>
            {customProbs.map(prob => (
              <div key={prob.id} className="relative group">
                <ProblemRow prob={prob} />
                <button
                  onClick={() => handleRemoveCustom(prob.id)}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 btn-danger p-1 text-xs transition-opacity"
                  title="Remove custom problem"
                >
                  <Trash2 size={11} />
                </button>
              </div>
            ))}
          </>
        )}

        {total === 0 && (
          <EmptyState icon={BookOpen} title="No problems yet" sub="Add custom problems for this day" />
        )}
      </div>

      {/* Day notes */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <FileText size={12} className="text-ink-3" />
          <p className="text-xs text-ink-3">Session notes</p>
        </div>
        <textarea
          className="textarea text-xs"
          rows={3}
          placeholder="What did you understand today? Any blocks? Patterns to remember?"
          value={note}
          onChange={e => setNote(e.target.value)}
          onBlur={() => saveDayNote(day.dayNumber, note)}
        />
      </div>
    </div>
  )
}

// ── Plan page ─────────────────────────────────────────────────────────────
export default function Plan() {
  const { dayNum } = useParams()
  const navigate   = useNavigate()
  const { problemData, currentDay } = useApp()

  const [selectedDay, setSelectedDay] = useState(dayNum ? parseInt(dayNum) : null)

  const allDays    = ROADMAP.flatMap(w => w.days)
  const activeDay  = allDays.find(d => d.dayNumber === selectedDay)

  function handleSelectDay(num) {
    setSelectedDay(num)
    if (num) navigate(`/plan/day/${num}`, { replace: true })
    else navigate('/plan', { replace: true })
  }

  const totalProbs  = allDays.flatMap(d => d.problems).length
  const solvedProbs = allDays.flatMap(d => d.problems)
    .filter(p => problemData[p.id]?.status === 'solved').length

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">60-Day Plan</h1>
          <p className="text-xs text-ink-3 mt-1">
            {solvedProbs} of {totalProbs} problems solved
          </p>
        </div>
        <Link to="/plan" onClick={() => setSelectedDay(null)} className="btn-ghost text-xs">
          Overview
        </Link>
      </div>

      {/* Overall progress bar */}
      <div className="card px-4 py-3 flex items-center gap-4">
        <span className="text-xs text-ink-3 flex-shrink-0 mono">
          {Math.round((solvedProbs / totalProbs) * 100)}%
        </span>
        <div className="flex-1 h-1.5 bg-surface-4 rounded-full overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all duration-700"
            style={{ width: `${Math.round((solvedProbs / totalProbs) * 100)}%` }}
          />
        </div>
        <span className="text-xs text-ink-3 flex-shrink-0">Day {currentDay}/60</span>
      </div>

      {/* Main layout */}
      <div className={`grid gap-4 ${activeDay ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Week list */}
        <div className="space-y-3">
          {ROADMAP.map(week => (
            <WeekSection
              key={week.weekNumber}
              week={week}
              problemData={problemData}
              currentDay={currentDay}
              selectedDay={selectedDay}
              onSelectDay={handleSelectDay}
            />
          ))}
        </div>

        {/* Day detail */}
        {activeDay && (
          <div className="lg:sticky lg:top-0 lg:self-start">
            <DayPanel
              day={activeDay}
              onClose={() => handleSelectDay(null)}
            />
          </div>
        )}
      </div>
    </div>
  )
}
