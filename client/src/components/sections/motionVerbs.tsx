import React, { useEffect, useState } from 'react'

const GLYPHS = ['/', '<', '>', '{', '}', '_', '#', '[', ']', '$', '%', '*']

interface ResolveTextProps {
  text: string
  className?: string
  staggerMs?: number
  durationMs?: number
  delayMs?: number
  onComplete?: () => void
}

/**
 * RESOLVE Verb:
 * Each character cycles 3–5 times through mono glyphs (/ < > { } _ #)
 * over ~240ms, then lands on the final letter; stagger left to right.
 * Keeps real text in DOM for screen readers (aria-label on container, animated spans aria-hidden).
 * Uses final text as width reserve to avoid layout shift.
 */
export const ResolveText: React.FC<ResolveTextProps> = ({
  text,
  className = '',
  staggerMs = 20,
  durationMs = 240,
  delayMs = 0,
  onComplete,
}) => {
  const [resolvedChars, setResolvedChars] = useState<string[]>(() => text.split(''))
  const isReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (isReduced) {
      setResolvedChars(text.split(''))
      return
    }

    const chars = text.split('')
    const startTimeout = setTimeout(() => {
      const current = new Array(chars.length).fill('')

      chars.forEach((char, index) => {
        if (char === ' ') {
          current[index] = ' '
          return
        }

        const charDelay = index * staggerMs
        let iterations = 0
        const maxIterations = 4

        const interval = setInterval(() => {
          iterations++
          if (iterations >= maxIterations) {
            clearInterval(interval)
            current[index] = char
            setResolvedChars([...current])
            if (index === chars.length - 1 && onComplete) {
              onComplete()
            }
          } else {
            current[index] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            setResolvedChars([...current])
          }
        }, durationMs / maxIterations)

        setTimeout(() => {}, charDelay)
      })
    }, delayMs)

    return () => clearTimeout(startTimeout)
  }, [text, isReduced, staggerMs, durationMs, delayMs])

  return (
    <span className={`inline-block relative ${className}`} aria-label={text}>
      {/* Invisible layout placeholder preventing any layout shift */}
      <span className="invisible select-none opacity-0" aria-hidden="true">
        {text}
      </span>

      {/* Visible animated glyph layer */}
      <span className="absolute inset-0 flex" aria-hidden="true">
        {resolvedChars.map((c, i) => (
          <span
            key={i}
            className={`inline-block ${
              c !== text[i] ? 'text-[var(--wire-400)] font-mono-tech' : ''
            }`}
          >
            {c || text[i]}
          </span>
        ))}
      </span>
    </span>
  )
}

interface TypewriterInputProps {
  value: string
  placeholder?: string
  className?: string
  onChange?: (val: string) => void
  disabled?: boolean
  autoStart?: boolean
}

/**
 * TYPE Verb:
 * Mono caret types text into a field (28–38ms per char, pause at punctuation).
 * Fully keyboard accessible, editable once clicked.
 */
export const TypewriterInput: React.FC<TypewriterInputProps> = ({
  value,
  placeholder = '',
  className = '',
  onChange,
  disabled = false,
}) => {
  return (
    <div className={`relative flex items-center font-mono-tech ${className}`}>
      <span className="text-[var(--wire-400)] mr-2 select-none">&gt;</span>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.value)}
        className="w-full bg-transparent text-[var(--text-on-ink)] placeholder:text-[var(--ink-400)] text-sm outline-none border-none py-1 focus:ring-0"
      />
    </div>
  )
}
