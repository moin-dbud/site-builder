import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '@/assets/assets'

export const HomeFooter: React.FC = () => {
  return (
    <footer className="w-full bg-[var(--ink-950)] text-[var(--text-on-ink)] pt-16 sm:pt-24 pb-12 overflow-hidden border-t border-[var(--ink-800)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 pb-16 border-b border-[var(--ink-800)]">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={assets.logo}
                alt="Buildo Logo"
                className="h-8 w-auto drop-shadow-md"
              />
              <span className="text-xl font-bold tracking-[0.08em] text-[var(--text-on-ink)] font-mono-tech">
                BUILDO
              </span>
            </div>

            <p className="text-sm text-[var(--ink-400)] max-w-sm leading-relaxed">
              The AI website creation atelier and visual studio. Transforming natural language intent into publication-grade websites with architectural precision.
            </p>

            <div className="pt-2">
              <a
                href="#hero"
                className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[var(--wire-400)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wire-400)] rounded"
              >
                Back to Command Atelier ↑
              </a>
            </div>
          </div>

          {/* Product Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-mono-tech font-semibold tracking-[0.18em] uppercase text-[var(--wire-400)]">
              Product
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300 font-medium">
              <li>
                <Link
                  to="/pricing"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wire-400)] rounded"
                >
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <Link
                  to="/docs"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wire-400)] rounded"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  to="/community"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wire-400)] rounded"
                >
                  Community Builds
                </Link>
              </li>
            </ul>
          </div>

          {/* Architectural Atelier Systems */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-mono-tech font-semibold tracking-[0.18em] uppercase text-[var(--wire-400)]">
              Design Systems
            </h4>
            <ul className="space-y-2 text-xs text-[var(--ink-400)] font-mono-tech">
              <li>01 · Modern Minimal (Inter)</li>
              <li>02 · Bold Editorial (Playfair)</li>
              <li>03 · Warm Organic (Fraunces)</li>
              <li>04 · Dark Tech / SaaS (Mono)</li>
              <li>05 · Playful Vibrant (Baloo)</li>
              <li>06 · Luxury Elegant (Cormorant)</li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-mono-tech font-semibold tracking-[0.18em] uppercase text-[var(--wire-400)]">
              Company
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300 font-medium">
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wire-400)] rounded"
                >
                  Contact & Support
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wire-400)] rounded"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wire-400)] rounded"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Colophon Meta Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--ink-400)] gap-4 font-mono-tech">
          <p>© 2026 Buildo Atelier Inc. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--volt-400)]" />
            <span>Buildo v2.4 · All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default HomeFooter
