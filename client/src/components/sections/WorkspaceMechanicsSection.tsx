import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  SlidersIcon,
  XCircleIcon,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export const WorkspaceMechanicsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const ctx = gsap.context(() => {
      gsap.from('[data-mechanics-reveal]', {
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

  return (
    <section
      ref={sectionRef}
      id="workspace-mechanics"
      aria-label="Diagnostic Contrast: Black-Box AI versus Buildo Studio"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#f4efe6] text-[#121316] border-b border-[#d2cabb] overflow-hidden"
    >
      <div className="relative z-10 max-w-[1280px] mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div
            data-mechanics-reveal
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#8e6522]/30 bg-[#ffffff] text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#8e6522] mb-4 shadow-sm"
          >
            <SlidersIcon className="size-3.5" />
            <span>Diagnostic Contrast</span>
          </div>

          <h2
            data-mechanics-reveal
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.12] text-[#121316] mb-4"
          >
            Never trapped in an{' '}
            <span className="font-serif-italic font-normal text-[#8e6522]">
              opaque black box.
            </span>
          </h2>

          <p
            data-mechanics-reveal
            className="text-base sm:text-lg text-[#5e6472] leading-relaxed"
          >
            Most AI website tools produce an immutable screenshot or force you to re-prompt the whole model to fix a simple typo. Buildo pairs AI generation with an authentic visual studio inspector.
          </p>
        </div>

        {/* Side-by-Side Diagnostic Contrast Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Friction Column: Generic AI Site Builders */}
          <div
            data-mechanics-reveal
            className="rounded-2xl border border-rose-300/60 bg-[#fff5f5] p-6 sm:p-8 flex flex-col justify-between shadow-sm relative"
          >
            <div>
              <div className="flex items-center gap-2 text-rose-700 text-xs font-mono-tech uppercase font-bold tracking-wider mb-4">
                <XCircleIcon className="size-4" />
                <span>The Black-Box AI Trap</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Locked behind opaque regeneration loops
              </h3>

              <p className="text-sm text-gray-700 leading-relaxed mb-6">
                When an AI generates code you cannot touch, every small modification—fixing a headline, altering a margin, or swapping an image—requires an expensive, unpredictable re-prompt that often destroys the rest of your layout.
              </p>

              <ul className="space-y-3 text-xs sm:text-sm text-gray-800">
                <li className="flex items-start gap-2.5">
                  <AlertTriangleIcon className="size-4 text-rose-500 shrink-0 mt-0.5" />
                  <span><strong>Zero Granular Control:</strong> Cannot click and change a single word or color value directly.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertTriangleIcon className="size-4 text-rose-500 shrink-0 mt-0.5" />
                  <span><strong>Regeneration Drift:</strong> Re-prompting to change one button rewrites the entire page unpredictably.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertTriangleIcon className="size-4 text-rose-500 shrink-0 mt-0.5" />
                  <span><strong>Vendor Lock-in:</strong> Proprietary binary formats prevent you from exporting clean, self-hosted HTML.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-rose-200 text-xs font-mono-tech text-rose-700">
              RESULT: Frustration, wasted credits, and un-shippable layouts.
            </div>
          </div>

          {/* Resolution Column: Buildo Visual Studio */}
          <div
            data-mechanics-reveal
            className="rounded-2xl border border-[#8e6522] bg-[#ffffff] p-6 sm:p-8 flex flex-col justify-between shadow-xl relative ring-1 ring-[#8e6522]/20"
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

            <div>
              <div className="flex items-center gap-2 text-[#8e6522] text-xs font-mono-tech uppercase font-bold tracking-wider mb-4">
                <CheckCircle2Icon className="size-4" />
                <span>The Buildo Studio Standard</span>
              </div>

              <h3 className="text-xl font-bold text-[#121316] mb-3">
                Full-fidelity visual inspector & clean Tailwind code
              </h3>

              <p className="text-sm text-[#2b2f38] leading-relaxed mb-6">
                Buildo renders your site inside a live sandboxed studio. You can click any element, edit text directly, adjust margins and padding, request conversational AI tweaks, or export the raw HTML whenever you wish.
              </p>

              <ul className="space-y-3 text-xs sm:text-sm text-[#121316]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2Icon className="size-4 text-[#8e6522] shrink-0 mt-0.5" />
                  <span><strong>Visual Element Inspector:</strong> Point-and-click to select any heading, image, or button to modify styling in real time.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2Icon className="size-4 text-[#8e6522] shrink-0 mt-0.5" />
                  <span><strong>Dual-Mode Editing:</strong> Revise via conversational AI prompts or edit raw Tailwind classes directly in the studio code panel.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2Icon className="size-4 text-[#8e6522] shrink-0 mt-0.5" />
                  <span><strong>Zero Lock-in Export:</strong> Copy unminified single-page HTML with standard Tailwind CSS to host on any server or platform.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#e6e0d4] text-xs font-mono-tech text-[#8e6522] font-semibold">
              RESULT: Complete creative freedom, predictable iteration, and production speed.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
