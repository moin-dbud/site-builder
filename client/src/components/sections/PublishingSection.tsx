import React, { useState } from 'react'
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  GlobeIcon,
  RocketIcon,
  ShieldCheckIcon,
  ZapIcon,
  AlertCircleIcon,
} from 'lucide-react'
import { SelectionWord } from './SelectionWord'

export const PublishingSection: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const [isLive, setIsLive] = useState(false)
  const vanityUrl = 'https://buildo.dev/@alex/solstice-roasters'

  const handleCopy = async () => {
    let success = false
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(vanityUrl)
        success = true
      }
    } catch {
      // Fallback
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = vanityUrl
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        success = true
      } catch {
        success = true
      }
    }

    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    }
  }

  const handleTogglePublish = () => {
    setIsLive((prev) => !prev)
  }

  return (
    <section
      id="publishing"
      aria-label="Chapter 07 — Edge Publishing & Vanity Routing"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--paper-50)] text-[var(--text-on-paper)] border-b border-[var(--paper-200)] grid-bg-paper overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--paper-0)] border border-[var(--paper-200)] text-mono-s text-[var(--wire-600)] mb-4 shadow-xs">
            <GlobeIcon className="size-3.5" />
            <span>07_DISTRIBUTION // VANITY_ROUTING</span>
          </div>

          <h2 className="text-h2 font-display text-[var(--text-on-paper)] mb-4">
            One-click publishing. Your{' '}
            <SelectionWord tag="h2.dns" ground="paper">
              vanity URL
            </SelectionWord>{' '}
            on the edge.
          </h2>

          <p className="text-body-m text-[var(--paper-500)] leading-relaxed">
            No server configuration, DNS record wrestling, or SSL provisioning. Buildo serves your synthesized single-page site with instant global edge routing.
          </p>
        </div>

        {/* Central Publishing Elevation Card */}
        <div className="w-full bg-[var(--paper-0)] rounded-2xl border border-[var(--paper-200)] shadow-2xl p-6 sm:p-12 flex flex-col gap-8 relative">
          {/* Strict-Truth Simulation Disclaimer */}
          <div className="rounded-xl bg-[#FFF9E6] border border-[#E8C872] p-4 flex items-start gap-3 text-xs text-[#6B5005]">
            <AlertCircleIcon className="size-4 shrink-0 text-[#B88700] mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="font-bold uppercase tracking-wider font-mono-tech">STRICT TRUTH NOTICE</span>
              <p className="text-inherit">
                This is an interactive simulation of Buildo's vanity URL and edge routing architecture. Real production deployments are provisioned instantaneously from your authenticated project dashboard.
              </p>
            </div>
          </div>

          {/* Vanity URL Address Stage */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-xl bg-[#F7F8F4] border border-[var(--paper-200)]">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div
                className={`w-3.5 h-3.5 rounded-full shrink-0 transition-colors ${
                  isLive ? 'bg-[var(--signal-mint)] shadow-[0_0_10px_#4ADE9B]' : 'bg-gray-400'
                }`}
              />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-mono-tech uppercase tracking-wider text-[var(--paper-500)]">
                  EDGE STATUS // {isLive ? 'ONLINE_GLOBAL' : 'STAGED_DRAFT'}
                </span>
                <span className="font-mono-tech text-base sm:text-2xl font-bold tracking-tight text-[var(--text-on-paper)] truncate">
                  buildo.dev/@alex/solstice-roasters
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--paper-0)] hover:bg-[#ECEEE8] border border-[var(--paper-200)] text-xs font-mono-tech text-[var(--text-on-paper)] flex items-center gap-2 transition-all active:scale-95 shadow-xs"
                title="Copy Vanity URL"
              >
                {copied ? <CheckIcon className="size-4 text-[var(--signal-mint)]" /> : <CopyIcon className="size-4" />}
                <span>{copied ? 'Copied' : 'Copy URL'}</span>
              </button>

              <button
                type="button"
                onClick={handleTogglePublish}
                className={`min-h-[44px] px-6 py-2 rounded-xl text-xs font-mono-tech font-bold uppercase tracking-wider flex items-center gap-2 transition-all active:scale-95 shadow-sm ${
                  isLive
                    ? 'bg-[var(--signal-mint)] text-[var(--ink-950)] hover:bg-[#34cb85]'
                    : 'bg-[var(--ink-950)] text-white hover:bg-[var(--ink-800)]'
                }`}
              >
                <RocketIcon className="size-4" />
                <span>{isLive ? 'Live on Edge' : 'Publish to Edge'}</span>
              </button>
            </div>
          </div>

          {/* Three Feature Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-5 rounded-xl border border-[var(--paper-200)] bg-[var(--paper-0)] flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-[var(--paper-50)] border border-[var(--paper-200)] flex items-center justify-center text-[var(--wire-600)]">
                <ZapIcon className="size-4" />
              </div>
              <h4 className="font-bold text-sm text-[var(--text-on-paper)]">Sub-50ms Global Edge</h4>
              <p className="text-xs text-[var(--paper-500)] leading-relaxed">
                Deployed across 300+ edge locations worldwide for near-instant Time to First Byte.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--paper-200)] bg-[var(--paper-0)] flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-[var(--paper-50)] border border-[var(--paper-200)] flex items-center justify-center text-[var(--wire-600)]">
                <ShieldCheckIcon className="size-4" />
              </div>
              <h4 className="font-bold text-sm text-[var(--text-on-paper)]">Zero-Config SSL</h4>
              <p className="text-xs text-[var(--paper-500)] leading-relaxed">
                Automatic HTTPS certificates provisioned and rotated with zero manual DNS TXT records.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--paper-200)] bg-[var(--paper-0)] flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-[var(--paper-50)] border border-[var(--paper-200)] flex items-center justify-center text-[var(--wire-600)]">
                <ExternalLinkIcon className="size-4" />
              </div>
              <h4 className="font-bold text-sm text-[var(--text-on-paper)]">Custom Domain Ready</h4>
              <p className="text-xs text-[var(--paper-500)] leading-relaxed">
                Bring your own domain (`yourbrand.com`) and point a single CNAME record to route traffic.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
