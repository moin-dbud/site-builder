import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  CheckCircle2Icon,
  CheckIcon,
  GlobeIcon,
  GridIcon,
  LayersIcon,
  LayoutGridIcon,
  LightbulbIcon,
  RotateCcwIcon,
  SparklesIcon,
  Wand2Icon,
  XIcon,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const FULL_PROMPT_TEXT =
  'Create a modern portfolio for a product designer with a clean, minimal style...'

const PROCESS_STEPS = [
  { label: 'Enhancing prompt & structure...', icon: LayoutGridIcon },
  { label: 'Pairing curated design system...', icon: GridIcon },
  { label: 'Generating responsive Tailwind HTML...', icon: SparklesIcon },
  { label: 'Saving version snapshot to studio...', icon: LayersIcon },
]

const STAGES = [
  {
    id: 0,
    num: '01',
    title: 'Describe Intent',
    icon: LightbulbIcon,
    subtitle: 'Natural language instead of blank drag-and-drop grids.',
    detail:
      'Write a short prompt or pick a starter mode. Buildo expands your intent into clear sections, hierarchy, and copy.',
  },
  {
    id: 1,
    num: '02',
    title: 'Design System & Code',
    icon: Wand2Icon,
    subtitle: 'Curated typography, palette, and single-page HTML.',
    detail:
      'Each project is matched with a cohesive design system and generated asynchronously as clean, editable Tailwind CSS HTML.',
  },
  {
    id: 2,
    num: '03',
    title: 'Studio & Live URL',
    icon: GlobeIcon,
    subtitle: 'Revise in chat, edit code, and publish to /@username/slug.',
    detail:
      'Inspect Desktop, Tablet, and Mobile views, roll back any version, and publish directly to your public link.',
  },
]

export const FromThoughtToWebsiteSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStage, setActiveStage] = useState(0)
  const [userLocked, setUserLocked] = useState(false)
  const [typedPrompt, setTypedPrompt] = useState(FULL_PROMPT_TEXT)
  const [activeProcessingStep, setActiveProcessingStep] = useState(
    PROCESS_STEPS.length + 1,
  )
  const [replayNonce, setReplayNonce] = useState(0)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) {
      setTypedPrompt(FULL_PROMPT_TEXT)
      setActiveProcessingStep(PROCESS_STEPS.length + 1)
      setActiveStage(2)
      return
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-dossier-reveal]', {
        y: 18,
        opacity: 0,
        duration: 0.45,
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

  // Controlled stage sequence on explicit replay or initial scroll trigger
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || userLocked) return

    let typingTimer: ReturnType<typeof setInterval> | null = null
    let processTimer: ReturnType<typeof setInterval> | null = null
    let t1: ReturnType<typeof setTimeout> | null = null
    let t2: ReturnType<typeof setTimeout> | null = null

    const runSequence = () => {
      setActiveStage(0)
      setTypedPrompt('')
      setActiveProcessingStep(0)

      let len = 0
      typingTimer = setInterval(() => {
        len += 2
        setTypedPrompt(FULL_PROMPT_TEXT.slice(0, len))
        if (len >= FULL_PROMPT_TEXT.length && typingTimer) {
          clearInterval(typingTimer)
        }
      }, 24)

      t1 = setTimeout(() => {
        setActiveStage(1)
        let step = 1
        processTimer = setInterval(() => {
          setActiveProcessingStep(step)
          step++
          if (step > PROCESS_STEPS.length + 1 && processTimer) {
            clearInterval(processTimer)
            t2 = setTimeout(() => setActiveStage(2), 320)
          }
        }, 360)
      }, 1250)
    }

    if (replayNonce > 0) {
      runSequence()
    } else {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        once: true,
        onEnter: runSequence,
      })
      return () => {
        trigger.kill()
        if (typingTimer) clearInterval(typingTimer)
        if (processTimer) clearInterval(processTimer)
        if (t1) clearTimeout(t1)
        if (t2) clearTimeout(t2)
      }
    }

    return () => {
      if (typingTimer) clearInterval(typingTimer)
      if (processTimer) clearInterval(processTimer)
      if (t1) clearTimeout(t1)
      if (t2) clearTimeout(t2)
    }
  }, [replayNonce, userLocked])

  const handleStageSelect = (stageIndex: number) => {
    setUserLocked(true)
    setActiveStage(stageIndex)
    setTypedPrompt(FULL_PROMPT_TEXT)
    setActiveProcessingStep(PROCESS_STEPS.length + 1)
  }

  const handleReplay = () => {
    setUserLocked(false)
    setReplayNonce((n) => n + 1)
  }

  return (
    <section
      id="thought-to-website"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#f4f1ea] text-[#111318] overflow-hidden border-t border-black/10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 buildo-arch-grid-light opacity-70 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto">
        {/* Top Header + Diagnostic Contrast Summary */}
        <div
          data-dossier-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 sm:pb-12 border-b border-black/12 items-end"
        >
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#7c5819] font-semibold">
              <span className="size-1.5 rounded-full bg-[#7c5819]" />
              01 // SYNTHESIS ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111318]">
              From{' '}
              <span className="font-serif-italic font-normal text-[#7c5819]">
                thought
              </span>{' '}
              to{' '}
              <span className="text-[#1e5c8a]">living website.</span>
            </h2>
          </div>

          {/* Diagnostic Contrast: Friction vs Resolution */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#eae5dc] border border-black/10 p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 font-mono-tech uppercase text-[10px] tracking-wider text-[#374151] font-semibold">
                <XIcon className="size-3.5 text-rose-700" />
                <span>Traditional Friction</span>
              </div>
              <p className="text-[#374151] leading-relaxed">
                Rigid templates, manual CSS breakpoints, and scattered copy rewrites.
              </p>
            </div>
            <div className="rounded-xl bg-white border border-black/12 p-3.5 space-y-1 shadow-xs">
              <div className="flex items-center gap-1.5 font-mono-tech uppercase text-[10px] tracking-wider text-[#1e5c8a] font-semibold">
                <CheckIcon className="size-3.5 text-emerald-700" />
                <span>Buildo Studio</span>
              </div>
              <p className="text-[#111318] leading-relaxed">
                Matched design systems, clean Tailwind HTML, and instant AI revisions.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 3-Stage Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-start">
          {/* Left 5 Cols: Interactive Stage Index */}
          <div data-dossier-reveal className="lg:col-span-5 space-y-4">
            <div
              className="flex flex-col divide-y divide-black/10 border-y border-black/10"
              role="tablist"
              aria-label="Buildo synthesis stages"
            >
              {STAGES.map((stage) => {
                const Icon = stage.icon
                const isActive = activeStage === stage.id
                return (
                  <button
                    key={stage.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleStageSelect(stage.id)}
                    className={`text-left py-5 px-4 sm:px-5 transition-colors duration-150 relative min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c5819] ${
                      isActive ? 'bg-white' : 'hover:bg-white/60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-1 transition-colors ${
                        isActive ? 'bg-[#7c5819]' : 'bg-transparent'
                      }`}
                    />
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`font-mono-tech text-xs font-semibold pt-1 ${
                            isActive ? 'text-[#7c5819]' : 'text-[#4b5563]'
                          }`}
                        >
                          {stage.num}
                        </span>
                        <div className="space-y-1">
                          <h3 className="text-lg font-bold tracking-tight text-[#111318]">
                            {stage.title}
                          </h3>
                          <p className="text-xs sm:text-sm font-medium text-[#374151]">
                            {stage.subtitle}
                          </p>
                          {isActive && (
                            <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed pt-1">
                              {stage.detail}
                            </p>
                          )}
                        </div>
                      </div>

                      <div
                        className={`size-9 rounded-full border flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-[#111318] border-[#111318] text-[#ecd08b]'
                            : 'bg-white border-black/15 text-[#374151]'
                        }`}
                      >
                        <Icon className="size-4" />
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] font-mono-tech text-[#4b5563]">
                {userLocked ? 'Manual stage inspection' : 'Interactive sequence'}
              </span>
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-full border border-black/15 bg-white hover:bg-[#eae5dc] text-xs font-medium text-[#111318] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c5819]"
              >
                <RotateCcwIcon className="size-3.5" />
                <span>Replay Sequence</span>
              </button>
            </div>
          </div>

          {/* Right 7 Cols: Stage Canvas */}
          <div data-dossier-reveal className="lg:col-span-7">
            <div className="relative rounded-2xl border border-black/15 bg-[#0b0d13] text-[#f5f3ee] shadow-xl overflow-hidden min-h-[380px] sm:min-h-[430px] flex flex-col">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#090b10]">
                <span className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-gray-300">
                  STAGE {STAGES[activeStage].num} // {STAGES[activeStage].title.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono-tech text-[#ecd08b]">
                  DEMONSTRATION
                </span>
              </div>

              {activeStage === 0 && (
                <div className="relative flex-1 flex items-center justify-center p-6 sm:p-10 overflow-hidden">
                  <img
                    src="/background.png"
                    alt="Buildo architectural world backdrop"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
                  />
                  <div className="absolute inset-0 bg-[#07080b]/60" />

                  <div className="relative z-10 w-full max-w-lg rounded-2xl bg-[#f4f1ea] text-[#111318] p-6 shadow-2xl border border-black/10">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/10">
                      <span className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#7c5819] font-semibold">
                        <SparklesIcon className="size-3.5" />
                        USER PROMPT
                      </span>
                      <span className="text-[10px] font-mono-tech text-[#4b5563]">
                        {typedPrompt.length} chars
                      </span>
                    </div>
                    <p className="text-base sm:text-lg font-semibold leading-relaxed text-[#111318] min-h-[80px]">
                      {typedPrompt}
                    </p>
                  </div>
                </div>
              )}

              {activeStage === 1 && (
                <div className="flex-1 p-6 sm:p-10 flex flex-col justify-center bg-[#0b0d13] relative">
                  <div className="max-w-xl w-full mx-auto space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono-tech text-gray-300 pb-2">
                      <span>ASYNC GENERATION PIPELINE</span>
                      <span className="text-[#7ec2f2]">
                        {Math.min(activeProcessingStep, PROCESS_STEPS.length)} /{' '}
                        {PROCESS_STEPS.length} COMPLETE
                      </span>
                    </div>

                    {PROCESS_STEPS.map((step, i) => {
                      const Icon = step.icon
                      const isDone = activeProcessingStep > i + 1
                      const isActive = activeProcessingStep === i + 1
                      return (
                        <div
                          key={step.label}
                          className={`flex items-center justify-between px-4 py-3.5 rounded-xl border transition-colors duration-200 ${
                            isDone
                              ? 'bg-white/[0.06] border-white/15 text-[#f5f3ee]'
                              : isActive
                                ? 'bg-[#1e5c8a]/30 border-[#7ec2f2]/60 text-white'
                                : 'bg-white/[0.02] border-white/10 text-gray-400'
                          }`}
                        >
                          <div className="flex items-center gap-3 text-xs sm:text-sm font-medium">
                            <Icon
                              className={`size-4 shrink-0 ${
                                isDone
                                  ? 'text-emerald-400'
                                  : isActive
                                    ? 'text-[#7ec2f2]'
                                    : 'text-gray-500'
                              }`}
                            />
                            <span>{step.label}</span>
                          </div>
                          {isDone ? (
                            <CheckIcon className="size-4 text-emerald-400 shrink-0" />
                          ) : (
                            <span
                              className={`size-2 rounded-full shrink-0 ${
                                isActive ? 'bg-[#7ec2f2]' : 'bg-gray-600'
                              }`}
                            />
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {activeStage === 2 && (
                <div className="flex-1 p-5 sm:p-8 bg-[#eae5dc] text-[#111318] flex flex-col justify-between gap-4">
                  <div className="rounded-2xl bg-white border border-black/10 shadow-md overflow-hidden">
                    <div className="px-4 sm:px-5 py-3 border-b border-black/10 flex items-center justify-between gap-2">
                      <span className="font-bold text-xs tracking-[0.18em] uppercase text-[#111318]">
                        AURORA
                      </span>
                      <div className="hidden sm:flex items-center gap-4 text-[11px] font-medium text-[#4b5563]">
                        <span className="text-[#111318] font-semibold">Home</span>
                        <span>About</span>
                        <span>Work</span>
                        <span>Contact</span>
                      </div>
                      <span className="bg-[#111318] text-white text-[10px] font-semibold px-3 py-1 rounded-full">
                        Work With Me
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                      <div className="sm:col-span-7 space-y-2.5">
                        <span className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#7c5819] font-semibold">
                          PRODUCT DESIGN STUDIO
                        </span>
                        <h4 className="text-xl sm:text-2xl font-bold text-[#111318] leading-tight">
                          Design that moves people.
                        </h4>
                        <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                          I create thoughtful, functional digital experiences for
                          ambitious brands.
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-[11px] font-semibold bg-[#111318] text-white px-3.5 py-1.5 rounded-lg">
                            View Work
                          </span>
                          <span className="text-[11px] font-semibold text-[#111318] bg-[#f4f1ea] border border-black/15 px-3.5 py-1.5 rounded-lg">
                            About Me
                          </span>
                        </div>
                      </div>

                      <div className="sm:col-span-5 h-36 sm:h-40 rounded-xl overflow-hidden border border-black/10">
                        <img
                          src="/aurora-preview.jpg"
                          alt="AURORA studio interior sample"
                          loading="lazy"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#374151]">
                      RESPONSIVE PREVIEW · READY TO EDIT OR PUBLISH
                    </span>
                    <div className="inline-flex items-center gap-1.5 bg-white border border-emerald-600/40 text-emerald-900 font-semibold text-xs px-3.5 py-1.5 rounded-full">
                      <CheckCircle2Icon className="size-4 text-emerald-700" />
                      <span>Website Ready</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FromThoughtToWebsiteSection
