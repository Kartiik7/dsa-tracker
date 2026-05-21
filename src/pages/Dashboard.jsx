import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, CheckCircle2, Clock, AlertTriangle,
  RotateCcw, Flame, Target, TrendingUp, ChevronRight,
  BookOpen, Zap, Calendar
} from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { ROADMAP } from '../data/roadmap.js'
import { StatCard, ConfidenceBar, DiffBadge, EmptyState } from '../components/ui/index.jsx'
import { formatDate } from '../utils/storage.js'

// ── Today's day card ──────────────────────────────────────────────────────
function TodayCard({ day, week }) {
  const { getPState } = useApp()
  if (!day) return null

  const total = day.problems.length
  const solved = day.problems.filter(p => getPState(p.id).status === 'solved').length
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0

  const statusColor =
    pct === 100 ? 'text-success' :
    pct > 0     ? 'text-warn' :
                  'text-ink-3'
  const barColor =
    pct === 100 ? 'bg-success' :
    pct > 0     ? 'bg-warn' :
                  'bg-accent'

  return (
    <div className="card p-5 border-accent/30">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-ink-3 mono">Day {day.dayNumber}</span>
            {day.isRevisionDay && (
              <span className="badge bg-accent/10 text-accent-glow">Revision Day</span>
            )}
            {day.isMockDay && (
              <span className="badge bg-warn/10 text-warn">Mock OA</span>
            )}
          </div>
          <h2 className="text-base font-semibold text-ink-0 leading-snug">{day.topicName}</h2>
          <p className="text-xs text-ink-3 mt-1">{week?.weekLabel}</p>
          {day.theoryNote && (
            <p className="text-xs text-ink-2 mt-3 leading-relaxed border-l-2 border-accent/30 pl-3 italic">
              {day.theoryNote}
            </p>
          )}
        </div>

        <div className="flex-shrink-0 text-right">
          <p className={`text-2xl font-mono font-semibold ${statusColor}`}>{solved}/{total}</p>
          <p className="text-xs text-ink-3 mt-0.5">solved</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="h-1 bg-surface-4 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${barColor}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Problem list */}
      <div className="mt-4 space-y-1.5">
        {day.problems.map(prob => {
          const state = getPState(prob.id)
          return (
            <div key={prob.id} className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg hover:bg-surface-3 group transition-colors">
              <StatusDot status={state.status} />
              <a
                href={prob.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-sm text-ink-1 hover:text-accent-glow transition-colors truncate"
              >
                {prob.title}
              </a>
              <DiffBadge difficulty={prob.difficulty} />
              {state.confidence > 0 && (
                <span className="text-xs mono text-ink-3">{state.confidence}/5</span>
              )}
            </div>
          )
        })}
      </div>

      <Link
        to={`/plan/day/${day.dayNumber}`}
        className="btn-primary mt-4 w-full justify-center"
      >
        Open Session <ArrowRight size={14} />
      </Link>
    </div>
  )
}

function StatusDot({ status }) {
  const cls =
    status === 'solved'   ? 'bg-success' :
    status === 'attempted'? 'bg-warn' :
                            'bg-surface-5'
  return <span className={`w-2 h-2 rounded-full flex-shrink-0 ${cls}`} />
}

// ── Revision due widget ────────────────────────────────────────────────────
function RevisionWidget({ items }) {
  if (!items.length) {
    return (
      <div className="card p-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 size={16} className="text-success" />
        </div>
        <div>
          <p className="text-sm font-medium text-ink-1">Revision clear</p>
          <p className="text-xs text-ink-3 mt-0.5">No reviews due today</p>
        </div>
      </div>
    )
  }

  const overdue = items.filter(p => p.nextReviewDate < new Date().toISOString().split('T')[0])

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <RotateCcw size={14} className="text-warn" />
          <span className="text-sm font-medium text-ink-1">Revision Due</span>
        </div>
        <div className="flex items-center gap-2">
          {overdue.length > 0 && (
            <span className="badge bg-danger/10 text-danger">{overdue.length} overdue</span>
          )}
          <span className="badge bg-warn/10 text-warn">{items.length} total</span>
        </div>
      </div>
      <div className="space-y-1.5 max-h-48 overflow-y-auto">
        {items.slice(0, 6).map(p => (
          <div key={p.id} className="flex items-center gap-2 py-1">
            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
              p.nextReviewDate < new Date().toISOString().split('T')[0]
                ? 'bg-danger' : 'bg-warn'
            }`} />
            <a href={p.link} target="_blank" rel="noopener noreferrer"
               className="flex-1 text-xs text-ink-2 hover:text-ink-0 truncate transition-colors">
              {p.title}
            </a>
            <ConfidenceBar value={p.confidence} size="sm" />
          </div>
        ))}
        {items.length > 6 && (
          <p className="text-xs text-ink-3 text-center pt-1">+{items.length - 6} more</p>
        )}
      </div>
      <Link to="/revision" className="btn-ghost w-full justify-center mt-3 text-xs">
        Go to Revision <ChevronRight size={12} />
      </Link>
    </div>
  )
}

// ── Streak / heatmap row ───────────────────────────────────────────────────
function HeatmapRow({ allDays, problemData }) {
  const last14 = allDays.slice(-14)
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Flame size={14} className="text-warn" />
        <span className="text-sm font-medium text-ink-1">Last 14 Days</span>
      </div>
      <div className="flex gap-1">
        {last14.map(day => {
          const solved = day.problems.filter(p => problemData[p.id]?.status === 'solved').length
          const total  = day.problems.length
          const pct    = total > 0 ? solved / total : 0
          const bg =
            pct === 0              ? 'bg-surface-4' :
            pct < 0.5              ? 'bg-accent/30' :
            pct < 1                ? 'bg-accent/60' :
                                     'bg-accent'
          return (
            <div
              key={day.dayNumber}
              title={`Day ${day.dayNumber}: ${solved}/${total} solved`}
              className={`flex-1 h-8 rounded-sm ${bg} transition-colors`}
            />
          )
        })}
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-ink-4">14 days ago</span>
        <span className="text-xs text-ink-4">Today</span>
      </div>
    </div>
  )
}

// ── Pattern summary strip ──────────────────────────────────────────────────
function PatternStrip({ patternStats }) {
  const weak   = patternStats.filter(p => p.avgConfidence > 0 && p.avgConfidence < 3).slice(0, 3)
  const strong = patternStats.filter(p => p.avgConfidence >= 4).slice(0, 3)

  if (!weak.length && !strong.length) return null

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Target size={14} className="text-accent-glow" />
        <span className="text-sm font-medium text-ink-1">Pattern Status</span>
      </div>
      <div className="space-y-3">
        {weak.length > 0 && (
          <div>
            <p className="text-xs text-danger mb-2 flex items-center gap-1">
              <AlertTriangle size={10} /> Needs attention
            </p>
            <div className="space-y-1.5">
              {weak.map(p => (
                <div key={p.pattern} className="flex items-center justify-between">
                  <span className="text-xs text-ink-2">{p.pattern}</span>
                  <ConfidenceBar value={Math.round(p.avgConfidence)} size="sm" />
                </div>
              ))}
            </div>
          </div>
        )}
        {strong.length > 0 && (
          <div>
            <p className="text-xs text-success mb-2">Strong patterns</p>
            <div className="space-y-1.5">
              {strong.map(p => (
                <div key={p.pattern} className="flex items-center justify-between">
                  <span className="text-xs text-ink-2">{p.pattern}</span>
                  <ConfidenceBar value={Math.round(p.avgConfidence)} size="sm" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Link to="/progress" className="btn-ghost w-full justify-center mt-3 text-xs">
        Full progress <ChevronRight size={12} />
      </Link>
    </div>
  )
}

// ── Upcoming days widget ───────────────────────────────────────────────────
function UpcomingDays({ currentDay, allDays }) {
  const upcoming = allDays
    .filter(d => d.dayNumber > currentDay && d.dayNumber <= currentDay + 4)

  if (!upcoming.length) return null

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Calendar size={14} className="text-ink-3" />
        <span className="text-sm font-medium text-ink-1">Coming Up</span>
      </div>
      <div className="space-y-2">
        {upcoming.map(day => (
          <Link
            key={day.dayNumber}
            to={`/plan/day/${day.dayNumber}`}
            className="flex items-center gap-3 py-1.5 hover:bg-surface-3 rounded-lg px-1 transition-colors group"
          >
            <span className="text-xs mono text-ink-4 w-12">Day {day.dayNumber}</span>
            <span className="flex-1 text-xs text-ink-2 group-hover:text-ink-0 truncate transition-colors">
              {day.topicName}
            </span>
            <span className="badge bg-surface-4 text-ink-3">{day.patternFamily}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

// ── Main Dashboard ────────────────────────────────────────────────────────
export default function Dashboard() {
  const { stats, revisionDue, patternStats, currentDay, problemData } = useApp()

  const allDays  = ROADMAP.flatMap(w => w.days)
  const todayDay = allDays.find(d => d.dayNumber === currentDay)
  const todayWeek = ROADMAP.find(w => w.days.some(d => d.dayNumber === currentDay))

  const daysCompleted = allDays.filter(d =>
    d.problems.length > 0 &&
    d.problems.every(p => problemData[p.id]?.status === 'solved')
  ).length

  const daysLeft = Math.max(0, 60 - currentDay + 1)

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="text-xs text-ink-3 mt-1">
            Day {currentDay} of 60 · {daysLeft} days remaining
          </p>
        </div>
        <div className="flex items-center gap-2">
          {stats.revDue > 0 && (
            <Link to="/revision" className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-warn/10 text-warn text-xs font-medium hover:bg-warn/20 transition-colors">
              <RotateCcw size={12} />
              {stats.revDue} due
            </Link>
          )}
        </div>
      </div>

      {/* Stat strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          label="Solved"
          value={stats.solved}
          sub={`of ${stats.total} problems`}
          icon={CheckCircle2}
          color="text-success"
        />
        <StatCard
          label="Days Done"
          value={daysCompleted}
          sub="fully completed"
          icon={Flame}
          color="text-warn"
        />
        <StatCard
          label="Completion"
          value={`${stats.completion}%`}
          sub="of roadmap"
          icon={TrendingUp}
          color="text-accent-glow"
        />
        <StatCard
          label="Avg Confidence"
          value={stats.avgConf || '—'}
          sub="across solved"
          icon={Zap}
          color={stats.avgConf >= 4 ? 'text-success' : stats.avgConf >= 3 ? 'text-warn' : 'text-danger'}
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Today's session (wider) */}
        <div className="lg:col-span-2 space-y-4">
          {todayDay
            ? <TodayCard day={todayDay} week={todayWeek} />
            : (
              <div className="card p-8 flex flex-col items-center justify-center text-center">
                <BookOpen size={32} className="text-ink-4 mb-3" />
                <p className="text-ink-2 text-sm font-medium">60-day journey complete!</p>
                <p className="text-ink-3 text-xs mt-1">Review your progress and weak patterns below</p>
                <Link to="/progress" className="btn-primary mt-4">View Progress</Link>
              </div>
            )
          }
          <HeatmapRow allDays={allDays} problemData={problemData} />
        </div>

        {/* Right: Sidebar widgets */}
        <div className="space-y-4">
          <RevisionWidget items={revisionDue} />
          <PatternStrip patternStats={patternStats} />
          <UpcomingDays currentDay={currentDay} allDays={allDays} />
        </div>
      </div>
    </div>
  )
}
