import { useState } from 'react';
import type { NavSection } from '../types';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onRequestAccess: () => void;
  onOpenAccessKeyModal: () => void;
  onOpenInfo: (articleId: string) => void;
}

const REGIONS = ['Global (EN)', 'North America (EN)', 'Europe (EN/DE)', 'LATAM (ES)'];

export function Footer({
  onNavigate,
  onRequestAccess,
  onOpenAccessKeyModal,
  onOpenInfo,
}: FooterProps) {
  const [regionIdx, setRegionIdx] = useState(0);

  return (
    <footer
      className="relative z-30 w-full max-w-6xl mx-auto mt-6 rounded-[32px] overflow-hidden border border-frosted-border shadow-glass-elevated bg-[#f1fcf7] text-[#10221b]"
      data-purpose="rich-footer"
    >
      {/* Botanical Mountain & Pine SVG Horizon */}
      <div className="relative w-full h-44 sm:h-52 overflow-hidden bg-gradient-to-b from-[#e0ede5] via-[#ebf6f1] to-[#f1fcf7] flex items-end justify-center">
        <svg
          className="w-full h-full object-cover pointer-events-none opacity-85"
          preserveAspectRatio="none"
          viewBox="0 0 1200 240"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d8ebde" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#f1fcf7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="mountainGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#709382" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#16382C" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="mountainGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2e5b47" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0b3d2e" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="ridgeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b3d2e" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#072b20" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="1200" height="240" fill="url(#skyGlow)" />
          <path
            d="M 0 120 Q 140 40 280 85 T 620 60 T 940 95 T 1200 50 L 1200 240 L 0 240 Z"
            fill="url(#mountainGrad1)"
          />
          <path
            d="M 0 145 Q 180 80 340 120 T 720 90 T 1020 135 T 1200 100 L 1200 240 L 0 240 Z"
            fill="url(#mountainGrad2)"
          />
          <path
            d="M 0 175 Q 130 145 270 160 T 560 135 T 860 155 T 1080 130 T 1200 145 L 1200 240 L 0 240 Z"
            fill="url(#ridgeGrad)"
            opacity="0.22"
          />
          <g opacity="0.45" fill="#0b3d2e">
            <polygon points="180,185 186,160 192,185" />
            <polygon points="205,190 210,165 215,190" />
            <polygon points="320,180 326,150 332,180" />
            <polygon points="340,185 345,158 350,185" />
            <polygon points="760,175 766,148 772,175" />
            <polygon points="780,180 785,155 790,180" />
            <polygon points="910,175 916,145 922,175" />
          </g>
          <g transform="translate(980, 75) scale(0.95)" opacity="0.55">
            <path
              d="M 140 95 C 138 85, 142 75, 145 60 C 130 62, 120 48, 135 35 C 145 25, 160 20, 175 30 C 190 18, 205 28, 200 42 C 215 50, 205 68, 192 70 C 195 85, 185 95, 178 95 C 170 95, 165 80, 160 95 Z"
              fill="#0b3d2e"
            />
            <rect x="162" y="85" width="8" height="35" fill="#072b20" />
          </g>
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f1fcf7] to-transparent pointer-events-none" />
      </div>

      {/* Streamlined Footer Link Matrix */}
      <div className="px-6 sm:px-10 lg:px-14 pb-12 pt-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[#c0c9c3]/70 border-b border-[#c0c9c3]/60 pb-10">
          {/* Column 1: Platform */}
          <div className="lg:pr-8">
            <span className="block text-xs font-sans uppercase tracking-widest text-[#0B3B2D] font-semibold mb-4">
              Platform
            </span>
            <ul className="space-y-2.5 text-xs text-[#245a44]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('how-it-works')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('detection')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Evaluation Lab
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('integrations')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Batch Integrations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('deployments')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Deployments
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Enterprise & Government */}
          <div className="lg:px-8">
            <span className="block text-xs font-sans uppercase tracking-widest text-[#0B3B2D] font-semibold mb-4">
              Enterprise &amp; Government
            </span>
            <ul className="space-y-2.5 text-xs text-[#245a44]">
              <li>
                <button
                  type="button"
                  onClick={onOpenAccessKeyModal}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Test with Access Key
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onRequestAccess}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Request Access
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('api-docs')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Batch Upload API
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Governance & Trust */}
          <div className="lg:pl-8">
            <span className="block text-xs font-sans uppercase tracking-widest text-[#0B3B2D] font-semibold mb-4">
              Governance &amp; Trust
            </span>
            <ul className="space-y-2.5 text-xs text-[#245a44]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('responsible-ai')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Responsible AI
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('human-loop')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Human-in-the-Loop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('cjis')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  CJIS &amp; Security
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('custody')}
                  className="hover:text-[#0B3B2D] transition-colors font-normal text-left"
                >
                  Chain of Custody
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4a6358]">
          <div className="text-center sm:text-left">
            <span className="font-medium text-[#0B3B2D]">© 2026 MotoGuard Inc.</span>
            <span className="ml-2 font-normal text-[#245a44]">
              Automated video evaluation for motorcycle helmet compliance and overloading prevention.
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-[11px]">
            <button
              type="button"
              onClick={() => onOpenInfo('privacy')}
              className="hover:text-[#0B3B2D] transition-colors font-normal"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('terms')}
              className="hover:text-[#0B3B2D] transition-colors font-normal"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setRegionIdx((prev) => (prev + 1) % REGIONS.length)}
              title="Switch region language label"
              className="inline-flex items-center space-x-1 text-[#0B3B2D] bg-[#ebf6f1] hover:bg-kiwi-green/50 px-2.5 py-1 rounded-full border border-[#d2e3d6] transition-colors whitespace-nowrap"
            >
              <svg
                className="w-3 h-3 text-[#0B3B2D]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span className="font-medium">{REGIONS[regionIdx]}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
