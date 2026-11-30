import React, { useState, useRef, useCallback } from 'react'
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  ChevronsLeftRightIcon,
  XCircleIcon,
  Code2Icon,
} from 'lucide-react'
import { SelectionWord } from './SelectionWord'

export const InspectEditSection: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(50) // 0 to 100 percentage
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handlePointerMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = clientX - rect.left
      const percent = Math.min(Math.max((x / rect.width) * 100, 10), 90)
      setSliderPos(percent)
    },
    []
  )

  const handleMouseDown = () => {
    setIsDragging(true)
    const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX)
    const onMouseUp = () => {
      setIsDragging(false)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
  }

  const handleTouchStart = () => {
    setIsDragging(true)
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) handlePointerMove(e.touches[0].clientX)
    }
    const onTouchEnd = () => {
      setIsDragging(false)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
    }
    window.addEventListener('touchmove', onTouchMove)
    window.addEventListener('touchend', onTouchEnd)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPos((p) => Math.max(p - 5, 10))
    } else if (e.key === 'ArrowRight') {
      setSliderPos((p) => Math.min(p + 5, 90))
    }
  }

  return (
    <section
      id="inspect-edit"
      aria-label="Chapter 05 — Inspect & Edit Mechanical Contrast"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--ink-950)] text-[var(--text-on-ink)] border-b border-[var(--ink-800)] grid-bg-ink overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--ink-900)] border border-[var(--ink-800)] text-mono-s text-[var(--wire-400)] mb-4">
            <span>05_CONTROL // ATOM_INSPECTOR</span>
          </div>

          <h2 className="text-h2 font-display text-[var(--text-on-ink)] mb-4">
            <SelectionWord tag="h2.control">Direct DOM control</SelectionWord> vs black-box regeneration.
          </h2>

          <p className="text-body-m text-[var(--ink-400)] leading-relaxed">
            Standard AI builders force you into an opaque loop: prompt, wait 20 seconds, hope the AI doesn't break surrounding layout. Buildo gives you a live semantic inspector with inline point-and-click editing.
          </p>
        </div>

        {/* Diagnostic Split Comparison Slider */}
        <div
          ref={containerRef}
          className="relative w-full h-[540px] sm:h-[580px] rounded-2xl border border-[var(--ink-800)] overflow-hidden select-none shadow-2xl bg-[var(--ink-900)]"
          role="slider"
          aria-label="Interactive Comparison Slider: Typical AI Builder versus Buildo Studio"
          aria-valuemin={10}
          aria-valuemax={90}
          aria-valuenow={Math.round(sliderPos)}
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          {/* RIGHT SIDE LAYER (Buildo Living Studio - Underneath) */}
          <div className="absolute inset-0 bg-[#0E1015] p-6 sm:p-12 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--ink-800)]">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--signal-mint)]">
                <CheckCircle2Icon className="size-4" />
                <span className="font-bold uppercase tracking-wider">BUILDO LIVING STUDIO</span>
              </div>
              <span className="text-[11px] font-mono-tech px-2.5 py-1 rounded bg-[var(--signal-mint)]/10 text-[var(--signal-mint)] border border-[var(--signal-mint)]/20">
                0ms FEEDBACK // INLINE DOM
              </span>
            </div>

            <div className="max-w-md my-auto flex flex-col gap-5 pl-2 sm:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--wire-400)]/15 border border-[var(--wire-400)]/40 text-[var(--wire-400)] text-xs font-mono-tech self-start">
                <Code2Icon className="size-3.5" />
                <span>INSPECTED: &lt;h1.font-serif.text-4xl&gt;</span>
              </div>

              <div className="p-4 rounded-xl bg-[var(--ink-800)]/80 border border-[var(--wire-400)] relative">
                <span className="text-[10px] font-mono-tech text-[var(--wire-400)] uppercase block mb-1">
                  CLICK-TO-EDIT ACTIVE
                </span>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  "Honest seasonal craft, unhurried tables."
                </p>
                <div className="mt-2 flex items-center gap-2 text-[11px] font-mono-tech text-gray-400">
                  <span className="px-1.5 py-0.5 rounded bg-black/40 text-[var(--signal-mint)]">font-serif</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40 text-[var(--signal-mint)]">text-4xl</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40 text-[var(--signal-mint)]">leading-tight</span>
                </div>
              </div>

              <ul className="flex flex-col gap-2.5 text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-3.5 text-[var(--signal-mint)] shrink-0" />
                  <span>Instant inline text editing without model roundtrip</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-3.5 text-[var(--signal-mint)] shrink-0" />
                  <span>Granular Tailwind CSS class inspection and live refinement</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-3.5 text-[var(--signal-mint)] shrink-0" />
                  <span>Clean single-page HTML export with zero runtime dependency</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[var(--ink-800)] flex items-center justify-between text-xs font-mono-tech text-gray-400">
              <span>LATENCY: 0MS LOCAL MUTATION</span>
              <span className="text-[var(--volt-400)]">PRESERVES SURROUNDING ARCHITECTURE</span>
            </div>
          </div>

          {/* LEFT SIDE LAYER (Typical AI Builder - Clipped to sliderPos) */}
          <div
            className="absolute inset-y-0 left-0 bg-[#1A1315] p-6 sm:p-12 flex flex-col justify-between overflow-hidden border-r border-rose-500/40"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="flex items-center justify-between pb-4 border-b border-rose-900/40 min-w-[320px]">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-rose-400">
                <XCircleIcon className="size-4" />
                <span className="font-bold uppercase tracking-wider">TYPICAL AI BUILDER</span>
              </div>
              <span className="text-[11px] font-mono-tech px-2.5 py-1 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                OPAQUE BLACK-BOX
              </span>
            </div>

            <div className="max-w-md my-auto flex flex-col gap-5 min-w-[300px]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono-tech self-start">
                <AlertTriangleIcon className="size-3.5" />
                <span>BLIND RE-GENERATION TRAP</span>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-rose-900/50 relative opacity-85">
                <span className="text-[10px] font-mono-tech text-rose-400 uppercase block mb-1">
                  NON-EDITABLE CANVAS / SCREENSHOT
                </span>
                <p className="font-sans text-xl sm:text-2xl font-semibold text-rose-100/70 blur-[0.4px]">
                  "Crafting coffee with passion and beans."
                </p>
                <div className="mt-3 flex items-center gap-2 text-[11px] font-mono-tech text-rose-400">
                  <span className="animate-spin text-rose-400">⟳</span>
                  <span>Requires full prompt rewrite: 18.4s wait</span>
                </div>
              </div>

              <ul className="flex flex-col gap-2.5 text-xs text-rose-200/70">
                <li className="flex items-center gap-2">
                  <XCircleIcon className="size-3.5 text-rose-500 shrink-0" />
                  <span>Cannot edit a single word without re-prompting whole model</span>
                </li>
                <li className="flex items-center gap-2">
                  <XCircleIcon className="size-3.5 text-rose-500 shrink-0" />
                  <span>Re-generation causes unintended layout drift and lost styles</span>
                </li>
                <li className="flex items-center gap-2">
                  <XCircleIcon className="size-3.5 text-rose-500 shrink-0" />
                  <span>Proprietary canvas lock-in with unreadable div soup</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-rose-900/40 flex items-center justify-between text-xs font-mono-tech text-rose-400/80 min-w-[300px]">
              <span>LATENCY: 18,400MS PER RE-PROMPT</span>
              <span className="text-rose-400">HIGH REGRESSION RISK</span>
            </div>
          </div>

          {/* SLIDER DIVIDER LINE & GRIP HANDLE */}
          <div
            className="absolute inset-y-0 z-20 flex flex-col items-center pointer-events-none"
            style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
          >
            {/* Hairline Line */}
            <div className="w-[2px] h-full bg-[var(--volt-400)] shadow-[0_0_12px_rgba(207,255,74,0.5)]" />

            {/* Draggable Circle Button */}
            <button
              type="button"
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
              className={`absolute top-1/2 -translate-y-1/2 pointer-events-auto w-12 h-12 rounded-full bg-[var(--volt-400)] text-[var(--ink-950)] border-2 border-[var(--ink-950)] flex items-center justify-center shadow-2xl transition-transform cursor-ew-resize active:scale-95 ${
                isDragging ? 'scale-110 ring-4 ring-[var(--volt-400)]/40' : 'hover:scale-105'
              }`}
              title="Drag comparison slider (or use Left/Right arrow keys)"
            >
              <ChevronsLeftRightIcon className="size-5 stroke-[2.5]" />
            </button>

            {/* Readout Pill */}
            <div className="absolute bottom-4 pointer-events-none bg-[var(--ink-950)] border border-[var(--ink-800)] px-2.5 py-1 rounded text-[10px] font-mono-tech text-gray-300 shadow-md">
              SPLIT: {Math.round(sliderPos)}%
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
