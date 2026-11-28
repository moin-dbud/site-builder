import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRightIcon, SparklesIcon } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { authClient } from '@/lib/auth-client'

gsap.registerPlugin(ScrollTrigger)

export const CTASection: React.FC = () => {
  const { data: session } = authClient.useSession()
  const navigate = useNavigate()
  const sectionRef = useRef<HTMLElement>(null)

  const handleAction = () => {
    if (session?.user) {
      const heroInput = document.querySelector('textarea')
      if (heroInput) {
        heroInput.scrollIntoView({ behavior: 'smooth', block: 'center' })
        setTimeout(() => heroInput.focus(), 400)
      } else {
        navigate('/projects')
      }
    } else {
      navigate('/auth/signin')
    }
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const ctx = gsap.context(() => {
      gsap.from('[data-cta-reveal]', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#07080b] text-[#f5f3ee] overflow-hidden border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 buildo-arch-grid-dark opacity-70 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto">
        <div className="relative rounded-3xl border border-white/15 bg-[#0b0d13] px-6 py-14 sm:px-14 sm:py-20 text-center flex flex-col items-center gap-6 shadow-2xl">
          <span
            aria-hidden="true"
            className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#ecd08b]/50"
          />
          <span
            aria-hidden="true"
            className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#ecd08b]/50"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#ecd08b]/50"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#ecd08b]/50"
          />

          <div
            data-cta-reveal
            className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/15 rounded-full px-4 py-1.5 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#ecd08b]"
          >
            <SparklesIcon className="size-3.5" />
            <span>Start Building with Free Credits</span>
          </div>

          <h2
            data-cta-reveal
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.08] text-[#f5f3ee] max-w-3xl"
          >
            What should we{' '}
            <span className="font-serif-italic font-normal text-[#ecd08b]">
              build today?
            </span>
          </h2>

          <p
            data-cta-reveal
            className="text-sm sm:text-base text-gray-200 max-w-lg leading-relaxed"
          >
            Start with free signup credits, edit in the live studio, and publish
            your website to a clean public URL when it is ready.
          </p>

          <div
            data-cta-reveal
            className="flex flex-wrap items-center justify-center gap-5 pt-2"
          >
            <button
              type="button"
              onClick={handleAction}
              className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] bg-[#f5f3ee] hover:bg-[#ecd08b] active:translate-y-px text-[#07080b] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080b]"
            >
              <span>Try Buildo for free</span>
              <ArrowRightIcon className="size-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <Link
              to="/community"
              className="buildo-link-underline min-h-[44px] text-xs sm:text-sm font-mono-tech uppercase tracking-[0.16em] text-gray-200 hover:text-[#ecd08b] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
            >
              Explore Community →
            </Link>

            <Link
              to="/pricing"
              className="buildo-link-underline min-h-[44px] text-xs sm:text-sm font-mono-tech uppercase tracking-[0.16em] text-gray-200 hover:text-[#ecd08b] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
            >
              View Credit Plans →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
