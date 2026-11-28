import React from 'react'
import { Link } from 'react-router-dom'

export const HomeFooter: React.FC = () => {
  return (
    <footer className="w-full bg-[#07080b] text-[#f5f3ee] pt-14 sm:pt-20 pb-4 overflow-hidden border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="text-xl font-bold tracking-[0.12em] text-[#f5f3ee] font-mono-tech">
                BUILDO
              </span>
            </div>

            <p className="text-sm text-gray-300 max-w-sm leading-relaxed">
              Build beautiful, responsive websites at the speed of thought.
            </p>

            <a
              href="#buildo-top"
              className="buildo-link-underline min-h-[44px] text-xs font-mono-tech uppercase tracking-[0.16em] text-[#ecd08b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
            >
              Back to Prompt Atelier ↑
            </a>
          </div>

          {/* Product Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-mono-tech font-semibold tracking-[0.18em] uppercase text-[#ecd08b]">
              Product
            </h4>
            <ul className="space-y-1 text-sm text-gray-300 font-medium">
              <li>
                <Link
                  to="/pricing"
                  className="buildo-link-underline min-h-[44px] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/docs"
                  className="buildo-link-underline min-h-[44px] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
                >
                  Docs
                </Link>
              </li>
              <li>
                <Link
                  to="/community"
                  className="buildo-link-underline min-h-[44px] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
                >
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-mono-tech font-semibold tracking-[0.18em] uppercase text-[#ecd08b]">
              Company
            </h4>
            <ul className="space-y-1 text-sm text-gray-300 font-medium">
              <li>
                <Link
                  to="/contact"
                  className="buildo-link-underline min-h-[44px] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="buildo-link-underline min-h-[44px] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="buildo-link-underline min-h-[44px] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ecd08b] rounded"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Meta Row */}
        <div className="w-full border-t border-white/10 pt-6 pb-2">
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-3 font-mono-tech">
            <p>© 2026 Buildo. All rights reserved.</p>
            <p>Designed and built by Buildo.</p>
          </div>
        </div>

        {/* Architectural Display Wordmark */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden leading-none select-none pointer-events-none pt-5 sm:pt-8"
        >
          <span className="block text-[18vw] sm:text-[18.5vw] font-black tracking-tighter text-center leading-[0.76] uppercase bg-gradient-to-b from-[#ecd08b]/22 via-[#7ec2f2]/10 to-transparent bg-clip-text text-transparent">
            BUILDO
          </span>
        </div>
      </div>
    </footer>
  )
}

export default HomeFooter
