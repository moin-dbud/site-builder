import { useState, useEffect } from 'react'
import { HeroSection } from '@/components/sections/HeroSection'
import { DescribeSection, DESCRIBE_SAMPLES, type DescribeSample } from '@/components/sections/DescribeSection'
import { SynthesizeSection } from '@/components/sections/SynthesizeSection'
import { LiveWebsiteSection } from '@/components/sections/LiveWebsiteSection'
import { SixIdentitiesSection } from '@/components/sections/SixIdentitiesSection'
import { InspectEditSection } from '@/components/sections/InspectEditSection'
import { VersionHistorySection } from '@/components/sections/VersionHistorySection'
import { PublishingSection } from '@/components/sections/PublishingSection'
import { CTASection } from '@/components/sections/CTASection'
import HomeFooter from '@/components/sections/HomeFooter'
import { BUILD_MODES, PROMPT_EXAMPLES } from '@/components/sections/homeData'
import '@/components/sections/home.css'

const Home = () => {
  const [input, setInput] = useState('')
  const [selectedMode, setSelectedMode] = useState<string | null>(null)
  const [activeSample, setActiveSample] = useState<DescribeSample>(DESCRIBE_SAMPLES[0])

  // Typewriter effect state for hero placeholder
  const [currentExampleIndex, setCurrentExampleIndex] = useState(0)
  const [placeholderText, setPlaceholderText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Force scroll restoration to manual and scroll to top on mount
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  // Typewriter effect logic
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) {
      setPlaceholderText(
        "Describe your website or select a curated preset (e.g. 'Artisan cafe with seasonal menu, studio hours, and table bookings')...",
      )
      return
    }

    if (input.trim().length > 0) {
      setPlaceholderText(
        "Describe your website or select a curated preset (e.g. 'Artisan cafe with seasonal menu, studio hours, and table bookings')...",
      )
      return
    }

    const targetText = PROMPT_EXAMPLES[currentExampleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && placeholderText === targetText) {
      timeout = setTimeout(() => setIsDeleting(true), 2400)
    } else if (isDeleting && placeholderText === '') {
      setIsDeleting(false)
      setCurrentExampleIndex((prev) => (prev + 1) % PROMPT_EXAMPLES.length)
    } else {
      const speed = isDeleting ? 25 : 55
      timeout = setTimeout(() => {
        setPlaceholderText((prev) =>
          isDeleting
            ? targetText.substring(0, prev.length - 1)
            : targetText.substring(0, prev.length + 1),
        )
      }, speed)
    }

    return () => clearTimeout(timeout)
  }, [placeholderText, isDeleting, currentExampleIndex, input])

  const handleSelectMode = (mode: (typeof BUILD_MODES)[0]) => {
    setSelectedMode(mode.id)
    setInput(mode.template)
  }

  const handleSelectSample = (sample: DescribeSample) => {
    setActiveSample(sample)
    setInput(sample.prompt)
  }

  return (
    <div className="buildo-home w-full flex flex-col min-h-screen relative overflow-x-hidden bg-[var(--ink-950)] text-[var(--text-on-ink)]">
      <main className="flex-1 flex flex-col">
        {/* CHAPTER 00: HERO (Ink Ground) */}
        <HeroSection
          input={input}
          setInput={setInput}
          selectedMode={selectedMode}
          placeholderText={placeholderText}
          handleSelectMode={handleSelectMode}
        />

        {/* CHAPTER 01: DESCRIBE (Ink Ground) */}
        <DescribeSection
          activeSampleId={activeSample.id}
          onSelectSample={handleSelectSample}
        />

        {/* CHAPTER 02: SYNTHESIZE (Ink Ground) */}
        <SynthesizeSection activeSample={activeSample} />

        {/* CHAPTER 03: LIVE WEBSITE (Paper Ground) */}
        <LiveWebsiteSection activeSample={activeSample} />

        {/* CHAPTER 04: SIX IDENTITIES (Paper Ground) */}
        <SixIdentitiesSection />

        {/* CHAPTER 05: INSPECT & EDIT (Ink Ground) */}
        <InspectEditSection />

        {/* CHAPTER 06: VERSION HISTORY (Ink Ground) */}
        <VersionHistorySection />

        {/* CHAPTER 07: PUBLISH (Paper Ground) */}
        <PublishingSection />

        {/* CHAPTER 08: FINAL CTA & WORDMARK (Ink Ground) */}
        <CTASection />
      </main>

      {/* Colophon & Navigation Footer (Ink Ground) */}
      <HomeFooter />
    </div>
  )
}

export default Home
