import React, { useState } from 'react'
import { ArrowRightIcon, TerminalIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { authClient } from '@/lib/auth-client'
import { SelectionWord } from './SelectionWord'

export const CTASection: React.FC = () => {
  const { data: session } = authClient.useSession()
  const navigate = useNavigate()
  const [closingInput, setClosingInput] = useState('')
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null)

  const handleLaunch = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    const heroInput = document.getElementById('hero-input') as HTMLTextAreaElement | null
    if (heroInput) {
      if (closingInput.trim()) {
        heroInput.value = closingInput
        heroInput.dispatchEvent(new Event('input', { bubbles: true }))
      }
      heroInput.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setTimeout(() => heroInput.focus(), 400)
    } else if (session?.user) {
      navigate('/projects')
    } else {
      navigate('/auth/signin')
    }
  }

  const letters = ['B', 'u', 'i', 'l', 'd', 'o']

  return (
    <section
      id="closing-portal"
      aria-label="Chapter 08 — Conversion Portal & Buildo Wordmark"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--ink-950)] text-[var(--text-on-ink)] border-b border-[var(--ink-800)] grid-bg-ink overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto flex flex-col items-center text-center">
        {/* Section Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--ink-900)] border border-[var(--ink-800)] text-mono-s text-[var(--wire-400)] mb-6">
          <TerminalIcon className="size-3.5" />
          <span>08_INIT // LAUNCH_STUDIO</span>
        </div>

        {/* Headline */}
        <h2 className="text-display-l font-display text-[var(--text-on-ink)] max-w-4xl mb-6">
          Write intent. Inspect source.{' '}
          <SelectionWord tag="h2.launch">Ship surface.</SelectionWord>
        </h2>

        <p className="text-body-l text-[var(--ink-400)] max-w-2xl mb-12">
          Experience AI generation grounded in real craftsmanship. No locked-in canvases, no hallucinated code, and no opaque regeneration loops.
        </p>

        {/* Interactive Prompt Command Atelier */}
        <form
          onSubmit={handleLaunch}
          className="w-full max-w-2xl bg-[var(--ink-900)] p-2 sm:p-3 rounded-2xl border border-[var(--ink-800)] ring-1 ring-white/5 shadow-2xl flex flex-col sm:flex-row items-center gap-3 mb-16"
        >
          <div className="flex-1 w-full flex items-center gap-3 px-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--volt-400)] animate-pulse shrink-0" />
            <input
              type="text"
              value={closingInput}
              onChange={(e) => setClosingInput(e.target.value)}
              placeholder="e.g. Minimalist architecture studio portfolio with selected monographs..."
              className="w-full bg-transparent text-sm sm:text-base text-[var(--text-on-ink)] placeholder-[var(--ink-400)] focus:outline-none font-mono-tech"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--volt-400)] text-[var(--ink-950)] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#bceb3f] transition-all active:scale-95 shadow-md shrink-0 cursor-pointer"
          >
            <span>Synthesize Website</span>
            <ArrowRightIcon className="size-4" />
          </button>
        </form>

        {/* Giant Interactive "Buildo" Wordmark */}
        <div className="w-full py-8 sm:py-16 border-t border-[var(--ink-800)] flex justify-center items-center overflow-hidden">
          <div className="flex items-center gap-2 sm:gap-4 select-none">
            {letters.map((char, index) => {
              const isHovered = hoveredLetter === index
              return (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredLetter(index)}
                  onMouseLeave={() => setHoveredLetter(null)}
                  className={`relative font-display font-black text-6xl sm:text-8xl md:text-9xl lg:text-[14rem] leading-none transition-all duration-200 cursor-pointer ${
                    isHovered
                      ? 'text-[var(--volt-400)] scale-105'
                      : 'text-[var(--ink-800)] hover:text-white'
                  }`}
                >
                  {/* Selection Box on Hover */}
                  {isHovered && (
                    <div
                      aria-hidden="true"
                      className="absolute -inset-2 border border-[var(--wire-400)] pointer-events-none rounded"
                    >
                      <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-[var(--wire-400)]" />
                      <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-[var(--wire-400)]" />
                      <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-[var(--wire-400)]" />
                      <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-[var(--wire-400)]" />
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[var(--ink-950)] border border-[var(--wire-400)] text-[var(--wire-400)] text-[9px] font-mono-tech px-1 rounded">
                        char[{index}]
                      </span>
                    </div>
                  )}
                  {char}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
