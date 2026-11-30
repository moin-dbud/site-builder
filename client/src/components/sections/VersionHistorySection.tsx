import React, { useState } from 'react'
import {
  GitCommitIcon,
  RotateCcwIcon,
  CheckCircle2Icon,
  ClockIcon,
  FileCode2Icon,
} from 'lucide-react'
import { SelectionWord } from './SelectionWord'

interface VersionSnapshot {
  version: string
  gitHash: string
  title: string
  timestamp: string
  trigger: string
  summary: string
  additions: number
  deletions: number
  diffLines: { type: 'add' | 'del' | 'same'; text: string }[]
}

const SNAPSHOTS: VersionSnapshot[] = [
  {
    version: 'v4',
    gitHash: '8f3c1a',
    title: 'Mobile Nav & Booking Form Refinement',
    timestamp: '2 mins ago',
    trigger: 'Prompt: "Make booking form two-column and tighten mobile padding"',
    summary: 'Adjusted form input grid on mobile viewports. Added touch feedback to CTA.',
    additions: 12,
    deletions: 4,
    diffLines: [
      { type: 'same', text: '  <!-- Reservation Form Container -->' },
      { type: 'del', text: '- <form class="flex flex-col gap-6 w-full">' },
      { type: 'add', text: '+ <form class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">' },
      { type: 'same', text: '    <input type="text" placeholder="Full Name" class="p-3 rounded-lg" />' },
      { type: 'del', text: '-   <input type="email" placeholder="Email" class="p-3 rounded-lg mt-2" />' },
      { type: 'add', text: '+   <input type="email" placeholder="Email" class="p-3 rounded-lg" />' },
      { type: 'add', text: '+   <button type="submit" class="sm:col-span-2 min-h-[44px] bg-[#8B5E3C] text-white">Reserve</button>' },
    ],
  },
  {
    version: 'v3',
    gitHash: '4e92bd',
    title: 'Seasonal Tasting Menu Ledger Added',
    timestamp: '14 mins ago',
    trigger: 'Prompt: "Add a 3-item tasting menu ledger with origin notes and prices"',
    summary: 'Generated structured index rows with hairline dividers and price metadata.',
    additions: 24,
    deletions: 2,
    diffLines: [
      { type: 'same', text: '  <!-- Tasting Ledger -->' },
      { type: 'add', text: '+ <div class="divide-y divide-[#E8DEC8] border-y border-[#E8DEC8]">' },
      { type: 'add', text: '+   <div class="py-4 flex justify-between items-baseline">' },
      { type: 'add', text: '+     <span class="font-serif font-bold text-lg">Yirgacheffe Heirloom</span>' },
      { type: 'add', text: '+     <span class="font-mono text-sm text-[#8B5E3C]">€6.50</span>' },
      { type: 'add', text: '+   </div>' },
      { type: 'del', text: '-   <p class="text-gray-400">Menu coming soon...</p>' },
    ],
  },
  {
    version: 'v2',
    gitHash: '1a75fc',
    title: 'Design System Swapped to Warm Organic',
    timestamp: '32 mins ago',
    trigger: 'Prompt: "Use warm organic typography with Fraunces font and terracotta"',
    summary: 'Updated heading font imports, calibrated terracotta accent palette, and rounded card radii.',
    additions: 18,
    deletions: 16,
    diffLines: [
      { type: 'del', text: '- font-family: "Inter", sans-serif;' },
      { type: 'add', text: '+ font-family: "Fraunces", serif;' },
      { type: 'del', text: '- --accent-primary: #111111;' },
      { type: 'add', text: '+ --accent-primary: #8B5E3C; /* Warm Organic Terracotta */' },
      { type: 'del', text: '- border-radius: 4px;' },
      { type: 'add', text: '+ border-radius: 16px;' },
    ],
  },
  {
    version: 'v1',
    gitHash: '0c31e8',
    title: 'Initial Generation from Raw Prompt',
    timestamp: '45 mins ago',
    trigger: 'Initial Prompt: "Artisan cafe and roastery in Paris VII"',
    summary: 'Synthesized baseline layout structure, typography tokens, and header navigation.',
    additions: 84,
    deletions: 0,
    diffLines: [
      { type: 'add', text: '+ <!DOCTYPE html>' },
      { type: 'add', text: '+ <html lang="en">' },
      { type: 'add', text: '+ <head><meta charset="UTF-8"><title>Solstice Roasters</title></head>' },
      { type: 'add', text: '+ <body class="bg-[#FBF6EF] text-[#2B231D]">' },
      { type: 'add', text: '+   <header class="max-w-5xl mx-auto flex justify-between">...</header>' },
    ],
  },
]

export const VersionHistorySection: React.FC = () => {
  const [selectedVersion, setSelectedVersion] = useState<string>('v4')
  const [rollbackSuccess, setRollbackSuccess] = useState<string | null>(null)

  const activeSnapshot = SNAPSHOTS.find((s) => s.version === selectedVersion) || SNAPSHOTS[0]

  const handleRollback = (ver: string) => {
    setRollbackSuccess(ver)
    setTimeout(() => setRollbackSuccess(null), 3000)
  }

  return (
    <section
      id="version-history"
      aria-label="Chapter 06 — Immutable Version History"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--ink-950)] text-[var(--text-on-ink)] border-b border-[var(--ink-800)] grid-bg-ink overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--ink-900)] border border-[var(--ink-800)] text-mono-s text-[var(--wire-400)] mb-4">
            <GitCommitIcon className="size-3.5" />
            <span>06_TIMELINE // IMMUTABLE_DIFFS</span>
          </div>

          <h2 className="text-h2 font-display text-[var(--text-on-ink)] mb-4">
            Every prompt{' '}
            <SelectionWord tag="h2.git">creates a commit.</SelectionWord> Roll back anytime.
          </h2>

          <p className="text-body-m text-[var(--ink-400)] leading-relaxed">
            Never fear an experimental prompt. Buildo creates an immutable snapshot with every synthesis step. Inspect structural diffs in mint additions and coral deletions, or restore any historical point instantly.
          </p>
        </div>

        {/* 12-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Horizontal Scrubber / Version Rail (Cols 1–4) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-mono-s text-[var(--ink-400)] mb-1">
              SELECT_SNAPSHOT // IMMUTABLE_CHAIN
            </span>

            {SNAPSHOTS.map((snap) => {
              const isSelected = snap.version === selectedVersion
              return (
                <button
                  key={snap.version}
                  type="button"
                  onClick={() => setSelectedVersion(snap.version)}
                  className={`min-h-[52px] text-left p-4 rounded-xl border transition-all flex flex-col gap-2 ${
                    isSelected
                      ? 'bg-[var(--ink-900)] border-[var(--wire-400)] ring-1 ring-[var(--wire-400)]/40 shadow-lg'
                      : 'bg-[var(--ink-900)]/50 border-[var(--ink-800)] hover:border-[var(--ink-600)] text-[var(--ink-400)] hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-mono-s">
                    <span className={`font-bold ${isSelected ? 'text-[var(--wire-400)]' : 'text-gray-300'}`}>
                      {snap.version} // {snap.gitHash}
                    </span>
                    <span className="flex items-center gap-1 text-gray-500 text-[11px]">
                      <ClockIcon className="size-3" />
                      {snap.timestamp}
                    </span>
                  </div>

                  <span className="font-semibold text-sm text-[var(--text-on-ink)] line-clamp-1">
                    {snap.title}
                  </span>

                  <div className="flex items-center gap-3 text-[11px] font-mono-tech">
                    <span className="text-[var(--signal-mint)]">+{snap.additions} lines</span>
                    <span className="text-[var(--signal-coral)]">-{snap.deletions} lines</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Diff Viewer & Rollback Stage (Cols 5–12) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="rounded-2xl border border-[var(--ink-800)] bg-[var(--ink-900)] overflow-hidden shadow-2xl">
              {/* Diff Header */}
              <div className="p-4 sm:p-6 border-b border-[var(--ink-800)] bg-[#121419] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--ink-800)] flex items-center justify-center text-[var(--wire-400)]">
                    <FileCode2Icon className="size-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">{activeSnapshot.title}</span>
                      <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-[var(--ink-800)] text-[var(--wire-400)]">
                        {activeSnapshot.version}
                      </span>
                    </div>
                    <span className="text-xs font-mono-tech text-gray-400 mt-0.5 block truncate max-w-md">
                      {activeSnapshot.trigger}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRollback(activeSnapshot.version)}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[var(--ink-800)] hover:bg-[var(--ink-600)] border border-[var(--ink-600)] text-white text-xs font-mono-tech flex items-center gap-2 transition-all active:scale-95 shadow-sm"
                >
                  <RotateCcwIcon className="size-3.5 text-[var(--volt-400)]" />
                  <span>Restore {activeSnapshot.version}</span>
                </button>
              </div>

              {/* Rollback Success Toast Notification inside card */}
              {rollbackSuccess && (
                <div className="bg-[var(--signal-mint)]/15 border-b border-[var(--signal-mint)]/30 px-6 py-2.5 flex items-center gap-2 text-xs font-mono-tech text-[var(--signal-mint)]">
                  <CheckCircle2Icon className="size-4" />
                  <span>
                    SNAPSHOT {rollbackSuccess} RESTORED SUCCESSFULLY: Working copy updated to commit state.
                  </span>
                </div>
              )}

              {/* Code Diff Display */}
              <div className="p-4 sm:p-6 font-mono-tech text-xs overflow-x-auto leading-relaxed bg-[#0B0C0E]">
                <div className="flex flex-col gap-1">
                  {activeSnapshot.diffLines.map((line, idx) => (
                    <div
                      key={idx}
                      className={`px-3 py-1 rounded flex items-start gap-3 ${
                        line.type === 'add'
                          ? 'bg-[var(--signal-mint)]/10 text-[var(--signal-mint)] border-l-2 border-[var(--signal-mint)]'
                          : line.type === 'del'
                          ? 'bg-[var(--signal-coral)]/10 text-[var(--signal-coral)] border-l-2 border-[var(--signal-coral)] line-through opacity-80'
                          : 'text-gray-400'
                      }`}
                    >
                      <span className="select-none text-gray-600 w-4 shrink-0">
                        {line.type === 'add' ? '+' : line.type === 'del' ? '-' : ' '}
                      </span>
                      <pre className="whitespace-pre-wrap font-inherit flex-1">{line.text}</pre>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diff Footer Status */}
              <div className="p-4 bg-[#121419] border-t border-[var(--ink-800)] flex items-center justify-between text-xs font-mono-tech text-gray-400">
                <span>COMMITTED TO IMMUTABLE LOCAL STORE</span>
                <span className="text-[var(--signal-mint)]">CLEAN AST TREE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
