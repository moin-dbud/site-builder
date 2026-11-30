import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  CheckCircle2Icon,
  Code2Icon,
  FileCode2Icon,
  LightbulbIcon,
  SparklesIcon,
  Wand2Icon,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const STAGES = [
  {
    id: 0,
    num: '01',
    title: 'Describe Intent',
    tag: 'NATURAL LANGUAGE SPECIFICATION',
    icon: LightbulbIcon,
    shortSummary: 'Plain language expanded into structured section architecture.',
    detail:
      'Instead of dragging empty rectangles across a generic canvas, you state what you need in plain words. Buildo decomposes your prompt into navigation architecture, hero statements, feature ledgers, and conversion CTAs.',
    codeLabel: 'raw_prompt.txt',
    codeSnippet: `Prompt: "Boutique artisan coffee roastery with seasonal tasting menu, studio hours, and table bookings"

Decomposed Architecture:
- [Header] Wordmark + Nav Links + Book Table CTA
- [Hero] Editorial Title + Roastery Interior + Hours Badge
- [Menu] Pour-over & Seasonal Espresso Tasting Card
- [Location] Map Coordinates & Studio Open Hours
- [Footer] Social, Newsletter & Reservation Contact`,
  },
  {
    id: 1,
    num: '02',
    title: 'Design System Pairing',
    tag: 'CURATED AESTHETIC HARMONY',
    icon: Wand2Icon,
    shortSummary: 'Automated matching to one of 6 battle-tested design systems.',
    detail:
      'Buildo analyzes keywords and context to pair your project with a cohesive typographic voice, balanced color palette, and deliberate spacing rhythm—preventing identical AI-generated looks.',
    codeLabel: 'design_system_tokens.json',
    codeSnippet: `{
  "systemId": "warm-organic",
  "name": "Warm Organic Atelier",
  "typography": {
    "heading": "Fraunces, serif (weight: 600)",
    "body": "Nunito Sans, sans-serif"
  },
  "palette": {
    "primary": "#8B5E3C",
    "secondary": "#C97B4A",
    "canvas": "#FBF6EF",
    "surface": "#F1E7D8",
    "text": "#3A2E24"
  },
  "radius": "16px - 24px soft curve"
}`,
  },
  {
    id: 2,
    num: '03',
    title: 'Tailwind HTML Build',
    tag: 'PRODUCTION-GRADE CODE COMPILATION',
    icon: Code2Icon,
    shortSummary: 'Single-page monolithic HTML with human-readable Tailwind classes.',
    detail:
      'Generated asynchronously in under 300ms. Outputs valid semantic HTML5 with zero bloated frameworks, clean accessible ARIA labels, and responsive utilities ready to edit or publish.',
    codeLabel: 'index.html (Snippet)',
    codeSnippet: `<section class="px-6 py-20 bg-[#FBF6EF] text-[#3A2E24]">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
    <div>
      <span class="text-xs font-mono uppercase tracking-widest text-[#8B5E3C]">
        Artisan Roastery · Est. 2024
      </span>
      <h1 class="text-5xl font-serif font-bold tracking-tight mt-3">
        Morning light, roast profile craft.
      </h1>
      <p class="mt-4 text-[#8C7A68] text-lg leading-relaxed">
        Single-origin beans roasted weekly in small batches.
      </p>
    </div>
  </div>
</section>`,
  },
]

export const SynthesisPipelineSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStage, setActiveStage] = useState(0)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const ctx = gsap.context(() => {
      gsap.from('[data-pipeline-reveal]', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const current = STAGES[activeStage]
  const CurrentIcon = current.icon

  return (
    <section
      ref={sectionRef}
      id="synthesis-pipeline"
      aria-label="The Synthesis Pipeline: Describe to Code"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#fbf9f5] text-[#121316] border-b border-[#e6e0d4] overflow-hidden"
    >
      {/* Subtle Architectural Grid on Warm Paper Canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 buildo-arch-grid-light opacity-75 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div
            data-pipeline-reveal
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#d2cabb] bg-[#f4efe6] text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#8e6522] mb-4"
          >
            <SparklesIcon className="size-3.5" />
            <span>The Synthesis Engine</span>
          </div>

          <h2
            data-pipeline-reveal
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.12] text-[#121316] mb-4"
          >
            How loose vision becomes{' '}
            <span className="font-serif-italic font-normal text-[#8e6522]">
              structural reality.
            </span>
          </h2>

          <p
            data-pipeline-reveal
            className="text-base sm:text-lg text-[#5e6472] leading-relaxed"
          >
            Buildo does not guess or spit out generic template cards. Every request moves through three deliberate phases: intent expansion, aesthetic design system pairing, and semantic HTML compilation.
          </p>
        </div>

        {/* 3-Stage Interactive Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Stage Selector Column */}
          <div data-pipeline-reveal className="lg:col-span-5 flex flex-col gap-3">
            {STAGES.map((stage) => {
              const Icon = stage.icon
              const isActive = activeStage === stage.id

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(stage.id)}
                  className={`w-full min-h-[44px] text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col gap-2 ${
                    isActive
                      ? 'border-[#8e6522] bg-[#ffffff] shadow-lg shadow-[#8e6522]/5 ring-1 ring-[#8e6522]/30'
                      : 'border-[#e6e0d4] bg-[#f5f2eb]/70 hover:bg-[#ffffff] hover:border-[#d2cabb]'
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8e6522]`}
                  aria-pressed={isActive}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-mono-tech font-bold px-2 py-0.5 rounded ${
                          isActive
                            ? 'bg-[#8e6522] text-[#ffffff]'
                            : 'bg-[#e6e0d4] text-[#5e6472]'
                        }`}
                      >
                        {stage.num}
                      </span>
                      <span className="font-bold text-base text-[#121316]">
                        {stage.title}
                      </span>
                    </div>
                    <Icon
                      className={`size-4 ${
                        isActive ? 'text-[#8e6522]' : 'text-[#8a919e]'
                      }`}
                    />
                  </div>

                  <span className="text-xs font-mono-tech text-[#8e6522] uppercase tracking-wider">
                    {stage.tag}
                  </span>

                  <p className="text-xs text-[#5e6472] leading-relaxed">
                    {stage.shortSummary}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Active Stage Blueprint Inspector Pane */}
          <div
            data-pipeline-reveal
            className="lg:col-span-7 rounded-2xl border border-[#d2cabb] bg-[#ffffff] p-6 sm:p-8 shadow-xl relative overflow-hidden"
          >
            {/* Architectural Corner Notches */}
            <span
              aria-hidden="true"
              className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[#8e6522]/40"
            />
            <span
              aria-hidden="true"
              className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#8e6522]/40"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-[#8e6522]/40"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-[#8e6522]/40"
            />

            {/* Inspector Header */}
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#e6e0d4]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#f4efe6] border border-[#d2cabb] flex items-center justify-center text-[#8e6522]">
                  <CurrentIcon className="size-4" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#121316]">
                    Phase {current.num}: {current.title}
                  </h3>
                  <span className="text-[11px] font-mono-tech text-[#5e6472]">
                    ATELIER_PIPELINE_STATUS: VALIDATED
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-mono-tech text-[#8e6522] bg-[#fbf9f5] px-2.5 py-1 rounded border border-[#e6e0d4]">
                <CheckCircle2Icon className="size-3.5" />
                <span>Deterministic Flow</span>
              </div>
            </div>

            {/* Explanatory Narrative */}
            <p className="text-sm text-[#2b2f38] leading-relaxed mb-6 font-normal">
              {current.detail}
            </p>

            {/* Code / Schema Artifact Viewer */}
            <div className="rounded-xl border border-[#22252f] bg-[#0c0d12] text-[#f5f3ee] overflow-hidden shadow-inner">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#14161f] border-b border-white/10 text-xs font-mono-tech text-gray-400">
                <div className="flex items-center gap-2">
                  <FileCode2Icon className="size-3.5 text-[#ecd08b]" />
                  <span>{current.codeLabel}</span>
                </div>
                <span className="text-[10px] text-gray-500 uppercase">UTF-8 · READONLY</span>
              </div>

              <div className="p-4 sm:p-5 overflow-x-auto">
                <pre className="text-xs font-mono-tech text-gray-200 leading-relaxed whitespace-pre font-normal">
                  <code>{current.codeSnippet}</code>
                </pre>
              </div>
            </div>

            {/* Bottom Stepper Indicator */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#e6e0d4] text-xs font-mono-tech text-[#5e6472]">
              <span>Pipeline Stage {activeStage + 1} of {STAGES.length}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStage((prev) => (prev > 0 ? prev - 1 : STAGES.length - 1))}
                  className="px-2.5 py-1 rounded border border-[#d2cabb] bg-[#fbf9f5] hover:bg-[#ffffff] text-[#121316] transition-colors"
                  aria-label="Previous pipeline stage"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStage((prev) => (prev < STAGES.length - 1 ? prev + 1 : 0))}
                  className="px-2.5 py-1 rounded border border-[#d2cabb] bg-[#fbf9f5] hover:bg-[#ffffff] text-[#121316] transition-colors"
                  aria-label="Next pipeline stage"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
