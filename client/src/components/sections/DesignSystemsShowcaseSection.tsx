import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PaletteIcon } from 'lucide-react'
import { AUTHENTIC_DESIGN_SYSTEMS } from './homeData'

gsap.registerPlugin(ScrollTrigger)

export const DesignSystemsShowcaseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeSystemId, setActiveSystemId] = useState<string>('warm-organic')

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const ctx = gsap.context(() => {
      gsap.from('[data-ds-reveal]', {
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

  const currentSystem =
    AUTHENTIC_DESIGN_SYSTEMS.find((ds) => ds.id === activeSystemId) ||
    AUTHENTIC_DESIGN_SYSTEMS[0]

  return (
    <section
      ref={sectionRef}
      id="design-systems"
      aria-label="Curated Design Systems Catalog"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#fbf9f5] text-[#121316] border-b border-[#e6e0d4] overflow-hidden"
    >
      {/* Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 buildo-arch-grid-light opacity-60 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div
            data-ds-reveal
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#d2cabb] bg-[#f4efe6] text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#8e6522] mb-4"
          >
            <PaletteIcon className="size-3.5" />
            <span>Curated Design Systems</span>
          </div>

          <h2
            data-ds-reveal
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.12] text-[#121316] mb-4"
          >
            Six distinct aesthetic identities,{' '}
            <span className="font-serif-italic font-normal text-[#8e6522]">
              zero cookie-cutter templates.
            </span>
          </h2>

          <p
            data-ds-reveal
            className="text-base sm:text-lg text-[#5e6472] leading-relaxed"
          >
            Every website generated in Buildo locks into a dedicated, cohesive design system with carefully balanced typography, calibrated color roles, and purpose-driven spacing.
          </p>
        </div>

        {/* 6-System Interactive Tab Cards */}
        <div data-ds-reveal className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {AUTHENTIC_DESIGN_SYSTEMS.map((sys) => {
            const isActive = activeSystemId === sys.id

            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => setActiveSystemId(sys.id)}
                className={`min-h-[44px] p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 ${
                  isActive
                    ? 'border-[#8e6522] bg-[#ffffff] shadow-md ring-1 ring-[#8e6522]/30'
                    : 'border-[#e6e0d4] bg-[#f5f2eb]/70 hover:bg-[#ffffff] hover:border-[#d2cabb]'
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8e6522]`}
                aria-pressed={isActive}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10 inline-block"
                    style={{ backgroundColor: sys.secondaryHex }}
                  />
                  <span className="text-[10px] font-mono-tech text-[#5e6472]">
                    ID: {sys.id.split('-')[0]}
                  </span>
                </div>
                <span className="font-bold text-xs text-[#121316] truncate w-full">
                  {sys.name}
                </span>
                <span className="text-[10px] font-mono-tech text-[#5e6472] truncate w-full mt-0.5">
                  {sys.headingFont}
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected System In-Depth Specimen Card */}
        <div
          data-ds-reveal
          className="w-full rounded-2xl border border-[#d2cabb] bg-[#ffffff] p-6 sm:p-10 shadow-xl relative overflow-hidden"
        >
          {/* Architectural Registration Corner Marks */}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Design Tokens & System Parameters */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <span className="text-xs font-mono-tech text-[#8e6522] font-semibold uppercase tracking-wider">
                  System Architecture · {currentSystem.id}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#121316] mt-1">
                  {currentSystem.name}
                </h3>
                <p className="text-sm text-[#5e6472] mt-2 leading-relaxed">
                  {currentSystem.tagline}
                </p>
              </div>

              {/* Color Swatch Tokens */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono-tech uppercase text-[#5e6472]">
                  Semantic Color Tokens:
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 p-2 rounded-lg border border-[#e6e0d4] bg-[#fbf9f5]">
                    <span
                      className="w-4 h-4 rounded border border-black/10 inline-block"
                      style={{ backgroundColor: currentSystem.primaryHex }}
                    />
                    <span className="text-[11px] font-mono-tech text-[#121316]">
                      {currentSystem.primaryHex}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 p-2 rounded-lg border border-[#e6e0d4] bg-[#fbf9f5]">
                    <span
                      className="w-4 h-4 rounded border border-black/10 inline-block"
                      style={{ backgroundColor: currentSystem.secondaryHex }}
                    />
                    <span className="text-[11px] font-mono-tech text-[#121316]">
                      {currentSystem.secondaryHex}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 p-2 rounded-lg border border-[#e6e0d4] bg-[#fbf9f5]">
                    <span
                      className="w-4 h-4 rounded border border-black/10 inline-block"
                      style={{ backgroundColor: currentSystem.bgHex }}
                    />
                    <span className="text-[11px] font-mono-tech text-[#121316]">
                      {currentSystem.bgHex}
                    </span>
                  </div>
                </div>
              </div>

              {/* Typography Roles */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#e6e0d4]">
                <div>
                  <span className="text-[11px] font-mono-tech uppercase text-[#5e6472]">
                    Heading Typography
                  </span>
                  <p className="text-sm font-bold text-[#121316] mt-0.5">
                    {currentSystem.headingFont}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-mono-tech uppercase text-[#5e6472]">
                    Body Typography
                  </span>
                  <p className="text-sm font-bold text-[#121316] mt-0.5">
                    {currentSystem.bodyFont}
                  </p>
                </div>
              </div>

              {/* Keyword Trigger Matchers */}
              <div className="pt-2 border-t border-[#e6e0d4]">
                <span className="text-[11px] font-mono-tech uppercase text-[#5e6472] mb-2 block">
                  Automated Trigger Keywords:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentSystem.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded text-[10px] font-mono-tech bg-[#f4efe6] text-[#8e6522] border border-[#d2cabb]"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Specimen Preview Surface */}
            <div className="lg:col-span-7">
              <div
                className="rounded-2xl p-8 sm:p-12 border shadow-lg flex flex-col justify-between min-h-[360px] transition-all duration-300"
                style={{
                  backgroundColor: currentSystem.bgHex,
                  color: currentSystem.textHex,
                  borderColor: currentSystem.secondaryHex + '33',
                }}
              >
                <div>
                  <span
                    className="text-xs font-mono-tech uppercase tracking-widest inline-block mb-3"
                    style={{ color: currentSystem.secondaryHex }}
                  >
                    Specimen Card · {currentSystem.name}
                  </span>
                  <h4
                    className="text-2xl sm:text-4xl font-bold tracking-tight leading-snug"
                    style={{
                      fontFamily:
                        currentSystem.headingFont === 'Playfair Display'
                          ? "'Playfair Display', serif"
                          : currentSystem.headingFont === 'Fraunces'
                          ? "'Fraunces', serif"
                          : currentSystem.headingFont === 'Cormorant Garamond'
                          ? "'Cormorant Garamond', serif"
                          : "'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    {currentSystem.sampleHeading}
                  </h4>
                  <p className="mt-4 text-sm sm:text-base opacity-80 max-w-lg leading-relaxed">
                    {currentSystem.sampleSubtext}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-current/10 mt-8">
                  <span className="text-xs font-mono-tech opacity-60">
                    Radius Rule: {currentSystem.radius}
                  </span>
                  <button
                    type="button"
                    className="px-4 py-2 rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95"
                    style={{
                      backgroundColor: currentSystem.secondaryHex,
                      color:
                        currentSystem.id === 'bold-editorial' ||
                        currentSystem.id === 'modern-minimal' ||
                        currentSystem.id === 'warm-organic'
                          ? '#ffffff'
                          : '#121316',
                    }}
                  >
                    Explore System
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
