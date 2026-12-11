import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, KeyRound, Pause, Play, X } from 'lucide-react';
import {
  HERO_MOTORCYCLIST_IMAGE,
  HOW_IT_WORKS_STEPS,
  SAMPLE_ACCESS_KEYS,
  isValidAccessKey,
} from '../data/motoguardData';
import type { HowItWorksStep, InfoArticle } from '../types';

interface AccessKeyModalProps {
  open: boolean;
  onClose: () => void;
  onUnlock: (accessKey: string) => void;
  onRequestAccess: () => void;
}

export function AccessKeyModal({
  open,
  onClose,
  onUnlock,
  onRequestAccess,
}: AccessKeyModalProps) {
  const [keyInput, setKeyInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const normalized = keyInput.trim().toUpperCase();
    if (!normalized) {
      setError('Enter your institutional access key or choose a sample evaluation key below.');
      return;
    }
    if (!isValidAccessKey(normalized)) {
      setError('Unrecognized access key format. Use an assigned MG- key (e.g. MG-GOV-2026).');
      return;
    }
    setError(null);
    onUnlock(normalized);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#072b20]/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-key-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-canvas-tint rounded-[28px] border border-frosted-border shadow-glass-elevated p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-frosted-border">
          <div>
            <p className="text-xs font-sans font-normal text-botanical-green">
              Access-Controlled Sandbox
            </p>
            <h2 id="access-key-title" className="font-serif text-2xl sm:text-3xl text-fir-green mt-0.5">
              Enter your access key
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close access key modal"
            className="w-9 h-9 rounded-full bg-white border border-frosted-border flex items-center justify-center text-fir-green hover:bg-kiwi-green/40 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-5 space-y-5">
          <p className="text-xs text-muted leading-relaxed">
            Unlock the MotoGuard Video Evaluation Lab to upload recorded clips or test sample
            footage for motorcycle helmet compliance and overloading checks.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            <div>
              <label htmlFor="modal-access-key" className="block text-[11px] font-medium text-muted mb-1.5">
                Evaluation Access Key
              </label>
              <div className="relative">
                <KeyRound
                  className="w-4 h-4 text-botanical-green absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="modal-access-key"
                  type="text"
                  value={keyInput}
                  onChange={(e) => {
                    setKeyInput(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="MG-GOV-2026"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs font-mono uppercase tracking-wider rounded-xl border border-frosted-border bg-white text-fir-green placeholder-muted/50 focus:outline-none focus:border-fir-green focus:ring-1 focus:ring-fir-green"
                  autoFocus
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-full bg-fir-green hover:bg-fir-green-dark text-white text-xs font-semibold transition-colors shadow-sm"
            >
              Unlock Video Evaluation Lab →
            </button>
          </form>

          {/* Sample Evaluation Keys for Immediate Testing */}
          <div className="bg-white rounded-2xl border border-frosted-border p-4 space-y-2.5">
            <p className="text-[11px] font-medium text-muted">
              Sample evaluator keys for immediate preview
            </p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_ACCESS_KEYS.map((sample) => (
                <button
                  key={sample.key}
                  type="button"
                  onClick={() => {
                    setKeyInput(sample.key);
                    setError(null);
                  }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-canvas-tint hover:bg-kiwi-green/50 border border-frosted-border text-xs text-fir-green transition-colors"
                >
                  <span className="font-mono font-semibold">{sample.key}</span>
                  <span className="text-muted">· {sample.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-frosted-border flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-muted">Need an agency or enterprise key?</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestAccess();
              }}
              className="text-xs font-semibold text-fir-green hover:text-botanical-green underline underline-offset-4"
            >
              Request institutional access →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StepDetailModalProps {
  step: HowItWorksStep | null;
  onClose: () => void;
  onSelectStep: (step: HowItWorksStep) => void;
  onOpenLabOrAccess: () => void;
}

export function StepDetailModal({
  step,
  onClose,
  onSelectStep,
  onOpenLabOrAccess,
}: StepDetailModalProps) {
  useEffect(() => {
    if (!step) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, onClose]);

  if (!step) return null;

  const currentIdx = HOW_IT_WORKS_STEPS.findIndex((s) => s.id === step.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#072b20]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="step-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-canvas-tint rounded-[28px] border border-frosted-border shadow-glass-elevated p-6 sm:p-8 text-charcoal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-frosted-border">
          <div>
            <div className="flex items-center gap-2 text-xs font-sans font-normal text-botanical-green mb-1.5 tabular-nums">
              <span>{step.stepNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{step.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{step.latencyTarget}</span>
            </div>
            <h2 id="step-modal-title" className="font-serif text-2xl sm:text-3xl text-fir-green">
              {step.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white border border-frosted-border flex items-center justify-center text-fir-green hover:bg-kiwi-green/40 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-5 space-y-5">
          <p className="text-sm text-muted leading-relaxed">{step.summary}</p>

          <div className="bg-white rounded-2xl border border-frosted-border p-5 space-y-3">
            <h3 className="text-xs font-sans uppercase tracking-wider text-botanical-green font-semibold">
              Technical Specifications
            </h3>
            <ul className="space-y-2.5">
              {step.technicalHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-charcoal leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-vivid-green shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0B3B2D] text-white rounded-2xl p-4 sm:p-5">
            <p className="text-[11px] font-sans uppercase tracking-wider text-kiwi-green mb-1.5">
              Evaluation Pipeline Architecture
            </p>
            <p className="text-xs font-sans font-normal text-white/90 leading-relaxed">{step.architectureNote}</p>
            <div className="mt-3 pt-3 border-t border-white/15 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-sans font-normal text-kiwi-green">
              {step.protocols.map((proto, idx) => (
                <span key={proto}>
                  {proto}
                  {idx < step.protocols.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-frosted-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectStep(item)}
                className={`px-3 py-1.5 rounded-full text-xs font-sans transition-colors ${
                  idx === currentIdx
                    ? 'bg-fir-green text-white'
                    : 'bg-white border border-frosted-border text-muted hover:text-fir-green'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLabOrAccess();
            }}
            className="px-5 py-2.5 rounded-full bg-fir-green hover:bg-fir-green-dark text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Test with Access Key →
          </button>
        </div>
      </div>
    </div>
  );
}

interface WatchDemoModalProps {
  open: boolean;
  onClose: () => void;
  onOpenAccessKey: () => void;
  onRequestAccess: () => void;
}

const DEMO_PHASES = [
  {
    title: '01. Encrypted Video Upload',
    caption: 'Upload recorded MP4, MOV, or AVI traffic footage—no live camera streaming needed.',
    badge: 'UPLOAD · MP4 / MOV',
  },
  {
    title: '02. Helmet & Load Evaluation',
    caption: 'Vision models verify rider & pillion helmets and count occupancy in 140 ms/frame.',
    badge: 'HELMET & LOAD · 99.4%',
  },
  {
    title: '03. Signed Audit Report',
    caption: 'Packages helmet and overloading findings with SHA-256 verification for official review.',
    badge: 'REPORT SEALED · SHA-256',
  },
];

export function WatchDemoModal({
  open,
  onClose,
  onOpenAccessKey,
  onRequestAccess,
}: WatchDemoModalProps) {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!open || !playing) return;
    const timer = window.setInterval(() => {
      setPhaseIdx((prev) => (prev + 1) % DEMO_PHASES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [open, playing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const phase = DEMO_PHASES[phaseIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#072b20]/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="watch-demo-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-canvas-tint rounded-[28px] border border-frosted-border shadow-glass-elevated p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-frosted-border">
          <div>
            <p className="text-xs font-sans font-normal text-botanical-green">
              Video Evaluation Walkthrough
            </p>
            <h2 id="watch-demo-title" className="font-serif text-2xl sm:text-3xl text-fir-green">
              Helmet &amp; Overloading AI Pipeline
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo"
            className="w-9 h-9 rounded-full bg-white border border-frosted-border flex items-center justify-center text-fir-green hover:bg-kiwi-green/40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Simulated Evaluation Frame */}
        <div className="relative my-5 rounded-2xl overflow-hidden bg-[#10221b] h-[280px] sm:h-[340px] flex items-center justify-center">
          {!imgError ? (
            <img
              src={HERO_MOTORCYCLIST_IMAGE}
              alt="MotoGuard video upload evaluation walkthrough frame"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center opacity-85 filter contrast-125"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#0b3d2e] to-[#10221b]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Dynamic Phase Bounding Overlays */}
          {phaseIdx >= 1 && (
            <div className="absolute left-[41%] top-[13%] w-[18%] h-[21%] border-2 border-emerald-300 bg-emerald-400/15 rounded-lg">
              <span className="absolute -top-5 left-0 bg-fir-green text-kiwi-green text-[10px] font-sans font-medium px-1.5 py-0.5 rounded whitespace-nowrap tabular-nums">
                HELMET 99.4%
              </span>
            </div>
          )}
          {phaseIdx === 2 && (
            <div className="absolute left-[33%] top-[36%] w-[34%] h-[40%] border-2 border-kiwi-green bg-kiwi-green/15 rounded-lg">
              <span className="absolute -bottom-5 left-0 bg-kiwi-green text-fir-green text-[10px] font-sans font-medium px-1.5 py-0.5 rounded whitespace-nowrap tabular-nums">
                1 RIDER · WITHIN LIMIT
              </span>
            </div>
          )}

          {/* Top Controls */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-sans text-white">
            <span className="bg-black/50 px-2.5 py-1 rounded-md">{phase.badge}</span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 bg-white/90 text-fir-green px-3 py-1 rounded-full text-xs font-sans font-semibold hover:bg-white transition-colors"
            >
              {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
          </div>

          {/* Bottom Caption */}
          <div className="absolute bottom-3 left-3 right-3 bg-white/95 rounded-xl px-4 py-3 border border-frosted-border">
            <p className="text-xs font-semibold text-fir-green">{phase.title}</p>
            <p className="text-xs text-muted mt-0.5">{phase.caption}</p>
          </div>
        </div>

        {/* Phase Scrubber */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {DEMO_PHASES.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => {
                setPlaying(false);
                setPhaseIdx(idx);
              }}
              className={`text-left p-2.5 rounded-xl border text-xs transition-colors ${
                phaseIdx === idx
                  ? 'bg-white border-fir-green text-fir-green font-semibold'
                  : 'bg-white/60 border-frosted-border text-muted hover:text-fir-green'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-frosted-border">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAccessKey();
            }}
            className="px-4 py-2.5 rounded-full bg-white border border-frosted-border text-xs font-semibold text-fir-green hover:bg-kiwi-green/40 transition-colors"
          >
            Test with Access Key
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestAccess();
            }}
            className="px-5 py-2.5 rounded-full bg-fir-green hover:bg-fir-green-dark text-white text-xs font-semibold transition-colors"
          >
            Request institutional access →
          </button>
        </div>
      </div>
    </div>
  );
}

interface InfoModalProps {
  article: InfoArticle | null;
  onClose: () => void;
}

export function InfoModal({ article, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#072b20]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-canvas-tint rounded-[28px] border border-frosted-border shadow-glass-elevated p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-frosted-border">
          <div>
            <div className="flex items-center gap-2 text-xs text-botanical-green font-medium mb-1">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.updatedAt}</span>
            </div>
            <h2 id="info-modal-title" className="font-serif text-2xl sm:text-3xl text-fir-green">
              {article.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-9 h-9 rounded-full bg-white border border-frosted-border flex items-center justify-center text-fir-green hover:bg-kiwi-green/40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-5 space-y-4">
          <p className="text-sm text-muted leading-relaxed">{article.summary}</p>
          <ul className="space-y-2.5 bg-white rounded-2xl border border-frosted-border p-5">
            {article.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-xs text-charcoal leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-vivid-green shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-3 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-fir-green text-white text-xs font-semibold hover:bg-fir-green-dark transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
