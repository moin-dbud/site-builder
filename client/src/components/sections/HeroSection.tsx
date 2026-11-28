import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import gsap from 'gsap'
import api from '@/configs/axios'
import { authClient } from '@/lib/auth-client'
import {
  ArrowRightIcon,
  CheckIcon,
  Code2Icon,
  GlobeIcon,
  LayersIcon,
  Loader2Icon,
  SparklesIcon,
  Wand2Icon,
} from 'lucide-react'
import { BUILD_MODES } from './homeData'

interface HeroSectionProps {
  input: string
  setInput: (val: string) => void
  loading?: boolean
  isFocused: boolean
  setIsFocused: (val: boolean) => void
  selectedMode: string | null
  placeholderText: string
  showProfileNudge: boolean
  onSubmitHandler?: (e: React.FormEvent) => void
  handleSelectMode: (mode: (typeof BUILD_MODES)[0]) => void
}

const PIPELINE_SPEC = [
  { step: '01', label: 'Prompt Enhancement', status: 'Natural language -> structured spec' },
  { step: '02', label: 'Design System Match', status: 'Curated palette, type & spacing' },
  { step: '03', label: 'Tailwind HTML Build', status: 'Async worker -> studio workspace' },
  { step: '04', label: 'Publish & Revise', status: 'Live URL /@username/slug' },
]

export const HeroSection: React.FC<HeroSectionProps> = ({
  input,
  setInput,
  loading: externalLoading,
  isFocused,
  setIsFocused,
  selectedMode,
  placeholderText,
  showProfileNudge,
  onSubmitHandler,
  handleSelectMode,
}) => {
  const navigate = useNavigate()
  const { data: session } = authClient.useSession()
  const [internalLoading, setInternalLoading] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const loading = externalLoading ?? internalLoading

  const sectionRef = useRef<HTMLElement>(null)

  const handleFormSubmit = async (e?: React.FormEvent | React.MouseEvent) => {
    if (e) e.preventDefault()
    if (onSubmitHandler) {
      return onSubmitHandler(e as React.FormEvent)
    }

    if (!input.trim()) {
      setValidationError('Please describe the website you want to build before submitting.')
      toast.error('Please enter a message')
      return
    }

    setValidationError(null)

    try {
      if (!session?.user) {
        return toast.error('You must be logged in to create a project')
      }
      setInternalLoading(true)
      const { data } = await api.post('/api/user/project', { initial_prompt: input })
      window.dispatchEvent(new Event('refresh-credits'))
      setInternalLoading(false)
      navigate(`/projects/${data.projectId}`)
    } catch (error: unknown) {
      setInternalLoading(false)
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      toast.error(err.response?.data?.message || err.message || 'Something went wrong')
      console.log(error)
    }
  }

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!loading) {
        void handleFormSubmit()
      }
    }
  }

  // Precision Mechanics: concise one-shot entrance (no continuous background motion)
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-enter]', {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="buildo-top"
      ref={sectionRef}
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10 overflow-hidden bg-[#07080b] text-[#f5f3ee]"
    >
      {/* Static Art-Directed Backdrop (No continuous zoom/particle loops) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <img
          src="/background.png"
          alt="Buildo architectural pavilion in sunlit landscape"
          className="w-full h-full object-cover object-[78%_center] lg:object-right opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080b] via-[#07080b]/86 to-[#07080b]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-transparent to-[#07080b]/70" />
        <div className="absolute inset-0 buildo-arch-grid-dark opacity-70" />
      </div>

      {/* Main 12-Column Editorial Grid */}
      <div className="relative z-20 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left 7 Columns: Comprehension + Prompt Command Atelier */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div data-hero-enter className="mb-5">
              {showProfileNudge ? (
                <button
                  type="button"
                  onClick={() =>
                    navigate('/account/settings', {
                      state: { section: 'profile', scrollTo: 'profile-public' },
                    })
                  }
                  className="group inline-flex items-center gap-2.5 min-h-[44px] bg-[#0e1017]/90 border border-white/15 rounded-full px-3 pr-4 text-xs transition-colors duration-200 hover:border-[#ecd08b]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b]"
                >
                  <span className="bg-[#ecd08b]/15 border border-[#ecd08b]/35 text-[#ecd08b] text-[10px] font-mono-tech uppercase font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                    <GlobeIcon className="size-3" /> PUBLIC PROFILE
                  </span>
                  <span className="text-gray-200 font-medium group-hover:text-white transition-colors">
                    Turn on public profile to showcase creations
                  </span>
                  <ArrowRightIcon className="size-3.5 text-gray-300 group-hover:text-[#ecd08b] transition-colors" />
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 bg-[#0e1017]/85 border border-white/15 rounded-full px-3.5 py-1.5 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#ecd08b]">
                  <SparklesIcon className="size-3.5 text-[#ecd08b]" />
                  <span>AI Website Studio · Prompt to Live HTML</span>
                </div>
              )}
            </div>

            <h1
              data-hero-enter
              className="text-[2.35rem] sm:text-5xl xl:text-[4.35rem] font-bold tracking-[-0.035em] leading-[1.05] text-[#f5f3ee]"
            >
              Build websites at the speed of{' '}
              <span className="font-serif-italic font-normal text-[#ecd08b]">
                thought.
              </span>
            </h1>

            <p
              data-hero-enter
              className="mt-4 text-base sm:text-lg text-gray-200 font-normal leading-relaxed max-w-xl"
            >
              Describe your business or brand in plain language. Buildo pairs a
              curated design system, writes responsive HTML, and opens your live
              studio editor in seconds.
            </p>

            {/* Command Atelier Prompt Form */}
            <div data-hero-enter className="w-full max-w-2xl mt-7">
              <form
                noValidate
                onSubmit={handleFormSubmit}
                className={`relative rounded-2xl p-4 sm:p-5 bg-[#0b0d13]/92 border transition-colors duration-150 shadow-[0_24px_60px_rgba(0,0,0,0.6)] ${
                  validationError
                    ? 'border-rose-400/80 ring-2 ring-rose-500/20'
                    : isFocused
                      ? 'border-[#ecd08b]/70 ring-2 ring-[#ecd08b]/20'
                      : 'border-white/15 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/10">
                  <div className="flex items-center gap-2 text-[10px] font-mono-tech uppercase tracking-[0.18em] text-gray-300">
                    <span
                      className={`size-2 rounded-full ${
                        validationError
                          ? 'bg-rose-400'
                          : isFocused || loading
                            ? 'bg-[#ecd08b]'
                            : 'bg-emerald-400'
                      }`}
                    />
                    <span>BUILDO_STUDIO // PROMPT_ATELIER</span>
                  </div>
                  <span className="text-[10px] font-mono-tech text-gray-400 hidden sm:inline">
                    {selectedMode
                      ? `PRESET: ${selectedMode.toUpperCase()}`
                      : 'NATURAL LANGUAGE'}
                  </span>
                </div>

                <label htmlFor="buildo-hero-prompt" className="sr-only">
                  Describe the website you want Buildo to create
                </label>
                <textarea
                  id="buildo-hero-prompt"
                  value={input}
                  aria-invalid={Boolean(validationError)}
                  aria-describedby={validationError ? 'buildo-prompt-error' : undefined}
                  onChange={(e) => {
                    setInput(e.target.value)
                    if (validationError && e.target.value.trim()) {
                      setValidationError(null)
                    }
                  }}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onKeyDown={handleTextareaKeyDown}
                  className="bg-transparent outline-none text-[#f5f3ee] placeholder:text-gray-400 resize-none w-full text-sm sm:text-base font-sans leading-relaxed min-h-[84px] sm:min-h-[92px]"
                  placeholder={
                    "e.g. Let's build " +
                    placeholderText +
                    (!isFocused && input.length === 0 ? '│' : '')
                  }
                />

                {validationError && (
                  <p
                    id="buildo-prompt-error"
                    role="alert"
                    className="text-xs text-rose-300 mt-1.5 font-medium"
                  >
                    {validationError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 mt-2 border-t border-white/10">
                  <div className="text-[11px] font-mono-tech text-gray-300 hidden sm:flex items-center gap-1.5">
                    <Code2Icon className="size-3.5 text-[#ecd08b]" />
                    <span>Press ↵ to generate · Shift+↵ for new line</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="ml-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#f5f3ee] hover:bg-[#ecd08b] active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed text-[#07080b] font-semibold text-xs sm:text-sm rounded-xl px-5 py-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080b]"
                  >
                    {!loading ? (
                      <>
                        <span>Build Site</span>
                        <Wand2Icon className="size-4" />
                      </>
                    ) : (
                      <>
                        <span>Building</span>
                        <Loader2Icon className="animate-spin size-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Starter Preset Chips (min 44px touch targets on touch screens) */}
              <div
                className="mt-3.5 flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Starter website presets"
              >
                {BUILD_MODES.map((mode) => {
                  const Icon = mode.icon
                  const isSelected = selectedMode === mode.id
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        handleSelectMode(mode)
                        setValidationError(null)
                      }}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-xs font-medium px-3 py-1.5 rounded-full border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] ${
                        isSelected
                          ? 'bg-[#ecd08b]/20 text-[#ecd08b] border-[#ecd08b]/60'
                          : 'bg-[#0e1017]/85 hover:bg-white/10 border-white/15 text-gray-200 hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`size-3.5 ${
                          isSelected ? 'text-[#ecd08b]' : 'text-gray-300'
                        }`}
                      />
                      <span>{mode.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Grounded Architecture Spec Card (Replaces Decorative 3D) */}
          <div data-hero-enter className="hidden lg:block lg:col-span-5">
            <div className="rounded-2xl bg-[#0b0d13]/92 border border-white/15 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#ecd08b]">
                  <LayersIcon className="size-3.5" />
                  <span>GENERATION ARCHITECTURE</span>
                </div>
                <span className="text-[10px] font-mono-tech text-gray-300">
                  ASYNC STUDIO
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {PIPELINE_SPEC.map((item) => (
                  <div
                    key={item.step}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono-tech text-xs text-[#ecd08b] font-semibold">
                        {item.step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#f5f3ee] truncate">
                          {item.label}
                        </p>
                        <p className="text-xs text-gray-300 truncate">
                          {item.status}
                        </p>
                      </div>
                    </div>
                    <CheckIcon className="size-4 text-emerald-400 shrink-0" />
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tech text-gray-300">
                <span>Live Preview + Raw HTML Editor</span>
                <span className="text-[#7ec2f2]">Version Rollback</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Bottom Threshold */}
      <div className="relative z-20 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.18em] text-gray-300">
        <span>00 // ATELIER THRESHOLD</span>
        <a
          href="#thought-to-website"
          className="inline-flex items-center gap-2 min-h-[44px] hover:text-[#ecd08b] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded px-1"
        >
          <span>Explore how it works</span>
          <span className="block w-8 h-px bg-current" />
        </a>
      </div>
    </section>
  )
}

export default HeroSection
