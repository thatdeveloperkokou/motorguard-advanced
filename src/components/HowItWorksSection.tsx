import { useState } from 'react';
import { ARC_STEP_IMAGES, HOW_IT_WORKS_STEPS } from '../data/motoguardData';
import type { HowItWorksStep } from '../types';

interface HowItWorksSectionProps {
  onSelectStep: (step: HowItWorksStep) => void;
}

const CARD_SCRIMS = [
  'linear-gradient(165deg, rgba(249, 253, 249, 0.88) 0%, rgba(231, 243, 234, 0.84) 55%, rgba(220, 239, 227, 0.9) 100%)',
  'linear-gradient(165deg, rgba(247, 252, 249, 0.86) 0%, rgba(223, 240, 230, 0.82) 50%, rgba(205, 229, 215, 0.88) 100%)',
  'linear-gradient(165deg, rgba(244, 250, 246, 0.88) 0%, rgba(218, 236, 225, 0.84) 50%, rgba(196, 222, 208, 0.9) 100%)',
];

export function HowItWorksSection({ onSelectStep }: HowItWorksSectionProps) {
  const [focusedIndex, setFocusedIndex] = useState<number>(1);

  return (
    <section
      className="relative z-20 py-24 max-w-6xl mx-auto w-full px-2 sm:px-4"
      id="how-it-works"
    >
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-sans font-normal tracking-wider uppercase text-botanical-green mb-3">
          How It Works
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] text-[#0B3B2D] font-normal tracking-[-0.015em] [text-wrap:balance]">
          From uploaded clip to verified report in seconds.
        </h2>
        <p className="mt-4 text-sm sm:text-base font-sans font-normal leading-relaxed text-muted">
          No live camera streaming required. Upload recorded video files and let MotoGuard check
          every motorcycle for helmet compliance and overloading.
        </p>
      </div>

      {/* 3-Step Horizontal Arc Card Row with Connectors */}
      <div className="relative w-full max-w-5xl mx-auto py-10 overflow-visible">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none -top-10 hidden md:block overflow-visible"
          preserveAspectRatio="none"
          viewBox="0 0 1000 400"
          aria-hidden="true"
        >
          <path
            d="M 120 220 C 350 110, 650 110, 880 220"
            fill="none"
            stroke="rgba(15, 71, 56, 0.12)"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />
        </svg>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-10 relative z-10 pt-4 pb-8">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isCenter = index === 1;
            const isFocused = focusedIndex === index;

            const arcTransform =
              index === 0
                ? 'md:-rotate-6 md:translate-y-5 hover:rotate-0 hover:translate-y-0'
                : index === 1
                  ? 'md:-translate-y-4 hover:-translate-y-6'
                  : 'md:rotate-6 md:translate-y-5 hover:rotate-0 hover:translate-y-0';

            return (
              <div
                key={step.id}
                onMouseEnter={() => setFocusedIndex(index)}
                onClick={() => setFocusedIndex(index)}
                className={`group relative overflow-hidden flex flex-col justify-between items-center text-center w-72 sm:w-80 md:w-72 lg:w-[304px] ${
                  isCenter ? 'h-[440px]' : 'h-[430px]'
                } rounded-[28px] p-8 border transition-all duration-300 cursor-pointer ${
                  isCenter || isFocused
                    ? 'border-[#99B393]/70 shadow-glass-elevated z-10'
                    : 'border-frosted-border shadow-glass'
                } ${arcTransform}`}
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Photographic Background & Measured Botanical Scrim */}
                <img
                  src={ARC_STEP_IMAGES[index]}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-500 opacity-55 saturate-75"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{ background: CARD_SCRIMS[index] }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col items-center pt-3">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 shadow-sm group-hover:scale-105 transition-transform ${
                      isCenter
                        ? 'bg-fir-green text-kiwi-green'
                        : 'bg-white/85 border border-kiwi-green text-fir-green'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 1.5L14.3 8.7L21.5 11L14.3 13.3L12 20.5L9.7 13.3L2.5 11L9.7 8.7L12 1.5Z" />
                      <circle cx="12" cy="11" fill={isCenter ? '#ffffff' : '#d8f3b8'} r="2" />
                    </svg>
                  </div>

                  <span className="text-[11px] font-sans font-normal uppercase tracking-widest text-[#245a44] mb-1 tabular-nums">
                    {step.stepNumber}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-fir-green mb-3 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs font-sans font-normal leading-relaxed px-2 text-muted">
                    {step.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectStep(step);
                  }}
                  className="relative z-10 w-full py-3 px-5 bg-white/95 rounded-full text-[11px] font-semibold tracking-wider text-fir-green shadow-pill border border-frosted-border hover:bg-fir-green hover:text-white transition duration-200 uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green"
                >
                  Read more
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
