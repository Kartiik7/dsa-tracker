// ─── localStorage Keys ────────────────────────────────────────────────────
const KEYS = {
  PROBLEM_DATA: 'dsa_problem_data',    // { [problemId]: ProblemState }
  DAY_NOTES: 'dsa_day_notes',          // { [dayNumber]: string }
  CUSTOM_PROBLEMS: 'dsa_custom',       // { [dayNumber]: CustomProblem[] }
  META: 'dsa_meta',                    // { startDate, lastVisit }
  WEEK_NOTES: 'dsa_week_notes',        // { [weekNumber]: string }
  SETTINGS: 'dsa_settings',            // { theme, dailyTarget }
}

// ─── Default problem state ────────────────────────────────────────────────
export function defaultProblemState() {
  return {
    status: 'unsolved',       // 'unsolved' | 'attempted' | 'solved'
    confidence: 0,            // 0 = unrated, 1-5
    notes: '',
    solvedAt: null,           // ISO date string
    nextReviewDate: null,     // ISO date string
    lastReviewDate: null,     // ISO date string
    reviewCycle: 0,           // which interval index we're at
    flagForRevision: false,
    flagForMock: false,
  }
}

// ─── Generic helpers ──────────────────────────────────────────────────────
function load(key, fallback = {}) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    console.error('localStorage write failed for', key)
    return false
  }
}

// ─── Problem data ─────────────────────────────────────────────────────────
export function getProblemData() {
  return load(KEYS.PROBLEM_DATA, {})
}

export function getProblemState(problemId) {
  const all = getProblemData()
  return all[problemId] ?? defaultProblemState()
}

export function updateProblemState(problemId, patch) {
  const all = getProblemData()
  const current = all[problemId] ?? defaultProblemState()
  const updated = { ...current, ...patch }
  save(KEYS.PROBLEM_DATA, { ...all, [problemId]: updated })
  return updated
}

export function markProblemSolved(problemId, confidence) {
  const today = new Date().toISOString().split('T')[0]
  return updateProblemState(problemId, {
    status: 'solved',
    confidence,
    solvedAt: today,
    lastReviewDate: today,
    nextReviewDate: addDays(today, 2), // first review in 2 days
    reviewCycle: 0,
  })
}

export function recordRevision(problemId, confidence) {
  const state = getProblemState(problemId)
  const today = new Date().toISOString().split('T')[0]
  const INTERVALS = [2, 5, 14, 30]
  const nextCycle = Math.min(state.reviewCycle + 1, INTERVALS.length - 1)
  const nextInterval = INTERVALS[nextCycle]

  return updateProblemState(problemId, {
    confidence,
    lastReviewDate: today,
    nextReviewDate: addDays(today, nextInterval),
    reviewCycle: nextCycle,
    flagForRevision: confidence <= 2, // auto-flag weak
  })
}

// ─── Day notes ────────────────────────────────────────────────────────────
export function getDayNote(dayNumber) {
  return load(KEYS.DAY_NOTES, {})[dayNumber] ?? ''
}

export function saveDayNote(dayNumber, note) {
  const all = load(KEYS.DAY_NOTES, {})
  save(KEYS.DAY_NOTES, { ...all, [dayNumber]: note })
}

// ─── Week notes ───────────────────────────────────────────────────────────
export function getWeekNote(weekNumber) {
  return load(KEYS.WEEK_NOTES, {})[weekNumber] ?? ''
}

export function saveWeekNote(weekNumber, note) {
  const all = load(KEYS.WEEK_NOTES, {})
  save(KEYS.WEEK_NOTES, { ...all, [weekNumber]: note })
}

// ─── Custom problems ──────────────────────────────────────────────────────
export function getCustomProblems(dayNumber) {
  return load(KEYS.CUSTOM_PROBLEMS, {})[dayNumber] ?? []
}

export function addCustomProblem(dayNumber, problem) {
  const all = load(KEYS.CUSTOM_PROBLEMS, {})
  const existing = all[dayNumber] ?? []
  const newProblem = {
    ...problem,
    id: `custom_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    isCustom: true,
  }
  save(KEYS.CUSTOM_PROBLEMS, { ...all, [dayNumber]: [...existing, newProblem] })
  return newProblem
}

export function removeCustomProblem(dayNumber, problemId) {
  const all = load(KEYS.CUSTOM_PROBLEMS, {})
  const existing = all[dayNumber] ?? []
  save(KEYS.CUSTOM_PROBLEMS, {
    ...all,
    [dayNumber]: existing.filter(p => p.id !== problemId),
  })
}

// ─── Meta / app state ────────────────────────────────────────────────────
export function getMeta() {
  return load(KEYS.META, { startDate: null, lastVisit: null })
}

export function initMeta() {
  const existing = getMeta()
  if (!existing.startDate) {
    const today = new Date().toISOString().split('T')[0]
    save(KEYS.META, { startDate: today, lastVisit: today })
    return today
  }
  save(KEYS.META, { ...existing, lastVisit: new Date().toISOString().split('T')[0] })
  return existing.startDate
}

export function getStartDate() {
  return getMeta().startDate
}

// ─── Settings ─────────────────────────────────────────────────────────────
export function getSettings() {
  return load(KEYS.SETTINGS, { dailyTarget: 5 })
}

export function saveSettings(patch) {
  const current = getSettings()
  save(KEYS.SETTINGS, { ...current, ...patch })
}

// ─── Computed / analytics ─────────────────────────────────────────────────
export function getAllProblemData() {
  return load(KEYS.PROBLEM_DATA, {})
}

export function getRevisionDue(allProblems) {
  const today = new Date().toISOString().split('T')[0]
  const data = getProblemData()

  return allProblems
    .filter(p => {
      const state = data[p.id]
      if (!state || state.status !== 'solved') return false
      if (!state.nextReviewDate) return false
      return state.nextReviewDate <= today
    })
    .map(p => ({
      ...p,
      ...data[p.id],
    }))
    .sort((a, b) => (a.nextReviewDate < b.nextReviewDate ? -1 : 1))
}

export function getWeakProblems(allProblems, threshold = 2) {
  const data = getProblemData()
  return allProblems
    .filter(p => {
      const state = data[p.id]
      return state && state.confidence > 0 && state.confidence <= threshold
    })
    .map(p => ({ ...p, ...data[p.id] }))
}

export function getPatternStats(allProblems) {
  const data = getProblemData()
  const stats = {}

  allProblems.forEach(p => {
    const state = data[p.id] ?? defaultProblemState()
    p.patterns.forEach(pattern => {
      if (!stats[pattern]) {
        stats[pattern] = { total: 0, solved: 0, confidenceSum: 0, confidenceCount: 0 }
      }
      stats[pattern].total++
      if (state.status === 'solved') {
        stats[pattern].solved++
        if (state.confidence > 0) {
          stats[pattern].confidenceSum += state.confidence
          stats[pattern].confidenceCount++
        }
      }
    })
  })

  return Object.entries(stats).map(([pattern, s]) => ({
    pattern,
    total: s.total,
    solved: s.solved,
    avgConfidence: s.confidenceCount > 0 ? +(s.confidenceSum / s.confidenceCount).toFixed(1) : 0,
    completion: s.total > 0 ? Math.round((s.solved / s.total) * 100) : 0,
  })).sort((a, b) => a.pattern.localeCompare(b.pattern))
}

export function exportData() {
  const data = {
    problems: load(KEYS.PROBLEM_DATA, {}),
    dayNotes: load(KEYS.DAY_NOTES, {}),
    weekNotes: load(KEYS.WEEK_NOTES, {}),
    custom: load(KEYS.CUSTOM_PROBLEMS, {}),
    meta: load(KEYS.META, {}),
    settings: load(KEYS.SETTINGS, {}),
    exportedAt: new Date().toISOString(),
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `dsa-tracker-backup-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function importData(jsonString) {
  try {
    const data = JSON.parse(jsonString)
    if (data.problems) save(KEYS.PROBLEM_DATA, data.problems)
    if (data.dayNotes) save(KEYS.DAY_NOTES, data.dayNotes)
    if (data.weekNotes) save(KEYS.WEEK_NOTES, data.weekNotes)
    if (data.custom) save(KEYS.CUSTOM_PROBLEMS, data.custom)
    if (data.meta) save(KEYS.META, data.meta)
    if (data.settings) save(KEYS.SETTINGS, data.settings)
    return true
  } catch {
    return false
  }
}

// ─── Utility ──────────────────────────────────────────────────────────────
function addDays(dateStr, n) {
  const d = new Date(dateStr)
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}

export function getCurrentDay(startDate) {
  if (!startDate) return 1
  const start = new Date(startDate)
  const today = new Date()
  const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24))
  return Math.max(1, Math.min(diff + 1, 60))
}

export function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export function daysUntil(dateStr) {
  if (!dateStr) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(dateStr)
  target.setHours(0, 0, 0, 0)
  return Math.round((target - today) / (1000 * 60 * 60 * 24))
}
