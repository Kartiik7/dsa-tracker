import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react'
import { getAllProblems, ROADMAP } from '../data/roadmap.js'
import {
  getProblemState, updateProblemState, markProblemSolved, recordRevision,
  getRevisionDue, getWeakProblems, getPatternStats, getAllProblemData,
  getCustomProblems, initMeta, getCurrentDay, getStartDate,
} from '../utils/storage.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [tick, setTick] = useState(0)
  const [startDate, setStartDate] = useState(null)

  useEffect(() => {
    const sd = initMeta()
    setStartDate(sd)
  }, [])

  const refresh = useCallback(() => setTick(t => t + 1), [])

  const allRoadmapProblems = useMemo(() => getAllProblems(), [])

  const allProblems = useMemo(() => {
    const roadmapOnes = allRoadmapProblems
    const customAll = ROADMAP.flatMap(w =>
      w.days.flatMap(d => {
        const custom = getCustomProblems(d.dayNumber)
        return custom.map(cp => ({
          ...cp,
          dayNumber: d.dayNumber,
          topicName: d.topicName,
          patterns: cp.patterns || [],
        }))
      })
    )
    return [...roadmapOnes, ...customAll]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, allRoadmapProblems])

  const problemData = useMemo(() => getAllProblemData(), [tick])

  const getPState = useCallback((id) => {
    return problemData[id] ?? { status: 'unsolved', confidence: 0, notes: '', flagForRevision: false, flagForMock: false }
  }, [problemData])

  const markSolved = useCallback((id, confidence) => {
    markProblemSolved(id, confidence)
    refresh()
  }, [refresh])

  const markAttempted = useCallback((id) => {
    updateProblemState(id, { status: 'attempted' })
    refresh()
  }, [refresh])

  const markUnsolved = useCallback((id) => {
    updateProblemState(id, { status: 'unsolved', confidence: 0, solvedAt: null, nextReviewDate: null })
    refresh()
  }, [refresh])

  const doRevision = useCallback((id, confidence) => {
    recordRevision(id, confidence)
    refresh()
  }, [refresh])

  const updateNotes = useCallback((id, notes) => {
    updateProblemState(id, { notes })
    refresh()
  }, [refresh])

  const toggleFlag = useCallback((id, flag) => {
    const current = getPState(id)
    updateProblemState(id, { [flag]: !current[flag] })
    refresh()
  }, [getPState, refresh])

  const revisionDue = useMemo(() => getRevisionDue(allProblems), [allProblems, tick])
  const weakProblems = useMemo(() => getWeakProblems(allProblems), [allProblems, tick])
  const patternStats = useMemo(() => getPatternStats(allProblems), [allProblems, tick])

  const stats = useMemo(() => {
    const data = problemData
    const all = allRoadmapProblems
    const solved = all.filter(p => data[p.id]?.status === 'solved').length
    const attempted = all.filter(p => data[p.id]?.status === 'attempted').length
    const total = all.length
    const revDue = revisionDue.length
    const avgConf = (() => {
      const rated = all.filter(p => data[p.id]?.confidence > 0)
      if (!rated.length) return 0
      return +(rated.reduce((s, p) => s + data[p.id].confidence, 0) / rated.length).toFixed(1)
    })()
    return { solved, attempted, total, revDue, avgConf, completion: total > 0 ? Math.round((solved / total) * 100) : 0 }
  }, [allRoadmapProblems, problemData, revisionDue.length, tick])

  const currentDay = useMemo(() => getCurrentDay(startDate), [startDate, tick])

  const value = {
    allProblems, problemData, startDate, currentDay, tick,
    getPState, markSolved, markAttempted, markUnsolved, doRevision,
    updateNotes, toggleFlag, refresh,
    revisionDue, weakProblems, patternStats, stats,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
