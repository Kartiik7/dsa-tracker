import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { addCustomProblem } from '../utils/storage.js'
import { Modal } from './ui/index.jsx'

export default function AddCustomProblem({ dayNumber }) {
  const { refresh } = useApp()
  const [open, setOpen]       = useState(false)
  const [title, setTitle]     = useState('')
  const [link, setLink]       = useState('')
  const [diff, setDiff]       = useState('medium')
  const [pattern, setPattern] = useState('')

  function handleAdd() {
    if (!title.trim()) return
    addCustomProblem(dayNumber, {
      title: title.trim(),
      link: link.trim() || '#',
      difficulty: diff,
      patterns: pattern.trim() ? [pattern.trim()] : [],
    })
    refresh()
    setTitle(''); setLink(''); setPattern(''); setDiff('medium')
    setOpen(false)
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="btn-ghost text-xs"
      >
        <Plus size={13} /> Add problem
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Custom Problem">
        <div className="space-y-3">
          <div>
            <label className="text-xs text-ink-3 mb-1 block">Problem Title *</label>
            <input
              className="input text-sm"
              placeholder="e.g. Two Sum Variant"
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
              autoFocus
            />
          </div>
          <div>
            <label className="text-xs text-ink-3 mb-1 block">URL (optional)</label>
            <input
              className="input text-sm"
              placeholder="https://leetcode.com/problems/..."
              value={link}
              onChange={e => setLink(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-ink-3 mb-1 block">Difficulty</label>
              <select className="select text-sm" value={diff} onChange={e => setDiff(e.target.value)}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-ink-3 mb-1 block">Pattern</label>
              <input
                className="input text-sm"
                placeholder="e.g. Two Pointers"
                value={pattern}
                onChange={e => setPattern(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={handleAdd} className="btn-primary flex-1 justify-center text-sm">
              <Plus size={14} /> Add Problem
            </button>
            <button onClick={() => setOpen(false)} className="btn-ghost text-sm px-4">
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}
