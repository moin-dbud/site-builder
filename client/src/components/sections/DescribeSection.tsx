import React, { useState, useEffect } from 'react'
import { SelectionWord } from './SelectionWord'

export interface DescribeSample {
  id: string
  label: string
  prompt: string
  intent: {
    type: string
    tone: string
    pages: string
    sections: string[]
    designSystemId: string
  }
}

export const DESCRIBE_SAMPLES: DescribeSample[] = [
  {
    id: 'roastery',
    label: 'Specialty Coffee Roaster',
    prompt:
      'Create a warm, welcoming website for an artisan cafe and roastery with daily brew menu, store hours, location details, and a table reservation CTA.',
    intent: {
      type: 'Local Commerce & Hospitality',
      tone: 'Warm, artisanal, grounded',
      pages: 'Single-page landing (monolithic HTML)',
      sections: ['Header Navigation', 'Hero Tasting Specimen', 'Daily Brew Ledger', 'Hours & Map Coordinates'],
      designSystemId: 'warm-organic',
    },
  },
  {
    id: 'architecture',
    label: 'Architectural Studio',
    prompt:
      'Create a sleek architectural studio portfolio featuring selected works grid, design philosophy statement, founder profile, and direct inquiry link.',
    intent: {
      type: 'Design Portfolio & Monograph',
      tone: 'Calm, monolithic, high-contrast',
      pages: 'Single-page portfolio archive',
      sections: ['Wordmark Masthead', 'Oversized Hero Statement', 'Selected Works Grid', 'Direct Inquiry Panel'],
      designSystemId: 'bold-editorial',
    },
  },
  {
    id: 'developer',
    label: 'Developer Platform',
    prompt:
      'Create a high-contrast developer tools or digital services website with interactive feature breakdown, client proof points, and instant signup CTA.',
    intent: {
      type: 'Developer Tooling & SaaS',
      tone: 'Precise, telemetry-driven, dark',
      pages: 'Single-page SaaS marketing',
      sections: ['Terminal Header', 'Live Telemetry Hero', 'API Feature Matrix', 'Sandbox Token CTA'],
      designSystemId: 'dark-tech',
    },
  },
]

interface DescribeSectionProps {
  activeSampleId: string
  onSelectSample: (sample: DescribeSample) => void
}

export const DescribeSection: React.FC<DescribeSectionProps> = ({
  activeSampleId,
  onSelectSample,
}) => {
  const current = DESCRIBE_SAMPLES.find((s) => s.id === activeSampleId) || DESCRIBE_SAMPLES[0]
  const [typedPrompt, setTypedPrompt] = useState(current.prompt)
  const isReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (isReduced) {
      setTypedPrompt(current.prompt)
      return
    }

    let i = 0
    setTypedPrompt('')
    const interval = setInterval(() => {
      i++
      setTypedPrompt(current.prompt.slice(0, i))
      if (i >= current.prompt.length) clearInterval(interval)
    }, 18)

    return () => clearInterval(interval)
  }, [current.id, isReduced])

  return (
    <section
      id="describe"
      aria-label="Chapter 01 — Describe Intent"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--ink-950)] text-[var(--text-on-ink)] border-b border-[var(--ink-800)] grid-bg-ink overflow-hidden"
    >
      <div className="max-w-[1080px] mx-auto flex flex-col items-center text-center">
        {/* Chapter Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--ink-900)] border border-[var(--ink-800)] text-mono-s text-[var(--wire-400)] mb-6">
          <span>01_DESCRIBE // INTENT_EXPANSION</span>
        </div>

        {/* Section Headline */}
        <h2 className="text-h2 font-display text-[var(--text-on-ink)] max-w-2xl mb-4">
          Say what you need in plain words.{' '}
          <SelectionWord tag="h2.parsed">Buildo</SelectionWord> expands the intent.
        </h2>

        <p className="text-body-m text-[var(--ink-400)] max-w-xl mb-10">
          No blank templates or rigid wireframe blocks. Buildo parses vocabulary, sector needs, and layout hierarchy before generating a single line of code.
        </p>

        {/* Interactive Sample Chips */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center mb-8">
          <span className="text-mono-s text-[var(--ink-400)] mr-1">CHOOSE SAMPLE INTENT:</span>
          {DESCRIBE_SAMPLES.map((sample) => {
            const isSelected = sample.id === current.id
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => onSelectSample(sample)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-mono-tech border transition-all ${
                  isSelected
                    ? 'bg-[var(--wire-400)] text-[var(--ink-950)] border-[var(--wire-400)] font-bold shadow-md'
                    : 'bg-[var(--ink-900)] text-[var(--ink-400)] border-[var(--ink-800)] hover:text-[var(--text-on-ink)] hover:border-[var(--ink-600)]'
                }`}
                aria-pressed={isSelected}
              >
                {sample.label}
              </button>
            )
          })}
        </div>

        {/* The Wide Prompt Bar (max 880px) */}
        <div className="w-full max-w-[880px] rounded-[10px] border border-[var(--ink-800)] bg-[var(--ink-900)] p-6 sm:p-8 text-left mb-8 relative shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ink-800)] text-mono-s text-[var(--ink-400)]">
            <span className="text-[var(--wire-400)]">&gt; ACTIVE_INPUT_PROMPT</span>
            <span className="px-2 py-0.5 rounded bg-[var(--ink-950)] text-[10px] text-[var(--ink-400)] border border-[var(--ink-800)]">
              SAMPLE RUN · PRE-GENERATED
            </span>
          </div>

          <p className="font-mono-tech text-sm sm:text-base text-[var(--text-on-ink)] leading-relaxed min-h-[56px]">
            {typedPrompt}
            <span className="inline-block w-2 h-4 bg-[var(--wire-400)] ml-1 animate-pulse" />
          </p>
        </div>

        {/* Deconstructed Intent Readout Row */}
        <div className="w-full max-w-[880px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
          <div className="p-3.5 rounded-[8px] bg-[var(--ink-900)] border border-[var(--ink-800)]">
            <span className="text-[10px] font-mono-tech uppercase text-[var(--wire-400)] block mb-1">
              #01 CATEGORY & TYPE
            </span>
            <span className="font-body text-xs text-[var(--text-on-ink)] font-medium">
              {current.intent.type}
            </span>
          </div>

          <div className="p-3.5 rounded-[8px] bg-[var(--ink-900)] border border-[var(--ink-800)]">
            <span className="text-[10px] font-mono-tech uppercase text-[var(--wire-400)] block mb-1">
              #02 TONE & AESTHETIC
            </span>
            <span className="font-body text-xs text-[var(--text-on-ink)] font-medium">
              {current.intent.tone}
            </span>
          </div>

          <div className="p-3.5 rounded-[8px] bg-[var(--ink-900)] border border-[var(--ink-800)]">
            <span className="text-[10px] font-mono-tech uppercase text-[var(--wire-400)] block mb-1">
              #03 OUTPUT ARCHITECTURE
            </span>
            <span className="font-body text-xs text-[var(--text-on-ink)] font-medium">
              {current.intent.pages}
            </span>
          </div>

          <div className="p-3.5 rounded-[8px] bg-[var(--ink-900)] border border-[var(--ink-800)]">
            <span className="text-[10px] font-mono-tech uppercase text-[var(--wire-400)] block mb-1">
              #04 DETECTED SECTIONS
            </span>
            <span className="font-body text-xs text-[var(--text-on-ink)] font-medium truncate block">
              {current.intent.sections.length} core zones identified
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
