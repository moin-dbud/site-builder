import React, { useState } from 'react'
import { CheckCircle2Icon } from 'lucide-react'
import { SelectionWord } from './SelectionWord'
import { type DescribeSample } from './DescribeSection'

interface SynthesizeSectionProps {
  activeSample: DescribeSample
}

export const SynthesizeSection: React.FC<SynthesizeSectionProps> = ({ activeSample }) => {
  const [activePhase, setActivePhase] = useState<0 | 1 | 2>(1)

  return (
    <section
      id="synthesize"
      aria-label="Chapter 02 — Synthesize Architecture"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--ink-950)] text-[var(--text-on-ink)] border-b border-[var(--ink-800)] grid-bg-ink overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--ink-900)] border border-[var(--ink-800)] text-mono-s text-[var(--wire-400)] mb-4">
            <span>02_SYNTHESIZE // COMPILER_PIPELINE</span>
          </div>

          <h2 className="text-h2 font-display text-[var(--text-on-ink)] mb-4">
            From intent to source to surface:{' '}
            <SelectionWord tag="h2.compile">the three-phase</SelectionWord> compiler.
          </h2>

          <p className="text-body-m text-[var(--ink-400)] leading-relaxed">
            Every request executes through three deterministic phases. Watch the structure assemble, the curated design system link, and the semantic HTML render.
          </p>
        </div>

        {/* 12-Column Synthesize Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail (Cols 1–3): Phase Navigation Stepper */}
          <div className="lg:col-span-4 flex flex-col gap-3 relative">
            {/* Phase 01 Button */}
            <button
              type="button"
              onClick={() => setActivePhase(0)}
              className={`min-h-[44px] text-left p-4 sm:p-5 rounded-[10px] border transition-all flex flex-col gap-1.5 ${
                activePhase === 0
                  ? 'border-[var(--wire-400)] bg-[var(--ink-900)] ring-1 ring-[var(--wire-400)]/40 shadow-lg'
                  : 'border-[var(--ink-800)] bg-[var(--ink-900)]/40 text-[var(--ink-400)] hover:border-[var(--ink-600)] hover:text-[var(--text-on-ink)]'
              }`}
            >
              <div className="flex items-center justify-between text-mono-s">
                <span className="font-bold text-[var(--wire-400)]">PHASE_01</span>
                <span>0–33% PROGRESS</span>
              </div>
              <span className="text-base font-bold font-display text-[var(--text-on-ink)]">
                Intent Expansion
              </span>
              <p className="text-xs text-[var(--ink-400)] leading-relaxed">
                Decomposes natural language into wireframe section sitemaps and responsive layout slots.
              </p>
            </button>

            {/* Phase 02 Button */}
            <button
              type="button"
              onClick={() => setActivePhase(1)}
              className={`min-h-[44px] text-left p-4 sm:p-5 rounded-[10px] border transition-all flex flex-col gap-1.5 ${
                activePhase === 1
                  ? 'border-[var(--wire-400)] bg-[var(--ink-900)] ring-1 ring-[var(--wire-400)]/40 shadow-lg'
                  : 'border-[var(--ink-800)] bg-[var(--ink-900)]/40 text-[var(--ink-400)] hover:border-[var(--ink-600)] hover:text-[var(--text-on-ink)]'
              }`}
            >
              <div className="flex items-center justify-between text-mono-s">
                <span className="font-bold text-[var(--wire-400)]">PHASE_02</span>
                <span>33–66% PROGRESS</span>
              </div>
              <span className="text-base font-bold font-display text-[var(--text-on-ink)]">
                Curated Pairing
              </span>
              <p className="text-xs text-[var(--ink-400)] leading-relaxed">
                Pairs the project with one of 6 battle-tested design systems: typography, tokens, and spacing scale.
              </p>
            </button>

            {/* Phase 03 Button */}
            <button
              type="button"
              onClick={() => setActivePhase(2)}
              className={`min-h-[44px] text-left p-4 sm:p-5 rounded-[10px] border transition-all flex flex-col gap-1.5 ${
                activePhase === 2
                  ? 'border-[var(--wire-400)] bg-[var(--ink-900)] ring-1 ring-[var(--wire-400)]/40 shadow-lg'
                  : 'border-[var(--ink-800)] bg-[var(--ink-900)]/40 text-[var(--ink-400)] hover:border-[var(--ink-600)] hover:text-[var(--text-on-ink)]'
              }`}
            >
              <div className="flex items-center justify-between text-mono-s">
                <span className="font-bold text-[var(--wire-400)]">PHASE_03</span>
                <span>66–100% PROGRESS</span>
              </div>
              <span className="text-base font-bold font-display text-[var(--text-on-ink)]">
                Tailwind HTML Build
              </span>
              <p className="text-xs text-[var(--ink-400)] leading-relaxed">
                Asynchronously writes unminified single-page HTML with clean semantic utility classes.
              </p>
            </button>
          </div>

          {/* Right Stage Display (Cols 4–12): Dynamic Stage Canvas */}
          <div className="lg:col-span-8 rounded-[10px] border border-[var(--ink-800)] bg-[var(--ink-900)] p-6 sm:p-8 min-h-[460px] flex flex-col justify-between shadow-2xl relative">
            {/* Top Pipeline Bar */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--ink-800)] text-mono-s text-[var(--ink-400)]">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--volt-400)]" />
                <span>ACTIVE_STAGE: {activePhase === 0 ? 'INTENT_SITEMAP' : activePhase === 1 ? 'DESIGN_SYSTEM_LINK' : 'HTML_COMPILER'}</span>
              </span>
              <span className="text-[var(--wire-400)]">
                TARGET: {activeSample.intent.designSystemId.toUpperCase()}
              </span>
            </div>

            {/* Dynamic Stage View */}
            {activePhase === 0 && (
              <div className="space-y-4 my-auto">
                <span className="text-mono-s text-[var(--wire-400)] block mb-2">
                  // DECOMPOSED SECTIONS ASSEMBLED IN WIRE:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeSample.intent.sections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-[6px] border border-dashed border-[var(--wire-400)] bg-[var(--ink-950)] text-xs font-mono-tech flex flex-col justify-between gap-2"
                    >
                      <div className="flex justify-between items-center text-[var(--wire-400)]">
                        <span className="font-bold">&lt;slot_0{idx + 1}&gt;</span>
                        <span className="text-[10px] text-[var(--ink-400)]">100% WIDTH</span>
                      </div>
                      <span className="text-[var(--text-on-ink)] font-semibold">{sec}</span>
                      <span className="text-[10px] text-[var(--ink-400)]">status: validated</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activePhase === 1 && (
              <div className="space-y-6 my-auto">
                <div className="p-5 rounded-[8px] border border-[var(--wire-400)] bg-[var(--ink-950)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-mono-s text-[var(--wire-400)] block mb-1">
                      PAIRED IDENTITY SYSTEM:
                    </span>
                    <h4 className="text-xl font-bold font-display text-[var(--text-on-ink)]">
                      {activeSample.intent.designSystemId === 'warm-organic'
                        ? 'Warm Organic (Fraunces + Nunito)'
                        : activeSample.intent.designSystemId === 'bold-editorial'
                        ? 'Bold Editorial (Playfair + Inter)'
                        : 'Dark Tech (Inter + JetBrains Mono)'}
                    </h4>
                    <span className="text-xs text-[var(--ink-400)] font-body">
                      Curated color hierarchy, responsive spacing scale, and optical typography pairings.
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#8b5e3c] border border-white/20 inline-block" title="Primary" />
                    <span className="w-5 h-5 rounded-full bg-[#c97b4a] border border-white/20 inline-block" title="Secondary" />
                    <span className="w-5 h-5 rounded-full bg-[#fbf6ef] border border-white/20 inline-block" title="Surface" />
                    <span className="w-5 h-5 rounded-full bg-[#3a2e24] border border-white/20 inline-block" title="Ink" />
                  </div>
                </div>

                <div className="p-4 rounded-[6px] border border-[var(--ink-800)] bg-[var(--ink-950)] text-xs font-mono-tech text-[var(--ink-400)]">
                  <span className="text-[var(--volt-400)] block mb-1">
                    ✓ TOKENS PROPAGATED TO DOM SLOTS
                  </span>
                  <span>Heading weight: 700 · Radius: 8px · Leading: 1.12 · Max container: 1320px</span>
                </div>
              </div>
            )}

            {activePhase === 2 && (
              <div className="rounded-[6px] border border-[var(--ink-800)] bg-[var(--ink-950)] p-4 font-mono-tech text-xs overflow-x-auto my-auto text-[var(--text-on-ink)] shadow-inner">
                <div className="flex justify-between pb-2 mb-2 border-b border-[var(--ink-800)] text-[10px] text-[var(--ink-400)]">
                  <span>output/index.html (Tailwind v4)</span>
                  <span className="text-[var(--volt-400)]">STANDALONE COMPILATION</span>
                </div>
                <pre className="text-xs leading-relaxed text-[var(--wire-400)]">
                  <code>{`<!-- Clean, single-page Tailwind HTML generated by Buildo -->
<section class="min-h-screen bg-[#FBF6EF] text-[#3A2E24] px-6 py-20 font-sans">
  <div class="max-w-6xl mx-auto">
    <header class="flex justify-between items-center pb-6 border-b border-black/10">
      <span class="font-serif text-2xl font-bold">${activeSample.label}</span>
      <a href="#book" class="px-5 py-2 rounded-full bg-[#8B5E3C] text-white text-xs font-semibold">Reserve</a>
    </header>
    <div class="py-16 text-center">
      <h1 class="text-5xl font-serif font-bold tracking-tight">Morning light, roast profile craft.</h1>
      <p class="text-sm text-gray-600 mt-4 max-w-xl mx-auto">Locally roasted in small 6kg test batches.</p>
    </div>
  </div>
</section>`}</code>
                </pre>
              </div>
            )}

            {/* Bottom Status Row */}
            <div className="flex items-center justify-between pt-4 mt-6 border-t border-[var(--ink-800)] text-mono-s text-[var(--ink-400)]">
              <span>PIPELINE DISPATCH: SUB-300MS ASYNC WORKER</span>
              <span className="text-[var(--wire-400)] flex items-center gap-1.5">
                <CheckCircle2Icon className="size-3.5" />
                <span>READY FOR LIVE STUDIO</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
