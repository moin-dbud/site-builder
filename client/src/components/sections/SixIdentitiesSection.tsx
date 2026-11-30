import React, { useState } from 'react'
import { CheckIcon, SparklesIcon, SwatchBookIcon } from 'lucide-react'
import { SelectionWord } from './SelectionWord'

export interface DesignSystemSpec {
  id: string
  name: string
  badge: string
  headingFont: string
  bodyFont: string
  primaryColor: string
  secondaryColor: string
  backgroundColor: string
  cardBgColor: string
  textColor: string
  subtextColor: string
  borderColor: string
  borderRadius: string
  description: string
}

export const SIX_DESIGN_SYSTEMS: DesignSystemSpec[] = [
  {
    id: 'warm-organic',
    name: 'Warm Organic',
    badge: 'Fraunces + Nunito Sans',
    headingFont: 'Fraunces, serif',
    bodyFont: 'Nunito Sans, sans-serif',
    primaryColor: '#8B5E3C',
    secondaryColor: '#C97B4A',
    backgroundColor: '#FBF6EF',
    cardBgColor: '#FFFFFF',
    textColor: '#3A2E24',
    subtextColor: '#7C6E61',
    borderColor: '#E8DEC8',
    borderRadius: '16px',
    description: 'Earthy, humanistic, and textural. Ideal for hospitality, artisan studios, culinary goods, and sustainable crafts.',
  },
  {
    id: 'bold-editorial',
    name: 'Bold Editorial',
    badge: 'Playfair Display + Inter',
    headingFont: 'Playfair Display, serif',
    bodyFont: 'Inter, sans-serif',
    primaryColor: '#000000',
    secondaryColor: '#E8402C',
    backgroundColor: '#F2F1EC',
    cardBgColor: '#FFFFFF',
    textColor: '#0B0C0E',
    subtextColor: '#5A5E66',
    borderColor: '#D4D2CA',
    borderRadius: '4px',
    description: 'High-contrast publication layout. Heavy ink typography with stark scarlet accents and rigorous hairline rules.',
  },
  {
    id: 'dark-tech',
    name: 'Dark Tech',
    badge: 'Inter + JetBrains Mono',
    headingFont: 'Inter, sans-serif',
    bodyFont: 'JetBrains Mono, monospace',
    primaryColor: '#7F77DD',
    secondaryColor: '#2DD4BF',
    backgroundColor: '#0A0A0A',
    cardBgColor: '#141416',
    textColor: '#F3F4F6',
    subtextColor: '#8E95A5',
    borderColor: '#26282E',
    borderRadius: '8px',
    description: 'Deep obsidian canvas with cyan and violet telemetry. Engineered for developer infrastructure, AI agents, and developer tooling.',
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    badge: 'Inter + Inter SemiBold',
    headingFont: 'Inter, sans-serif',
    bodyFont: 'Inter, sans-serif',
    primaryColor: '#111111',
    secondaryColor: '#555555',
    backgroundColor: '#F7F7F5',
    cardBgColor: '#FFFFFF',
    textColor: '#111111',
    subtextColor: '#666666',
    borderColor: '#E5E5E0',
    borderRadius: '8px',
    description: 'Restrained Swiss-grid precision. Neutral monochromes, pure whitespace, and micro-refined proportions for modern SaaS.',
  },
  {
    id: 'luxury-elegant',
    name: 'Luxury Elegant',
    badge: 'Cormorant Garamond + Jost',
    headingFont: 'Cormorant Garamond, serif',
    bodyFont: 'Jost, sans-serif',
    primaryColor: '#C6A15B',
    secondaryColor: '#A88438',
    backgroundColor: '#0F0F0F',
    cardBgColor: '#1A1A1A',
    textColor: '#F5F5F0',
    subtextColor: '#A0A09A',
    borderColor: '#2E2B25',
    borderRadius: '2px',
    description: 'Rich dark obsidian with soft gold accents, expansive tracking, and aristocratic serif proportions.',
  },
  {
    id: 'playful-vibrant',
    name: 'Playful Vibrant',
    badge: 'Baloo 2 + Nunito',
    headingFont: 'Baloo 2, cursive',
    bodyFont: 'Nunito, sans-serif',
    primaryColor: '#FF5A5F',
    secondaryColor: '#FFC64B',
    backgroundColor: '#FFF6E9',
    cardBgColor: '#FFFFFF',
    textColor: '#2E2929',
    subtextColor: '#6E6666',
    borderColor: '#F0D8C0',
    borderRadius: '24px',
    description: 'Joyful, expressive and rounded. High-energy coral and yellow tones for consumer apps, education, and creative communities.',
  },
]

export const SixIdentitiesSection: React.FC = () => {
  const [activeSystemId, setActiveSystemId] = useState<string>('warm-organic')
  const current = SIX_DESIGN_SYSTEMS.find((s) => s.id === activeSystemId) || SIX_DESIGN_SYSTEMS[0]

  return (
    <section
      id="identities"
      aria-label="Chapter 04 — Six Authentic Design Systems"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--paper-50)] text-[var(--text-on-paper)] border-b border-[var(--paper-200)] grid-bg-paper overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--paper-0)] border border-[var(--paper-200)] text-mono-s text-[var(--wire-600)] mb-4 shadow-xs">
            <SwatchBookIcon className="size-3.5" />
            <span>04_SYSTEMS // TOKEN_SWAPPER</span>
          </div>

          <h2 className="text-h2 font-display text-[var(--text-on-paper)] mb-4">
            Six authentic design systems.{' '}
            <SelectionWord tag="h2.identity" ground="paper">
              Never a generic template.
            </SelectionWord>
          </h2>

          <p className="text-body-m text-[var(--paper-500)] leading-relaxed">
            AI builders often suffer from stylistic monotony. Buildo enforces six authentic typographic identities calibrated with precise color harmony, font pairing, and border radii.
          </p>
        </div>

        {/* 12-Column Layout: Cols 1–8 Interactive Live Preview, Cols 9–12 Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Preview Specimen (Cols 1–8) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div
              className="p-6 sm:p-10 rounded-2xl border transition-all duration-300 shadow-xl relative min-h-[580px] flex flex-col justify-between"
              style={{
                backgroundColor: current.backgroundColor,
                color: current.textColor,
                borderColor: current.borderColor,
                fontFamily: current.bodyFont,
                borderRadius: current.borderRadius,
              }}
            >
              {/* Top System Spec Header Badge */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b" style={{ borderColor: current.borderColor }}>
                <div className="flex items-center gap-3">
                  <span
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: current.primaryColor }}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-xs uppercase tracking-wider font-mono-tech block opacity-75">
                      ACTIVE TOKEN SYSTEM
                    </span>
                    <span className="font-bold text-lg" style={{ fontFamily: current.headingFont }}>
                      {current.name}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono-tech px-3 py-1.5 rounded-full border" style={{ borderColor: current.borderColor, backgroundColor: current.cardBgColor }}>
                  <SparklesIcon className="size-3.5" style={{ color: current.primaryColor }} />
                  <span>{current.badge}</span>
                </div>
              </div>

              {/* Center Layout Showcase */}
              <div className="py-8 my-auto flex flex-col gap-6 max-w-xl">
                <span
                  className="text-xs font-mono-tech uppercase tracking-widest px-3 py-1 rounded-full self-start"
                  style={{
                    backgroundColor: `${current.primaryColor}18`,
                    color: current.primaryColor,
                    borderColor: current.primaryColor,
                  }}
                >
                  SYSTEM_SPECIMEN // {current.id.toUpperCase()}
                </span>

                <h3
                  className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]"
                  style={{ fontFamily: current.headingFont }}
                >
                  Form follows intention.
                </h3>

                <p className="text-base sm:text-lg leading-relaxed" style={{ color: current.subtextColor }}>
                  {current.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    className="px-6 py-3 font-semibold text-sm transition-transform active:scale-95 shadow-sm"
                    style={{
                      backgroundColor: current.primaryColor,
                      color: current.id === 'dark-tech' || current.id === 'bold-editorial' || current.id === 'luxury-elegant' ? '#FFFFFF' : '#FFFFFF',
                      borderRadius: current.borderRadius,
                    }}
                  >
                    Explore Collection
                  </button>
                  <button
                    type="button"
                    className="px-6 py-3 font-semibold text-sm border transition-colors"
                    style={{
                      borderColor: current.borderColor,
                      color: current.textColor,
                      backgroundColor: current.cardBgColor,
                      borderRadius: current.borderRadius,
                    }}
                  >
                    View Typography
                  </button>
                </div>
              </div>

              {/* Bottom Token Swatch Ledger */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t" style={{ borderColor: current.borderColor }}>
                <div className="p-3 rounded-lg border text-xs" style={{ backgroundColor: current.cardBgColor, borderColor: current.borderColor }}>
                  <span className="text-[10px] font-mono-tech block opacity-60">PRIMARY ACCENT</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: current.primaryColor }} />
                    <span className="font-mono-tech font-bold">{current.primaryColor}</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg border text-xs" style={{ backgroundColor: current.cardBgColor, borderColor: current.borderColor }}>
                  <span className="text-[10px] font-mono-tech block opacity-60">SECONDARY</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: current.secondaryColor }} />
                    <span className="font-mono-tech font-bold">{current.secondaryColor}</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg border text-xs" style={{ backgroundColor: current.cardBgColor, borderColor: current.borderColor }}>
                  <span className="text-[10px] font-mono-tech block opacity-60">HEADING FONT</span>
                  <span className="font-bold truncate mt-1 block" style={{ fontFamily: current.headingFont }}>
                    {current.headingFont.split(',')[0]}
                  </span>
                </div>

                <div className="p-3 rounded-lg border text-xs" style={{ backgroundColor: current.cardBgColor, borderColor: current.borderColor }}>
                  <span className="text-[10px] font-mono-tech block opacity-60">CORNER RADIUS</span>
                  <span className="font-mono-tech font-bold mt-1 block">{current.borderRadius}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Selector Rail (Cols 9–12) */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <span className="text-mono-s text-[var(--paper-500)] mb-1">
              SELECT_PRESET (6 IN CODEBASE)
            </span>

            {SIX_DESIGN_SYSTEMS.map((sys) => {
              const isSelected = sys.id === activeSystemId
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setActiveSystemId(sys.id)}
                  className={`min-h-[52px] text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[var(--paper-0)] border-[var(--wire-600)] ring-2 ring-[var(--wire-600)]/20 shadow-md'
                      : 'bg-[var(--paper-0)]/60 border-[var(--paper-200)] hover:bg-[var(--paper-0)] hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border shadow-xs"
                      style={{ backgroundColor: sys.backgroundColor, borderColor: sys.borderColor }}
                    >
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: sys.primaryColor }} />
                    </div>

                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-sm text-[var(--text-on-paper)] truncate">
                        {sys.name}
                      </span>
                      <span className="text-[11px] font-mono-tech text-[var(--paper-500)] truncate">
                        {sys.badge}
                      </span>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-[var(--wire-600)] text-white flex items-center justify-center shrink-0">
                      <CheckIcon className="size-3 stroke-[3]" />
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
