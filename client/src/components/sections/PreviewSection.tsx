import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  BotIcon,
  Code2Icon,
  EyeIcon,
  LaptopIcon,
  RotateCcwIcon,
  SmartphoneIcon,
  SparklesIcon,
  TabletIcon,
  UserIcon,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface ConceptPreset {
  id: 'restaurant' | 'portfolio' | 'roastery'
  tabLabel: string
  projectTitle: string
  previewSlug: string
  userPrompt: string
  assistantSummary: string
  brandName: string
  eyebrow: string
  headline: string
  italicWord: string
  description: string
  primaryCta: string
  secondaryCta: string
  image: string
  imageAlt: string
  surfaceBg: string
  accentText: string
  htmlSnippet: string
}

const CONCEPT_PRESETS: ConceptPreset[] = [
  {
    id: 'restaurant',
    tabLabel: 'Boutique Restaurant',
    projectTitle: 'Boutique Restaurant Site',
    previewSlug: 'boutique-restaurant',
    userPrompt: "Let's build a boutique restaurant site",
    assistantSummary: 'Single-page Tailwind HTML generated with menu and reservation CTA.',
    brandName: 'La Maison',
    eyebrow: 'Sample Output · Bistro',
    headline: 'A taste of',
    italicWord: 'seasonal craft.',
    description:
      'Example layout generated from a single prompt: navigation, editorial hero, menu preview, and booking call to action.',
    primaryCta: 'Reserve a Table',
    secondaryCta: 'View Menu',
    image: '/hero.png',
    imageAlt: 'Architectural pavilion interior sample',
    surfaceBg: 'from-amber-50 via-orange-50/70 to-stone-100',
    accentText: 'text-[#7c5819]',
    htmlSnippet: `<section class="px-6 py-12 bg-amber-50">
  <span class="font-mono text-xs uppercase">Sample Output</span>
  <h1 class="text-4xl font-bold">A taste of seasonal craft.</h1>
  <a href="#reserve" class="btn-primary">Reserve a Table</a>
</section>`,
  },
  {
    id: 'portfolio',
    tabLabel: 'Design Portfolio',
    projectTitle: 'Kanso Architectural Studio',
    previewSlug: 'kanso-studio',
    userPrompt: 'Build a minimal architectural portfolio with selected works',
    assistantSummary: 'Portfolio grid, about section, and inquiry CTA generated.',
    brandName: 'KANSO',
    eyebrow: 'Sample Output · Portfolio',
    headline: 'Calm spaces,',
    italicWord: 'sharp systems.',
    description:
      'Example layout generated for independent designers: structured work showcase, biography, and contact inquiry.',
    primaryCta: 'Selected Work',
    secondaryCta: 'Book Intro',
    image: '/aurora-preview.jpg',
    imageAlt: 'Minimalist studio living space sample',
    surfaceBg: 'from-stone-100 via-[#f4f1ea] to-slate-100',
    accentText: 'text-slate-800',
    htmlSnippet: `<section class="px-6 py-12 bg-stone-100">
  <span class="font-mono text-xs uppercase">KANSO Studio</span>
  <h1 class="text-4xl font-bold">Calm spaces, sharp systems.</h1>
  <a href="#work" class="btn-primary">Selected Work</a>
</section>`,
  },
  {
    id: 'roastery',
    tabLabel: 'Artisan Cafe',
    projectTitle: 'Solstice Coffee Roasters',
    previewSlug: 'solstice-roasters',
    userPrompt: 'Create a warm artisan coffee shop site with daily menu',
    assistantSummary: 'Daily brew menu, store hours, and location block generated.',
    brandName: 'SOLSTICE',
    eyebrow: 'Sample Output · Cafe',
    headline: 'Morning light,',
    italicWord: 'single origin.',
    description:
      'Example layout for local cafes and shops: daily menu highlights, opening hours, and direct booking link.',
    primaryCta: 'Daily Menu',
    secondaryCta: 'Visit Cafe',
    image: '/background.png',
    imageAlt: 'Sunlit meadow pavilion sample',
    surfaceBg: 'from-amber-50/90 via-stone-50 to-sky-50',
    accentText: 'text-[#7c5819]',
    htmlSnippet: `<section class="px-6 py-12 bg-stone-50">
  <span class="font-mono text-xs uppercase">Solstice Roasters</span>
  <h1 class="text-4xl font-bold">Morning light, single origin.</h1>
  <a href="#menu" class="btn-primary">Daily Menu</a>
</section>`,
  },
]

export const PreviewSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview')
  const [activePresetId, setActivePresetId] = useState<ConceptPreset['id']>('restaurant')
  const [darkEditorialApplied, setDarkEditorialApplied] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  const activePreset =
    CONCEPT_PRESETS.find((p) => p.id === activePresetId) ?? CONCEPT_PRESETS[0]

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setIsReducedMotion(mq.matches)
    if (mq.matches) return

    const ctx = gsap.context(() => {
      if (shellRef.current) {
        gsap.from(shellRef.current, {
          y: 22,
          opacity: 0,
          duration: 0.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleResetDemo = () => {
    setActivePresetId('restaurant')
    setDevice('desktop')
    setViewMode('preview')
    setDarkEditorialApplied(false)
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#090b10] text-[#f5f3ee] overflow-hidden border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 buildo-arch-grid-dark opacity-70 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto">
        {/* Section Header + Concept Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#ecd08b]">
              <span className="size-1.5 rounded-full bg-[#ecd08b]" />
              02 // LIVING STUDIO PROOF
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#f5f3ee]">
              Watch your idea{' '}
              <span className="font-serif-italic font-normal text-[#ecd08b]">
                come alive.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-xl">
              Preview responsive layouts across desktop, tablet, and mobile, inspect
              generated HTML, or ask the Revision Assistant for targeted changes.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 bg-[#0e1017] border border-white/12 p-1.5 rounded-2xl self-start lg:self-end"
            role="tablist"
            aria-label="Preview project concept"
          >
            {CONCEPT_PRESETS.map((preset) => {
              const active = preset.id === activePresetId
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActivePresetId(preset.id)
                    setDarkEditorialApplied(false)
                  }}
                  className={`min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] ${
                    active
                      ? 'bg-[#f5f3ee] text-[#07080b] font-semibold'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {preset.tabLabel}
                </button>
              )
            })}
          </div>
        </div>

        {/* Studio Workspace Simulator */}
        <div
          ref={shellRef}
          className="bg-[#08090d] rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#0b0d13]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="size-7 rounded-lg bg-[#ecd08b]/15 border border-[#ecd08b]/40 flex items-center justify-center shrink-0">
                <SparklesIcon className="size-3.5 text-[#ecd08b]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#f5f3ee] truncate">
                  {activePreset.projectTitle}
                </p>
                <p className="text-[10px] font-mono-tech text-gray-400 truncate hidden sm:block">
                  Interactive Workspace Simulation
                </p>
              </div>
            </div>

            {/* Device Mode Switcher (Matches Projects.tsx Desktop/Tablet/Mobile) */}
            <div
              className="flex items-center gap-1 bg-[#12151e] border border-white/12 p-1 rounded-xl"
              role="group"
              aria-label="Preview device viewport"
            >
              <button
                type="button"
                onClick={() => {
                  setDevice('mobile')
                  setViewMode('preview')
                }}
                aria-label="Mobile View"
                aria-pressed={device === 'mobile'}
                className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] flex items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] ${
                  device === 'mobile'
                    ? 'bg-[#f5f3ee] text-[#07080b]'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <SmartphoneIcon className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDevice('tablet')
                  setViewMode('preview')
                }}
                aria-label="Tablet View"
                aria-pressed={device === 'tablet'}
                className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] flex items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] ${
                  device === 'tablet'
                    ? 'bg-[#f5f3ee] text-[#07080b]'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <TabletIcon className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDevice('desktop')
                  setViewMode('preview')
                }}
                aria-label="Desktop View"
                aria-pressed={device === 'desktop'}
                className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] flex items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] ${
                  device === 'desktop'
                    ? 'bg-[#f5f3ee] text-[#07080b]'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <LaptopIcon className="size-4" />
              </button>
            </div>

            {/* Preview / Code Toggle & Reset */}
            <div className="flex items-center gap-2 text-xs font-medium">
              <button
                type="button"
                onClick={() =>
                  setViewMode((m) => (m === 'preview' ? 'code' : 'preview'))
                }
                aria-pressed={viewMode === 'code'}
                className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] ${
                  viewMode === 'code'
                    ? 'bg-[#ecd08b] text-[#07080b] border-[#ecd08b] font-semibold'
                    : 'bg-[#12151e] border-white/15 text-gray-200 hover:text-white'
                }`}
              >
                <Code2Icon className="size-3.5" />
                <span>{viewMode === 'code' ? 'Show Preview' : 'Inspect HTML'}</span>
              </button>

              <button
                type="button"
                onClick={handleResetDemo}
                aria-label="Reset interactive demo"
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-xl bg-[#12151e] border border-white/15 text-gray-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b]"
              >
                <RotateCcwIcon className="size-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>

          {/* Workspace Body: On mobile, stack Preview ON TOP and Assistant controls below */}
          <div className="flex flex-col-reverse md:flex-row min-h-0 md:min-h-[490px]">
            {/* Revision Assistant Sidebar */}
            <div className="w-full md:w-[310px] lg:w-[330px] shrink-0 border-t md:border-t-0 md:border-r border-white/10 bg-[#0b0d13] flex flex-col justify-between">
              <div>
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <SparklesIcon className="size-3.5 text-[#ecd08b]" />
                    <span className="font-mono-tech text-[11px] font-semibold text-gray-200 tracking-wider">
                      REVISION_ASSISTANT
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono-tech">v1</span>
                </div>

                <div className="p-4 flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <div className="size-6 rounded-full bg-[#ecd08b]/15 border border-[#ecd08b]/30 flex items-center justify-center shrink-0 mt-0.5">
                      <UserIcon className="size-3 text-[#ecd08b]" />
                    </div>
                    <div className="bg-[#12151e] border border-white/10 rounded-xl rounded-tl-sm px-3 py-2 text-xs text-gray-200 leading-relaxed">
                      {activePreset.userPrompt}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="size-6 rounded-full bg-[#ecd08b] flex items-center justify-center shrink-0 mt-0.5">
                      <BotIcon className="size-3 text-[#07080b]" />
                    </div>
                    <div className="bg-[#12151e] border border-white/10 rounded-xl rounded-tl-sm px-3 py-2.5 text-xs text-gray-200 leading-relaxed flex-1 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono-tech text-gray-400 uppercase">
                        <span>Buildo AI</span>
                        <span className="text-emerald-400">Ready</span>
                      </div>
                      <p className="text-gray-300 text-xs leading-relaxed">
                        {activePreset.assistantSummary}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Revision Action */}
                  <div className="pt-2">
                    <p className="text-[10px] font-mono-tech uppercase tracking-[0.14em] text-gray-400 mb-2">
                      Simulated Revision:
                    </p>
                    <button
                      type="button"
                      onClick={() => setDarkEditorialApplied((v) => !v)}
                      aria-pressed={darkEditorialApplied}
                      className={`w-full min-h-[44px] text-left text-xs px-3.5 py-2.5 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] ${
                        darkEditorialApplied
                          ? 'bg-[#ecd08b]/15 border-[#ecd08b]/60 text-[#ecd08b]'
                          : 'bg-[#12151e] border-white/15 text-gray-200 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {darkEditorialApplied
                        ? '✓ Dark editorial theme applied (click to revert)'
                        : '“Switch preview to dark editorial theme”'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-white/10 text-[11px] text-gray-400 leading-relaxed">
                Simulated preview only — sign in at the top to generate and save
                real projects.
              </div>
            </div>

            {/* Right Panel: Preview / Code Viewport */}
            <div className="flex-1 flex flex-col bg-[#08090d] min-w-0">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs text-gray-200 font-medium">
                  <EyeIcon className="size-3.5 text-[#ecd08b]" />
                  <span>{viewMode === 'code' ? 'HTML Output' : 'Preview'}</span>
                </div>
                <span className="text-[10px] font-mono-tech text-gray-400">
                  /@username/{activePreset.previewSlug} · {device.toUpperCase()}
                </span>
              </div>

              <div className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-[#12151e]">
                {viewMode === 'code' ? (
                  <div className="w-full max-w-2xl rounded-xl bg-[#07080b] border border-white/15 p-5 font-mono-tech text-xs text-gray-200 overflow-x-auto leading-relaxed">
                    <div className="text-[10px] uppercase tracking-wider text-[#ecd08b] mb-3">
                      Generated Single-Page Tailwind HTML (Excerpt)
                    </div>
                    <pre className="whitespace-pre-wrap break-words text-gray-200">
                      {activePreset.htmlSnippet}
                    </pre>
                  </div>
                ) : (
                  <motion.div
                    layout={!isReducedMotion}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className={`rounded-xl shadow-2xl border overflow-hidden w-full transition-colors duration-200 ${
                      darkEditorialApplied
                        ? 'bg-[#111318] border-white/15 text-[#f5f3ee]'
                        : 'bg-white border-black/10 text-gray-900'
                    } ${
                      device === 'mobile'
                        ? 'max-w-[330px]'
                        : device === 'tablet'
                          ? 'max-w-[540px]'
                          : 'max-w-full'
                    }`}
                  >
                    <SimulatedWebsiteFrame
                      preset={activePreset}
                      device={device}
                      darkTheme={darkEditorialApplied}
                    />
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const SimulatedWebsiteFrame: React.FC<{
  preset: ConceptPreset
  device: 'desktop' | 'tablet' | 'mobile'
  darkTheme: boolean
}> = ({ preset, device, darkTheme }) => {
  const isMobile = device === 'mobile'

  return (
    <div className="font-sans overflow-hidden">
      <div
        className={`flex items-center justify-between px-4 sm:px-6 py-3 border-b ${
          darkTheme
            ? 'border-white/10 bg-[#111318] text-[#f5f3ee]'
            : 'border-gray-100 bg-white text-gray-900'
        }`}
      >
        <div className="flex items-center gap-2">
          <div className="size-4 rounded-full bg-[#d4a853] shrink-0" />
          <span className="font-bold tracking-tight text-xs sm:text-sm">
            {preset.brandName}
          </span>
        </div>
        {!isMobile && (
          <div
            className={`hidden sm:flex items-center gap-4 text-[11px] font-medium ${
              darkTheme ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            <span>Menu</span>
            <span>About</span>
            <span>Contact</span>
          </div>
        )}
        <span
          className={`font-semibold rounded-full text-[10px] px-3 py-1 ${
            darkTheme ? 'bg-[#ecd08b] text-[#07080b]' : 'bg-[#111318] text-white'
          }`}
        >
          {preset.primaryCta}
        </span>
      </div>

      <div
        className={`flex ${
          isMobile
            ? 'flex-col p-4 gap-3.5 text-center'
            : 'flex-col sm:flex-row items-center p-5 sm:p-7 gap-5'
        } ${
          darkTheme
            ? 'bg-[#141720]'
            : `bg-gradient-to-br ${preset.surfaceBg}`
        }`}
      >
        <div className="flex-1 space-y-2">
          <p
            className={`text-[9px] font-mono-tech uppercase tracking-[0.2em] font-semibold ${
              darkTheme ? 'text-[#ecd08b]' : preset.accentText
            }`}
          >
            {preset.eyebrow}
          </p>
          <h3
            className={`font-bold leading-tight ${
              isMobile ? 'text-lg' : 'text-xl sm:text-2xl'
            } ${darkTheme ? 'text-[#f5f3ee]' : 'text-gray-900'}`}
          >
            {preset.headline}{' '}
            <span
              className={`font-serif-italic font-normal ${
                darkTheme ? 'text-[#ecd08b]' : preset.accentText
              }`}
            >
              {preset.italicWord}
            </span>
          </h3>
          <p
            className={`leading-relaxed text-xs ${
              darkTheme ? 'text-gray-200' : 'text-gray-700'
            } ${isMobile ? '' : 'max-w-xs'}`}
          >
            {preset.description}
          </p>
          <div
            className={`flex items-center gap-2 pt-1.5 ${
              isMobile ? 'justify-center' : ''
            }`}
          >
            <span
              className={`text-[10px] font-semibold px-3.5 py-1.5 rounded-md ${
                darkTheme
                  ? 'bg-[#ecd08b] text-[#07080b]'
                  : 'bg-[#111318] text-white'
              }`}
            >
              {preset.primaryCta}
            </span>
            <span
              className={`text-[10px] font-medium px-3 py-1.5 rounded-md border ${
                darkTheme
                  ? 'border-white/15 text-gray-200 bg-white/5'
                  : 'border-gray-300 text-gray-800 bg-white'
              }`}
            >
              {preset.secondaryCta}
            </span>
          </div>
        </div>

        <div
          className={`${
            isMobile ? 'w-full h-32' : 'w-full sm:w-40 sm:h-40 md:w-44 md:h-44 shrink-0'
          } rounded-xl overflow-hidden border ${
            darkTheme ? 'border-white/10' : 'border-black/10'
          }`}
        >
          <img
            src={preset.image}
            alt={preset.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}

export default PreviewSection
