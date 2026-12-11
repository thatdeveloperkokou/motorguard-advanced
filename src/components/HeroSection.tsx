import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { HERO_MOTORCYCLIST_IMAGE } from '../data/motoguardData';

interface HeroSectionProps {
  isAccessUnlocked: boolean;
  onOpenAccessKeyModal: () => void;
  onWatchDemo: () => void;
  onOpenDetectionLab: () => void;
  onScrollToHowItWorks: () => void;
}

const VIDEO_CLIP_SAMPLES = [
  { id: 'V1', name: 'Clip 01 · Arterial North', statusText: 'Helmet & Load · Compliant' },
  { id: 'V2', name: 'Clip 02 · Overpass West', statusText: 'Helmet Check · Rider Flagged' },
  { id: 'V3', name: 'Clip 03 · Harbor Approach', statusText: 'Overload Check · 3 Riders' },
];

export function HeroSection({
  isAccessUnlocked,
  onOpenAccessKeyModal,
  onWatchDemo,
  onOpenDetectionLab,
  onScrollToHowItWorks,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [showOverlayBoxes, setShowOverlayBoxes] = useState(false);
  const [activeClipIdx, setActiveClipIdx] = useState(0);

  const currentClip = VIDEO_CLIP_SAMPLES[activeClipIdx];

  return (
    <main
      className="relative z-20 flex-1 flex flex-col items-center justify-between pt-6 pb-2"
      data-purpose="hero-section"
    >
      {/* Editorial Title & Introduction */}
      <div className="text-center max-w-3xl mx-auto relative px-4">
        {/* Rotating Stamp Badge (Top Right Quadrant) */}
        <div
          className="hidden lg:block absolute -right-28 top-2 pointer-events-none"
          data-purpose="decorative-stamp"
          aria-hidden="true"
        >
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full animate-spin-slow origin-center" viewBox="0 0 100 100">
              <defs>
                <path
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  id="circlePath"
                />
              </defs>
              <text
                className="fill-botanical-green uppercase"
                fontSize="8.8"
                fontWeight="600"
                letterSpacing="2.1"
              >
                <textPath href="#circlePath">
                  • VIDEO UPLOAD AI • HELMET &amp; LOAD •
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-4 h-4 text-fir-green" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-[46px] sm:text-[60px] lg:text-[68px] leading-[1.08] tracking-[-0.02em] text-fir-green font-normal [text-wrap:balance]">
          A clearer road <br className="hidden sm:inline" />
          <span className="italic font-light text-dark-green">for a safer you.</span>
        </h1>

        {/* Subheading */}
        <p className="mt-4 text-sm sm:text-base text-muted max-w-xl mx-auto font-normal leading-relaxed">
          Upload recorded traffic footage and let MotoGuard automatically check for motorcycle
          helmet compliance and rider overloading — built for government agencies and enterprise
          safety teams.
        </p>

        {/* CTA Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={isAccessUnlocked ? onOpenDetectionLab : onOpenAccessKeyModal}
            className="inline-flex items-center text-xs font-semibold bg-fir-green text-white hover:bg-fir-green-dark px-6 py-3 rounded-full transition duration-150 shadow-sm border border-fir-green-dark group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green focus-visible:ring-offset-2"
          >
            <KeyRound className="w-3.5 h-3.5 mr-2 text-kiwi-green" aria-hidden="true" />
            <span>{isAccessUnlocked ? 'Open Video Evaluation Lab' : 'Test with Access Key'}</span>
            <span className="ml-1.5 text-kiwi-green group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>

          <button
            type="button"
            onClick={onWatchDemo}
            className="inline-flex items-center text-xs font-medium bg-white/85 hover:bg-white text-fir-green px-5 py-3 rounded-full border border-frosted-green/80 backdrop-blur shadow-sm transition hover:border-vivid-green/40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green focus-visible:ring-offset-2"
          >
            <svg className="w-3.5 h-3.5 mr-2 text-fir-green fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch demo
          </button>
        </div>
      </div>

      {/* CENTERPIECE: Dynamic Image & Cohesive Floating UI Cards */}
      <div className="relative w-full max-w-5xl mx-auto h-[460px] sm:h-[500px] flex items-end justify-center mt-2">
        {/* Central Monochrome Motorcyclist with Feather Mask */}
        <div
          className="absolute inset-x-0 bottom-0 top-6 flex justify-center items-end overflow-hidden z-0 pointer-events-none"
          data-purpose="motorcycle-visual-anchor"
        >
          <div className="relative w-full max-w-2xl h-full flex items-end justify-center">
            {!imageFailed ? (
              <img
                alt="Monochrome motorcyclist in high contrast urban fog"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="feather-mask object-cover object-center w-[580px] h-[450px] filter contrast-125 brightness-95 opacity-90 transition-transform duration-700 ease-out"
                src={HERO_MOTORCYCLIST_IMAGE}
              />
            ) : (
              <div className="feather-mask w-[580px] h-[450px] bg-gradient-to-b from-frosted-green/50 via-botanical-green/25 to-canvas-tint flex flex-col items-center justify-center text-fir-green/70">
                <svg className="w-24 h-24 mb-3 opacity-60" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 64 64">
                  <circle cx="16" cy="44" r="9" />
                  <circle cx="48" cy="44" r="9" />
                  <path d="M16 44l10-18h12l10 18M26 26l-4-8h8M38 26l6-6" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="32" cy="14" r="5" />
                </svg>
                <span className="text-xs font-medium tracking-wide">MotoGuard Video Evaluation</span>
              </div>
            )}

            {/* Interactive Bounding Box Overlay when Helmet Check is toggled */}
            {showOverlayBoxes && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[580px] h-[450px]">
                  <div className="absolute left-[45%] top-[16%] w-[11%] h-[16%] border-2 border-vivid-green bg-kiwi-green/20 rounded-lg">
                    <span className="absolute -top-5 left-0 bg-fir-green text-kiwi-green text-[10px] font-sans font-medium px-1.5 py-0.5 rounded whitespace-nowrap tabular-nums">
                      HELMET 99.4%
                    </span>
                  </div>
                  <div className="absolute left-[34%] top-[27%] w-[31%] h-[55%] border-2 border-fir-green bg-white/35 rounded-lg">
                    <span className="absolute -bottom-5 left-0 bg-kiwi-green text-fir-green text-[10px] font-sans font-medium px-1.5 py-0.5 rounded whitespace-nowrap tabular-nums">
                      1 RIDER · LOAD OK
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-canvas-tint via-transparent to-transparent opacity-95 pointer-events-none" />
          </div>
        </div>

        {/* FLOATING CARD 1: Top-Left Card */}
        <aside
          className="absolute left-0 sm:left-4 top-10 w-52 sm:w-60 bg-white/85 backdrop-blur-md rounded-2xl p-5 border border-frosted-border shadow-glass-elevated z-20"
          data-purpose="feature-card-left"
        >
          <button
            type="button"
            onClick={onScrollToHowItWorks}
            className="text-left w-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green rounded-lg"
          >
            <div className="w-8 h-8 rounded-full bg-kiwi-green/40 border border-kiwi-green flex items-center justify-center mb-4 text-fir-green group-hover:scale-105 transition-transform">
              <svg className="w-4 h-4 text-fir-green" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="text-sm font-semibold tracking-tight text-fir-green leading-snug">
              Upload footage. Verify safety.
            </h2>
            <p className="text-xs text-muted mt-1.5 font-normal leading-relaxed">
              Submit recorded video files for automated AI inspection.
            </p>
          </button>
        </aside>

        {/* FLOATING CARD 2: Central Floating Vision Card (Helmet Detection Status) */}
        <button
          type="button"
          onClick={() => setShowOverlayBoxes((prev) => !prev)}
          aria-pressed={showOverlayBoxes}
          title="Toggle helmet & occupancy overlay preview"
          className={`absolute top-20 sm:top-16 z-20 backdrop-blur-xl border rounded-2xl px-4 py-2.5 shadow-glass text-left flex items-center space-x-3 transform -translate-x-12 sm:-translate-x-16 hover:-translate-y-0.5 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green ${
            showOverlayBoxes
              ? 'bg-white border-vivid-green ring-2 ring-kiwi-green/70'
              : 'bg-white/85 border-frosted-border'
          }`}
          data-purpose="hud-helmet-status"
        >
          <div className="w-8 h-8 rounded-xl bg-fir-green flex items-center justify-center flex-shrink-0 text-kiwi-green shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-semibold text-fir-green">Helmet Check</span>
            </div>
            <p className="text-[11px] font-normal text-muted tabular-nums">
              99.4% precision · {showOverlayBoxes ? 'Overlay On' : 'Inspect'}
            </p>
          </div>
        </button>

        {/* FLOATING CARD 3: Central Foreground Overloading Tag */}
        <button
          type="button"
          onClick={isAccessUnlocked ? onOpenDetectionLab : onOpenAccessKeyModal}
          className="absolute bottom-28 z-20 bg-white/90 backdrop-blur-lg border border-frosted-border rounded-2xl px-4 py-2.5 shadow-glass-elevated flex items-center space-x-3 transform translate-x-4 sm:translate-x-6 hover:-translate-y-0.5 transition duration-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green"
          data-purpose="hud-overload-check"
        >
          <div className="w-8 h-8 rounded-xl bg-canvas-tint border border-frosted-green flex items-center justify-center flex-shrink-0 text-fir-green">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-semibold text-fir-green">Overload Check</span>
              <span className="text-[10px] bg-kiwi-green text-fir-green font-semibold px-1.5 py-0.5 rounded font-sans border border-kiwi-green-light tabular-nums">
                Max 2
              </span>
            </div>
            <p className="text-[11px] font-normal text-muted">Flags 3+ riders per bike.</p>
          </div>
        </button>

        {/* FLOATING CARD 4: Top-Right Card */}
        <aside
          className="absolute right-0 sm:right-4 top-16 w-52 sm:w-60 bg-white/85 backdrop-blur-md rounded-2xl p-5 border border-frosted-border shadow-glass-elevated z-20"
          data-purpose="feature-card-right"
        >
          <div className="flex items-center space-x-1.5 mb-4">
            <div className="flex -space-x-1.5 overflow-hidden">
              {VIDEO_CLIP_SAMPLES.map((clip, idx) => (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => setActiveClipIdx(idx)}
                  aria-label={`Select ${clip.name}`}
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-sans font-medium ring-2 ring-white transition-transform hover:scale-110 ${
                    activeClipIdx === idx
                      ? 'bg-fir-green text-kiwi-green z-10'
                      : idx === 1
                        ? 'bg-botanical-green text-white'
                        : 'bg-frosted-green text-fir-green'
                  }`}
                >
                  {clip.id}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={isAccessUnlocked ? onOpenDetectionLab : onOpenAccessKeyModal}
              aria-label="Upload video clip for evaluation"
              className="text-[11px] font-semibold text-fir-green bg-kiwi-green/50 hover:bg-kiwi-green border border-kiwi-green rounded-full px-1.5 py-0.5 ml-1 transition-colors"
            >
              +
            </button>
          </div>
          <h2 className="text-sm font-semibold tracking-tight text-fir-green leading-snug">
            Built for agencies &amp; enterprises.
          </h2>
          <p className="text-xs text-muted mt-1.5 font-normal leading-relaxed">
            Batch evaluate recorded intersection and patrol clips.
          </p>
        </aside>

        {/* Dynamic Glass Ribbon (Sample clip evaluation indicator) */}
        <button
          type="button"
          onClick={() => setActiveClipIdx((prev) => (prev + 1) % VIDEO_CLIP_SAMPLES.length)}
          className="absolute right-8 sm:right-20 bottom-12 hidden md:flex items-center space-x-2.5 bg-white/80 hover:bg-white backdrop-blur-md px-3.5 py-2 rounded-xl border border-frosted-border shadow-sm text-fir-green z-20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green"
          data-purpose="hud-clip-status"
        >
          <span className="text-[11px] font-sans font-semibold text-botanical-green">
            {currentClip.id}
          </span>
          <span className="text-[11px] font-normal tracking-tight">{currentClip.statusText}</span>
        </button>
      </div>
    </main>
  );
}
