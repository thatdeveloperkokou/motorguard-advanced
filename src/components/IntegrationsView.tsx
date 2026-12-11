import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, FolderUp, Terminal } from 'lucide-react';
import { INTEGRATION_CONNECTORS } from '../data/motoguardData';
import type { IntegrationConnector } from '../types';

interface IntegrationsViewProps {
  onBackOverview: () => void;
  onRequestAccess: () => void;
}

const CATEGORIES: Array<'All' | IntegrationConnector['category']> = [
  'All',
  'Video Upload',
  'Batch Archive',
  'Citation Export',
  'On-Premise Appliance',
];

export function IntegrationsView({ onBackOverview, onRequestAccess }: IntegrationsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | IntegrationConnector['category']>(
    'All'
  );
  const [archiveInput, setArchiveInput] = useState(
    's3://metro-dot-archives/motorcycle-audits/2026-12/'
  );
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    message: string;
    formats?: string;
    throughput?: string;
  } | null>(null);

  const filteredConnectors =
    selectedCategory === 'All'
      ? INTEGRATION_CONNECTORS
      : INTEGRATION_CONNECTORS.filter((c) => c.category === selectedCategory);

  const handleTestEndpoint = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = archiveInput.trim();
    const validPrefix =
      trimmed.startsWith('s3://') ||
      trimmed.startsWith('gs://') ||
      trimmed.startsWith('sftp://') ||
      trimmed.startsWith('https://');

    if (!validPrefix) {
      setTestResult({
        ok: false,
        message:
          'Enter a valid s3://, gs://, sftp://, or https:// archive path to validate batch upload sync.',
      });
      return;
    }

    setTestResult({
      ok: true,
      message: 'Archive source syntax verified · Ready for encrypted batch video upload evaluation.',
      formats: 'MP4, MOV, AVI, MKV (720p–4K)',
      throughput: 'Up to 1,200 clips / hour',
    });
  };

  return (
    <section className="relative z-20 max-w-6xl mx-auto w-full pt-8 pb-16 px-2 sm:px-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <button
            type="button"
            onClick={onBackOverview}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-botanical-green hover:text-fir-green mb-3 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to overview</span>
          </button>
          <h1 className="font-serif text-3xl sm:text-5xl text-fir-green tracking-[-0.02em] leading-[1.1] [text-wrap:balance]">
            Video Upload &amp; Archive Integrations
          </h1>
          <p className="mt-3 text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
            Submit recorded traffic footage through our encrypted portal, sync agency object
            buckets, and export verified helmet and overloading findings without live camera
            streaming.
          </p>
        </div>

        <button
          type="button"
          onClick={onRequestAccess}
          className="inline-flex items-center text-xs font-semibold bg-fir-green text-white hover:bg-fir-green-dark px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          Request integration review →
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-fir-green text-white shadow-sm'
                  : 'bg-white/80 text-muted border border-frosted-border hover:text-fir-green hover:bg-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Connector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {filteredConnectors.map((connector) => (
          <article
            key={connector.id}
            className="bg-white/85 backdrop-blur-md rounded-[24px] border border-frosted-border shadow-glass p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-muted mb-3">
                <span className="font-medium text-botanical-green">{connector.category}</span>
                <span className="font-sans font-normal tabular-nums">{connector.throughput}</span>
              </div>
              <h2 className="font-serif text-2xl text-fir-green mb-2">{connector.name}</h2>
              <p className="text-xs text-muted leading-relaxed mb-4">{connector.description}</p>
            </div>

            <div className="pt-4 border-t border-frosted-border/80 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-muted">Transport Protocol</span>
                <span className="font-semibold text-fir-green">{connector.protocol}</span>
              </div>
              <div className="rounded-xl bg-canvas-tint border border-frosted-border px-3 py-2 font-mono text-[11px] text-botanical-green truncate">
                {connector.sampleEndpoint}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Batch Archive Validator */}
      <div className="rounded-[28px] bg-[#0B3B2D] text-white p-7 sm:p-10 border border-[#245a44]/50 shadow-glass-elevated">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-sans text-kiwi-green mb-2">
              <FolderUp className="w-4 h-4" />
              <span>Batch Archive Validator</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              Verify a bucket or upload target
            </h2>
            <p className="text-xs sm:text-sm text-[#b8ceb3] mt-2 leading-relaxed">
              Check your cloud archive URI or SFTP drop path and inspect the structured JSON
              evaluation payload emitted for helmet and overloading infractions.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-6 text-charcoal">
            <form onSubmit={handleTestEndpoint} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={archiveInput}
                onChange={(e) => setArchiveInput(e.target.value)}
                aria-label="Archive bucket or HTTPS upload endpoint"
                className="flex-1 px-3.5 py-2.5 text-xs font-mono rounded-xl border border-frosted-border text-fir-green focus:outline-none focus:border-fir-green"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-fir-green hover:bg-fir-green-dark text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Validate source
              </button>
            </form>

            {testResult && (
              <div
                className={`mt-4 rounded-xl p-3.5 text-xs border ${
                  testResult.ok
                    ? 'bg-canvas-tint border-frosted-green text-fir-green'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}
              >
                <div className="flex items-start gap-2">
                  {testResult.ok && (
                    <CheckCircle2 className="w-4 h-4 text-vivid-green shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-semibold">{testResult.message}</p>
                    {testResult.formats && (
                      <p className="font-sans text-[11px] text-botanical-green mt-1 tabular-nums">
                        Supported Clips: {testResult.formats} · {testResult.throughput}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-frosted-border">
              <div className="flex items-center gap-1.5 text-[11px] font-sans text-muted mb-2">
                <Terminal className="w-3.5 h-3.5" />
                <span>Sample Evaluation Output Payload</span>
              </div>
              <pre className="text-[11px] font-mono bg-[#f7fbf8] border border-frosted-border rounded-xl p-3 overflow-x-auto text-fir-green leading-relaxed">
{`{
  "event": "evaluation.completed",
  "clip_file": "harbor_approach_0827.mp4",
  "helmet_violation": true,
  "overloading_violation": true,
  "detected_riders": 3,
  "max_allowed_riders": 2,
  "sha256_manifest": "e3b0c442...7852b855"
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
