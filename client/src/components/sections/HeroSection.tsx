import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import api from '@/configs/axios'
import { authClient } from '@/lib/auth-client'
import {
  ArrowRightIcon,
  Loader2Icon,
  TerminalIcon,
} from 'lucide-react'
import { SelectionWord } from './SelectionWord'
import { ResolveText } from './motionVerbs'
import { BUILD_MODES } from './homeData'

interface HeroSectionProps {
  input: string
  setInput: (val: string) => void
  loading?: boolean
  selectedMode: string | null
  placeholderText: string
  handleSelectMode: (mode: (typeof BUILD_MODES)[0]) => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  input,
  setInput,
  loading: externalLoading,
  selectedMode,
  placeholderText,
  handleSelectMode,
}) => {
  const navigate = useNavigate()
  const { data: session } = authClient.useSession()
  const [internalLoading, setInternalLoading] = useState(false)
  const loading = externalLoading ?? internalLoading

  // Source Lens state
  const frameRef = useRef<HTMLDivElement>(null)
  const [pointerPos, setPointerPos] = useState({ x: 220, y: 160 })
  const [lensRadius, setLensRadius] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const [scanBarPercent, setScanBarPercent] = useState(45)
  const [isReducedMotion, setIsReducedMotion] = useState(false)
  const [showSourceManual, setShowSourceManual] = useState(false)

  // Target and current coordinates for smooth lerping
  const targetPos = useRef({ x: 220, y: 160 })
  const currentPos = useRef({ x: 220, y: 160 })
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    setIsReducedMotion(rm)
    setIsTouchDevice(touch)

    // Animation loop for pointer lens lerp
    const updateLens = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.18
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.18
      setPointerPos({ x: currentPos.current.x, y: currentPos.current.y })
      rafId.current = requestAnimationFrame(updateLens)
    }

    if (!rm && !touch) {
      rafId.current = requestAnimationFrame(updateLens)
    }

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  // Auto-sweep scan bar for touch devices
  useEffect(() => {
    if (!isTouchDevice || isReducedMotion) return
    const interval = setInterval(() => {
      setScanBarPercent((prev) => (prev >= 80 ? 20 : prev + 15))
    }, 2800)
    return () => clearInterval(interval)
  }, [isTouchDevice, isReducedMotion])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTouchDevice || isReducedMotion || !frameRef.current) return
    const rect = frameRef.current.getBoundingClientRect()
    targetPos.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  const handlePointerEnter = () => {
    if (isTouchDevice || isReducedMotion) return
    setIsHovered(true)
    setLensRadius(220)
  }

  const handlePointerLeave = () => {
    if (isTouchDevice || isReducedMotion) return
    setIsHovered(false)
    setLensRadius(0)
  }

  const handleFormSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!input.trim()) {
      toast.error('Please enter a description for your website.')
      return
    }

    try {
      if (!session?.user) {
        toast.info('Sign in to initialize your project.')
        navigate('/auth/signin')
        return
      }
      setInternalLoading(true)
      const { data } = await api.post('/api/user/project', { initial_prompt: input })
      window.dispatchEvent(new Event('refresh-credits'))
      setInternalLoading(false)
      navigate(`/projects/${data.projectId}`)
    } catch (error: any) {
      setInternalLoading(false)
      toast.error(error.response?.data?.message || 'Failed to initialize project')
    }
  }

  return (
    <section
      id="hero"
      aria-label="Buildo Hero — Source and Surface"
      className="relative w-full min-h-[92vh] pt-32 pb-20 sm:pt-40 sm:pb-28 px-5 sm:px-8 lg:px-12 bg-[var(--ink-950)] text-[var(--text-on-ink)] overflow-hidden grid-bg-ink border-b border-[var(--ink-800)]"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left Column (Cols 1–7): Typography & Command Input */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 pt-4">
          {/* Eyebrow System Voice */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--ink-900)] border border-[var(--ink-800)] text-mono-s text-[var(--wire-400)]">
            <span className="w-2 h-2 rounded-full bg-[var(--wire-400)] animate-pulse" />
            <span>00_SOURCE // ARCHITECTURAL COMPILER</span>
          </div>

          {/* Primary Display Headline with Selection Box */}
          <h1 className="text-display-xl font-display text-[var(--text-on-ink)] max-w-2xl">
            <ResolveText text="Say it." delayMs={100} />
            <br />
            <span>See it </span>
            <SelectionWord tag="h1.built">built.</SelectionWord>
          </h1>

          {/* Lead Body Line */}
          <p className="text-body-l text-[var(--ink-400)] max-w-xl">
            Buildo compiles natural language intent into structured source and finished surface.
            Real Tailwind HTML, editable in a live studio, published to your vanity subpath.
          </p>

          {/* Prompt Atelier Workstation Card */}
          <div className="w-full max-w-xl rounded-[10px] border border-[var(--ink-800)] bg-[var(--ink-900)] p-4 sm:p-5 focus-within:border-[var(--wire-400)] transition-colors">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-[var(--ink-800)] text-mono-s text-[var(--ink-400)]">
              <span className="flex items-center gap-1.5 text-[var(--wire-400)]">
                <TerminalIcon className="size-3.5" />
                <span>INTENT_BUFFER</span>
              </span>
              <span>TYPE_OR_SELECT</span>
            </div>

            <textarea
              id="hero-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholderText}
              rows={2}
              className="w-full bg-transparent text-[var(--text-on-ink)] placeholder:text-[var(--ink-400)] text-sm sm:text-base font-body resize-none focus:outline-none leading-relaxed"
              aria-label="Describe the website you want to build"
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  if (!loading) void handleFormSubmit()
                }
              }}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--ink-800)] mt-2">
              <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                {BUILD_MODES.slice(0, 3).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => handleSelectMode(mode)}
                    className={`text-[11px] font-mono-tech px-2.5 py-1 rounded border transition-colors ${
                      selectedMode === mode.id
                        ? 'border-[var(--wire-400)] bg-[var(--wire-400)]/15 text-[var(--wire-400)]'
                        : 'border-[var(--ink-800)] text-[var(--ink-400)] hover:text-[var(--text-on-ink)] hover:border-[var(--ink-600)]'
                    }`}
                  >
                    #{mode.id}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => void handleFormSubmit()}
                disabled={loading}
                className="btn-volt ml-auto"
              >
                {loading ? (
                  <>
                    <Loader2Icon className="size-4 animate-spin text-[var(--ink-950)]" />
                    <span>Compiling...</span>
                  </>
                ) : (
                  <>
                    <span>Compile Site</span>
                    <ArrowRightIcon className="size-4 text-[var(--ink-950)]" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-4 pt-2">
            <a href="#describe" className="btn-outline-wire">
              <span>Watch a sample run ↓</span>
            </a>
            <span className="text-mono-s text-[var(--ink-400)] hidden sm:inline">
              [PREVIEW RUNNING BELOW]
            </span>
          </div>
        </div>

        {/* Right Column (Cols 7–12, Overlapping & Offset 48px): SOURCE LENS */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-12">
          {/* Lens Status Pill */}
          <div className="flex items-center justify-between mb-2 text-mono-s text-[var(--ink-400)]">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--wire-400)]" />
              <span>SOURCE_LENS: {isHovered ? 'INSPECTING' : 'READY'}</span>
            </span>
            {isReducedMotion && (
              <button
                type="button"
                onClick={() => setShowSourceManual(!showSourceManual)}
                className="text-[var(--wire-400)] underline text-xs font-mono-tech"
              >
                {showSourceManual ? 'Show Surface' : 'Show Source'}
              </button>
            )}
            {!isTouchDevice && !isReducedMotion && (
              <span className="text-[10px] text-[var(--ink-400)]">Hover to reveal structure</span>
            )}
          </div>

          {/* Browser Frame Housing the Stacked Layers */}
          <div
            ref={frameRef}
            onPointerMove={handlePointerMove}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            className="relative w-full h-[480px] rounded-[10px] border border-[var(--ink-800)] bg-[var(--ink-900)] overflow-hidden shadow-2xl select-none"
          >
            {/* Browser Header Bar */}
            <div className="h-9 px-4 bg-[var(--ink-950)] border-b border-[var(--ink-800)] flex items-center justify-between z-30 relative">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--ink-800)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--ink-800)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--ink-800)]" />
              </div>
              <div className="text-[11px] font-mono-tech text-[var(--ink-400)] bg-[var(--ink-900)] px-3 py-0.5 rounded border border-[var(--ink-800)]">
                buildo.dev/@alex/kanso-architects
              </div>
              <span className="w-2 h-2 rounded-full bg-[var(--volt-400)]" title="Live generated output" />
            </div>

            {/* LAYER 1 (BOTTOM): SOURCE (Wireframe + Classes + Tags) */}
            <div className="absolute inset-0 top-9 p-6 bg-[var(--ink-950)] text-[var(--wire-400)] font-mono-tech text-xs overflow-hidden z-10 flex flex-col justify-between">
              <div className="border border-dashed border-[var(--wire-400)] p-3">
                <span className="text-[10px] bg-[var(--wire-400)] text-[var(--ink-950)] px-1 font-bold">
                  &lt;header.nav&gt;
                </span>
                <div className="flex justify-between items-center text-[10px] text-[var(--ink-400)] mt-1">
                  <span>KANSO // ARCHITECTURE</span>
                  <span>[SELECTED_WORKS] [INTRO]</span>
                </div>
              </div>

              <div className="border border-dashed border-[var(--wire-400)] p-4 flex-1 my-3 flex flex-col justify-center">
                <span className="text-[10px] bg-[var(--wire-400)] text-[var(--ink-950)] px-1 font-bold w-fit mb-1">
                  &lt;hero.h1.display-xl&gt;
                </span>
                <p className="text-sm font-bold text-[var(--wire-400)] leading-tight">
                  Calm monolithic spaces, exact proportion.
                </p>
                <span className="text-[10px] text-[var(--ink-400)] mt-2">
                  class="font-display text-5xl font-black tracking-tight"
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="border border-dashed border-[var(--wire-400)] p-2">
                  <span className="text-[9px] text-[var(--wire-400)]">&lt;section.project_01&gt;</span>
                  <div className="text-[10px] text-[var(--ink-400)]">Lake Zurich Pavilion</div>
                </div>
                <div className="border border-dashed border-[var(--wire-400)] p-2">
                  <span className="text-[9px] text-[var(--wire-400)]">&lt;section.project_02&gt;</span>
                  <div className="text-[10px] text-[var(--ink-400)]">Kyoto Tea Archive</div>
                </div>
              </div>
            </div>

            {/* LAYER 2 (TOP): SURFACE (Finished Styled Website) */}
            <div
              className={`absolute inset-0 top-9 p-6 bg-[var(--paper-0)] text-[var(--text-on-paper)] font-body overflow-hidden z-20 flex flex-col justify-between transition-opacity duration-300 ${
                showSourceManual ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
              style={
                !isReducedMotion && !isTouchDevice
                  ? {
                      maskImage: `radial-gradient(circle ${lensRadius}px at ${pointerPos.x}px ${pointerPos.y}px, transparent 99%, black 100%)`,
                      WebkitMaskImage: `radial-gradient(circle ${lensRadius}px at ${pointerPos.x}px ${pointerPos.y}px, transparent 99%, black 100%)`,
                    }
                  : isTouchDevice
                  ? {
                      clipPath: `inset(0 0 0 ${scanBarPercent}%)`,
                      WebkitClipPath: `inset(0 0 0 ${scanBarPercent}%)`,
                    }
                  : {}
              }
            >
              <div className="flex justify-between items-center border-b border-black/10 pb-3">
                <span className="font-display font-black tracking-tight text-sm uppercase">
                  KANSO ARCHITECTS
                </span>
                <div className="flex gap-4 text-xs font-medium text-gray-600">
                  <span>Selected</span>
                  <span>Intro</span>
                  <span className="text-black font-bold">Contact →</span>
                </div>
              </div>

              <div className="py-6 my-auto">
                <span className="text-[10px] font-mono-tech uppercase tracking-widest text-red-600 font-bold block mb-1">
                  Zurich · Tokyo · Residence 2025
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-black leading-tight">
                  Calm monolithic spaces, exact proportion.
                </h2>
                <p className="text-xs text-gray-600 mt-2 max-w-xs leading-relaxed">
                  We practice architecture through subtraction. Pure structural concrete and curated light.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-black/10 text-xs">
                <div className="p-2.5 rounded bg-gray-50 border border-black/5">
                  <span className="font-bold block text-black">Lake Zurich Pavilion</span>
                  <span className="text-[10px] text-gray-500">Board-formed concrete cantilever</span>
                </div>
                <div className="p-2.5 rounded bg-gray-50 border border-black/5">
                  <span className="font-bold block text-black">Kyoto Tea Archive</span>
                  <span className="text-[10px] text-gray-500">Charred cedar timber frame</span>
                </div>
              </div>
            </div>

            {/* Touch Device Interactive Scan Bar */}
            {isTouchDevice && !isReducedMotion && (
              <div
                className="absolute top-9 bottom-0 w-1 bg-[var(--wire-400)] z-40 cursor-ew-resize"
                style={{ left: `${scanBarPercent}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -left-2.5 w-6 h-6 rounded-full bg-[var(--wire-400)] text-[var(--ink-950)] text-[9px] font-mono-tech font-bold flex items-center justify-center shadow-lg">
                  ↔
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
