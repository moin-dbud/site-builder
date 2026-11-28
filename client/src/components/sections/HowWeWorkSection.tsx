import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRightIcon,
  CheckCircle2Icon,
  LightbulbIcon,
  RocketIcon,
  SlidersIcon,
  Wand2Icon,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface ProcessStep {
  number: string
  icon: React.ElementType
  title: string
  description: string
  highlights: string[]
  accentHex: string
  tag: string
}

const STEPS: ProcessStep[] = [
  {
    number: '01',
    icon: LightbulbIcon,
    title: 'Describe Your Vision',
    tag: 'PROMPT & PRESETS',
    description:
      'Enter a plain-language prompt describing your business, portfolio, or brand — or pick one of five curated starter modes to begin immediately.',
    highlights: ['Natural language prompt', 'Curated build presets', 'Sub-300ms studio handoff'],
    accentHex: '#7c5819',
  },
  {
    number: '02',
    icon: Wand2Icon,
    title: 'Curated Design Systems',
    tag: 'SYSTEM PAIRING',
    description:
      'Buildo matches your prompt with a curated design system (palette, typography pairing, and layout rules) and writes complete single-page Tailwind HTML.',
    highlights: ['Automated design system match', 'Responsive Tailwind HTML', 'Contextual copy'],
    accentHex: '#1e5c8a',
  },
  {
    number: '03',
    icon: SlidersIcon,
    title: 'Revise & Roll Back',
    tag: 'STUDIO WORKSPACE',
    description:
      'Preview across Desktop, Tablet, and Mobile, request conversational AI revisions, edit raw HTML directly, or restore any immutable version snapshot.',
    highlights: ['AI revision chat', 'Raw HTML code editor', 'Immutable version history'],
    accentHex: '#4338ca',
  },
  {
    number: '04',
    icon: RocketIcon,
    title: 'Publish & Showcase',
    tag: 'CLEAN PUBLIC URLS',
    description:
      'Publish with a custom slug to share at /@username/project-slug, manage profile visibility, and discover builds in the Community gallery.',
    highlights: ['Custom /@username/slug URL', 'Community gallery', 'Flexible credit packs'],
    accentHex: '#0f766e',
  },
]

export const HowWeWorkSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const ctx = gsap.context(() => {
      gsap.from('[data-ledger-reveal]', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const activeStep = STEPS[activeIndex]
  const ActiveIcon = activeStep.icon

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#f4f1ea] text-[#111318] overflow-x-clip border-t border-black/10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 buildo-arch-grid-light opacity-60 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 Columns: Sticky Editorial Anchor + Active Capability Readout */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div data-ledger-reveal className="space-y-4">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#7c5819] font-semibold">
                <span className="size-1.5 rounded-full bg-[#7c5819]" />
                03 // PLATFORM CAPABILITIES
              </span>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111318]">
                Everything you need to{' '}
                <span className="font-serif-italic font-normal text-[#1e5c8a]">
                  build, refine, and launch.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#374151] leading-relaxed max-w-md">
                Every capability below corresponds directly to Buildo’s live studio
                workflow — from initial prompt to published URL.
              </p>
            </div>

            <div
              data-ledger-reveal
              className="rounded-2xl bg-[#0b0d13] text-[#f5f3ee] p-6 border border-black/15 shadow-xl space-y-4"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div
                  className="size-10 rounded-xl flex items-center justify-center border border-white/15 shrink-0"
                  style={{ backgroundColor: `${activeStep.accentHex}33` }}
                >
                  <ActiveIcon className="size-5 text-[#ecd08b]" />
                </div>
                <div>
                  <p className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#ecd08b]">
                    PHASE {activeStep.number} // {activeStep.tag}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {activeStep.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                {activeStep.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeStep.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs text-gray-200 bg-white/[0.06] border border-white/12 px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle2Icon className="size-3.5 text-[#ecd08b]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Hairline-Divided Integrated Ledger */}
          <div
            data-ledger-reveal
            className="lg:col-span-7 border-t border-black/15 divide-y divide-black/15"
          >
            {STEPS.map((step, index) => {
              const isSelected = activeIndex === index
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isSelected}
                  className={`w-full min-h-[44px] text-left py-6 sm:py-8 px-4 sm:px-6 transition-colors duration-150 group flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c5819] ${
                    isSelected ? 'bg-white' : 'hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-start gap-5 sm:gap-7 min-w-0">
                    <span
                      className={`font-mono-tech text-2xl sm:text-3xl font-bold tracking-tight shrink-0 ${
                        isSelected
                          ? 'text-[#7c5819]'
                          : 'text-[#6b7280] group-hover:text-[#111318]'
                      }`}
                    >
                      {step.number}
                    </span>

                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111318]">
                          {step.title}
                        </h3>
                        <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#4b5563]">
                          · {step.tag}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#374151] leading-relaxed max-w-xl">
                        {step.description}
                      </p>

                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1.5">
                        {step.highlights.map((h) => (
                          <span
                            key={h}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111318]"
                          >
                            <span
                              className="size-1.5 rounded-full"
                              style={{ backgroundColor: step.accentHex }}
                            />
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRightIcon
                    className={`size-5 shrink-0 mt-1 transition-transform duration-150 ${
                      isSelected
                        ? 'text-[#111318] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#4b5563] group-hover:text-[#111318]'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowWeWorkSection
