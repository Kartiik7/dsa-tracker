import { useState } from 'react'
import { BarChart3, TrendingUp, Target, Zap, AlertTriangle, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { ROADMAP } from '../data/roadmap.js'
import { ProgressBar, EmptyState } from '../components/ui/index.jsx'

// ── Confidence label & color helpers ──────────────────────────────────────
const confLabel = v =>
  !v      ? 'None' :
  v <= 1  ? 'Weak' :
  v <= 2  ? 'Shaky' :
  v <= 3  ? 'Okay' :
  v <= 4  ? 'Good' :
            'Strong'

const confColor = v =>
  !v      ? 'text-ink-4' :
  v <= 1  ? 'text-danger' :
  v <= 2  ? 'text-orange-400' :
  v <= 3  ? 'text-warn' :
  v <= 4  ? 'text-info' :
            'text-success'

const confBarColor = v =>
  !v      ? 'bg-surface-5' :
  v <= 1  ? 'bg-danger' :
  v <= 2  ? 'bg-orange-400' :
  v <= 3  ? 'bg-warn' :
  v <= 4  ? 'bg-info' :
            'bg-success'

// ── Pattern mastery card ──────────────────────────────────────────────────
function PatternMasteryCard({ stat }) {
  const { avgConfidence: avg, solved, total, pattern, completion } = stat
  const rounded = Math.round(avg)

  return (
    <div className="card-sm p-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-ink-1 truncate">{pattern}</span>
            <span className={`text-xs mono font-medium ${confColor(rounded)}`}>
              {avg > 0 ? confLabel(rounded) : '—'}
            </span>
          </div>
          {/* Completion bar */}
          <div className="h-1 bg-surface-4 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${confBarColor(rounded)}`}
              style={{ width: `${completion}%` }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-ink-4">{solved}/{total} solved</span>
            {avg > 0 && (
              <span className={`text-xs mono ${confColor(rounded)}`}>{avg}/5</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Heatmap ────────────────────────────────────────────────────────────────
function Heatmap({ allDays, problemData }) {
  const COLS = 10
  const rows = []
  for (let i = 0; i < allDays.length; i += COLS) {
    rows.push(allDays.slice(i, i + COLS))
  }

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 size={14} className="text-ink-3" />
        <h2 className="text-sm font-medium text-ink-1">60-Day Progress Map</h2>
      </div>
      <div className="space-y-1">
        {rows.map((row, ri) => (
          <div key={ri} className="flex gap-1">
            {row.map(day => {
              const total  = day.problems.length
              const solved = day.problems.filter(p => problemData[p.id]?.status === 'solved').length
              const attempted = day.problems.filter(p => problemData[p.id]?.status === 'attempted').length
              const pct = total > 0 ? solved / total : 0

              const bg =
                total === 0      ? 'bg-surface-3' :
                pct === 1        ? 'bg-success' :
                pct > 0.5        ? 'bg-accent/70' :
                pct > 0          ? 'bg-accent/35' :
                attempted > 0    ? 'bg-warn/30' :
                                   'bg-surface-4'

              return (
                <div
                  key={day.dayNumber}
                  title={`Day ${day.dayNumber}: ${day.topicName} — ${solved}/${total}`}
                  className={`flex-1 h-7 rounded-sm ${bg} flex items-center justify-center transition-colors`}
                >
                  <span className="text-xs mono text-white/60">{day.dayNumber}</span>
                </div>
              )
            })}
          </div>
        ))}
      </div>
      {/* Legend */}
      <div className="flex items-center gap-4 mt-3">
        {[
          { color: 'bg-surface-4', label: 'Not started' },
          { color: 'bg-accent/35', label: 'Partial' },
          { color: 'bg-accent/70', label: 'Mostly done' },
          { color: 'bg-success',   label: 'Complete' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-sm ${color}`} />
            <span className="text-xs text-ink-4">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Weekly breakdown ───────────────────────────────────────────────────────
function WeeklyBreakdown({ problemData }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={14} className="text-ink-3" />
        <h2 className="text-sm font-medium text-ink-1">Weekly Breakdown</h2>
      </div>
      <div className="space-y-3">
        {ROADMAP.map(week => {
          const allProbs  = week.days.flatMap(d => d.problems)
          const total     = allProbs.length
          const solved    = allProbs.filter(p => problemData[p.id]?.status === 'solved').length
          const attempted = allProbs.filter(p => problemData[p.id]?.status === 'attempted').length
          const pct       = total > 0 ? Math.round((solved / total) * 100) : 0

          return (
            <div key={week.weekNumber} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs mono text-ink-4 w-10">W{week.weekNumber}</span>
                  <span className="text-xs text-ink-2 truncate max-w-[180px]">{week.weekLabel}</span>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {attempted > 0 && (
                    <span className="text-xs text-warn">{attempted} attempted</span>
                  )}
                  <span className="text-xs mono text-ink-2">{solved}/{total}</span>
                  <span className={`text-xs mono font-medium ${
                    pct === 100 ? 'text-success' : pct > 0 ? 'text-accent-glow' : 'text-ink-4'
                  }`}>{pct}%</span>
                </div>
              </div>
              <div className="h-1 bg-surface-4 rounded-full overflow-hidden ml-10">
                <div
                  className={`h-full rounded-full ${pct === 100 ? 'bg-success' : 'bg-accent'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Mock-flagged problems list ─────────────────────────────────────────────
function MockPool({ allProblems, problemData }) {
  const mocked = allProblems
    .filter(p => problemData[p.id]?.flagForMock)
    .map(p => ({ ...p, ...problemData[p.id] }))

  if (!mocked.length) return null

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Zap size={14} className="text-warn" />
        <h2 className="text-sm font-medium text-ink-1">Mock OA Pool</h2>
        <span className="badge bg-warn/10 text-warn">{mocked.length}</span>
      </div>
      <p className="text-xs text-ink-3 mb-3">
        Problems bookmarked for timed mock OA practice. Attempt 2–3 cold, 45-min cap.
      </p>
      <div className="space-y-1.5 max-h-64 overflow-y-auto">
        {mocked.map(p => (
          <a
            key={p.id}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-surface-3 transition-colors group"
          >
            <span className="flex-1 text-xs text-ink-2 group-hover:text-ink-0 truncate">{p.title}</span>
            {p.patterns?.[0] && (
              <span className="tag bg-surface-4 text-ink-3 text-xs">{p.patterns[0]}</span>
            )}
            <ArrowUpRight size={10} className="text-ink-4 flex-shrink-0" />
          </a>
        ))}
      </div>
    </div>
  )
}

// ── Difficulty distribution ────────────────────────────────────────────────
function DiffDistribution({ allProblems, problemData }) {
  const solved = allProblems.filter(p => problemData[p.id]?.status === 'solved')

  const counts = solved.reduce((acc, p) => {
    acc[p.difficulty] = (acc[p.difficulty] || 0) + 1
    return acc
  }, { easy: 0, medium: 0, hard: 0 })

  const total = solved.length || 1

  const bars = [
    { key: 'easy',   color: 'bg-success', label: 'Easy',   textColor: 'text-success' },
    { key: 'medium', color: 'bg-warn',    label: 'Medium', textColor: 'text-warn' },
    { key: 'hard',   color: 'bg-danger',  label: 'Hard',   textColor: 'text-danger' },
  ]

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Target size={14} className="text-ink-3" />
        <h2 className="text-sm font-medium text-ink-1">Solved by Difficulty</h2>
      </div>
      <div className="space-y-3">
        {bars.map(({ key, color, label, textColor }) => (
          <div key={key} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className={textColor}>{label}</span>
              <span className="mono text-ink-3">{counts[key]}</span>
            </div>
            <div className="h-2 bg-surface-4 rounded-full overflow-hidden">
              <div
                className={`h-full ${color} rounded-full transition-all duration-700`}
                style={{ width: `${Math.round((counts[key] / total) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-ink-4 mt-3">
        Ideal ratio for placement: 20% easy · 60% medium · 20% hard
      </p>
    </div>
  )
}

// ── Summary stats row ─────────────────────────────────────────────────────
function SummaryRow({ stats, revisionDue, weakProblems }) {
  const items = [
    {
      label: 'Completion',
      value: `${stats.completion}%`,
      sub: `${stats.solved}/${stats.total} problems`,
      color: stats.completion >= 80 ? 'text-success' : stats.completion >= 40 ? 'text-warn' : 'text-ink-1',
    },
    {
      label: 'Avg Confidence',
      value: stats.avgConf > 0 ? `${stats.avgConf}/5` : '—',
      sub: stats.avgConf >= 4 ? 'Strong' : stats.avgConf >= 3 ? 'Okay' : 'Needs work',
      color: stats.avgConf >= 4 ? 'text-success' : stats.avgConf >= 3 ? 'text-warn' : 'text-danger',
    },
    {
      label: 'Revision Due',
      value: revisionDue.length,
      sub: revisionDue.length === 0 ? 'All clear' : 'pending review',
      color: revisionDue.length === 0 ? 'text-success' : 'text-warn',
    },
    {
      label: 'Weak Problems',
      value: weakProblems.length,
      sub: weakProblems.length === 0 ? 'None' : 'conf ≤ 2',
      color: weakProblems.length === 0 ? 'text-success' : 'text-danger',
    },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {items.map(({ label, value, sub, color }) => (
        <div key={label} className="stat-card">
          <span className="text-xs text-ink-3">{label}</span>
          <span className={`text-2xl font-mono font-semibold ${color}`}>{value}</span>
          <span className="text-xs text-ink-3">{sub}</span>
        </div>
      ))}
    </div>
  )
}

// ── Progress page ─────────────────────────────────────────────────────────
export default function Progress() {
  const { stats, revisionDue, weakProblems, patternStats, allProblems, problemData } = useApp()
  const [patternFilter, setPatternFilter] = useState('all') // all | weak | strong

  const allDays = ROADMAP.flatMap(w => w.days)

  const filteredStats =
    patternFilter === 'weak'   ? patternStats.filter(p => p.avgConfidence > 0 && p.avgConfidence < 3) :
    patternFilter === 'strong' ? patternStats.filter(p => p.avgConfidence >= 4) :
    patternStats

  const weakPatterns   = patternStats.filter(p => p.avgConfidence > 0 && p.avgConfidence < 3)
  const strongPatterns = patternStats.filter(p => p.avgConfidence >= 4)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="page-title">Progress</h1>
        <p className="text-xs text-ink-3 mt-1">
          Real metrics only. What actually predicts interview performance.
        </p>
      </div>

      {/* Summary row */}
      <SummaryRow stats={stats} revisionDue={revisionDue} weakProblems={weakProblems} />

      {/* Heatmap */}
      <Heatmap allDays={allDays} problemData={problemData} />

      {/* Pattern mastery + weekly */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pattern mastery */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target size={14} className="text-ink-3" />
              <h2 className="text-sm font-medium text-ink-1">Pattern Mastery</h2>
            </div>
            <div className="flex gap-1">
              {['all', 'weak', 'strong'].map(f => (
                <button
                  key={f}
                  onClick={() => setPatternFilter(f)}
                  className={`px-2 py-1 rounded text-xs transition-colors capitalize ${
                    patternFilter === f
                      ? 'bg-accent/20 text-accent-glow'
                      : 'text-ink-3 hover:text-ink-1'
                  }`}
                >
                  {f} {f === 'weak' && weakPatterns.length > 0 ? `(${weakPatterns.length})` : ''}
                  {f === 'strong' && strongPatterns.length > 0 ? `(${strongPatterns.length})` : ''}
                </button>
              ))}
            </div>
          </div>

          {weakPatterns.length > 0 && patternFilter === 'all' && (
            <div className="flex items-center gap-2 text-xs text-danger bg-danger/5 border border-danger/20 rounded-lg px-3 py-2">
              <AlertTriangle size={12} />
              {weakPatterns.length} pattern{weakPatterns.length > 1 ? 's' : ''} need attention
            </div>
          )}

          {filteredStats.length === 0 ? (
            <EmptyState
              icon={BarChart3}
              title="No data yet"
              sub="Solve problems and rate your confidence to see pattern mastery."
            />
          ) : (
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {filteredStats.map(stat => (
                <PatternMasteryCard key={stat.pattern} stat={stat} />
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <WeeklyBreakdown problemData={problemData} />
          <DiffDistribution allProblems={allProblems} problemData={problemData} />
          <MockPool allProblems={allProblems} problemData={problemData} />
        </div>
      </div>

      {/* Advice section */}
      {stats.avgConf > 0 && stats.avgConf < 3 && (
        <div className="card p-4 border-danger/20">
          <div className="flex items-start gap-3">
            <AlertTriangle size={16} className="text-danger flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-ink-1 mb-1">Average confidence is below 3</p>
              <p className="text-xs text-ink-3 leading-relaxed">
                Focus on pattern-based revision over new problems. Solving new problems
                when existing ones are weak builds surface area, not depth. Pick your
                2 weakest patterns and spend dedicated 1-hour focused blocks on those.
              </p>
            </div>
          </div>
        </div>
      )}

      {stats.completion >= 80 && stats.avgConf >= 4 && (
        <div className="card p-4 border-success/20">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={16} className="text-success flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-ink-1 mb-1">Strong preparation signal</p>
              <p className="text-xs text-ink-3 leading-relaxed">
                80%+ completion with strong average confidence means you're in good shape.
                Shift focus to timed mock OA sessions — 2 problems, 45-min hard cap, no hints.
                That's the closest simulation of real interview conditions.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
