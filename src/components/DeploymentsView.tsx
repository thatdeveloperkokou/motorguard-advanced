import { useState } from 'react';
import { ArrowLeft, MapPin } from 'lucide-react';
import { DEPLOYMENT_CASE_STUDIES } from '../data/motoguardData';
import type { DeploymentCaseStudy, FootageVolumeTier } from '../types';

interface DeploymentsViewProps {
  onBackOverview: () => void;
  onRequestPilotForVolume: (volume: FootageVolumeTier) => void;
}

const ENVIRONMENTS: Array<'All' | DeploymentCaseStudy['environment']> = [
  'All',
  'Urban Intersections',
  'Expressway Corridors',
  'Bridge & Tunnel',
];

export function DeploymentsView({
  onBackOverview,
  onRequestPilotForVolume,
}: DeploymentsViewProps) {
  const [envFilter, setEnvFilter] = useState<'All' | DeploymentCaseStudy['environment']>('All');

  const filtered =
    envFilter === 'All'
      ? DEPLOYMENT_CASE_STUDIES
      : DEPLOYMENT_CASE_STUDIES.filter((d) => d.environment === envFilter);

  const mapVolumeTier = (hours: number): FootageVolumeTier => {
    if (hours <= 50) return 'Up to 50 hrs / month';
    if (hours <= 250) return '50–250 hrs / month';
    return '250–1,000+ hrs / month';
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
            Government &amp; Enterprise Deployments
          </h1>
          <p className="mt-3 text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
            Verified outcomes across municipal transit authorities and enterprise campuses
            evaluating uploaded motorcycle footage for helmet compliance and overloading.
          </p>
        </div>
      </div>

      {/* Environment Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {ENVIRONMENTS.map((env) => {
          const isActive = envFilter === env;
          return (
            <button
              key={env}
              type="button"
              onClick={() => setEnvFilter(env)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-fir-green text-white shadow-sm'
                  : 'bg-white/80 text-muted border border-frosted-border hover:text-fir-green hover:bg-white'
              }`}
            >
              {env}
            </button>
          );
        })}
      </div>

      {/* Case Studies */}
      <div className="space-y-6">
        {filtered.map((study) => (
          <article
            key={study.id}
            className="bg-white/85 backdrop-blur-md rounded-[28px] border border-frosted-border shadow-glass p-7 sm:p-9"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="inline-flex items-center gap-1 font-semibold text-botanical-green">
                    <MapPin className="w-3.5 h-3.5" />
                    {study.city}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{study.environment}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{study.monthlyFootageHours} hrs/month evaluated</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.timeframe}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl text-fir-green">{study.authority}</h2>
                <p className="text-sm text-muted leading-relaxed">{study.summary}</p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onRequestPilotForVolume(mapVolumeTier(study.monthlyFootageHours))}
                    className="inline-flex items-center text-xs font-semibold text-fir-green hover:text-botanical-green underline underline-offset-4 transition-colors"
                  >
                    Request access for a {study.monthlyFootageHours} hr/month deployment →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                <div className="rounded-2xl bg-canvas-tint border border-frosted-border px-4 py-3.5">
                  <p className="text-[11px] text-muted">Helmet Compliance</p>
                  <p className="text-base font-semibold text-fir-green mt-0.5 tabular-nums">
                    {study.helmetComplianceGain}
                  </p>
                </div>
                <div className="rounded-2xl bg-canvas-tint border border-frosted-border px-4 py-3.5">
                  <p className="text-[11px] text-muted">Overloading Detection</p>
                  <p className="text-base font-semibold text-fir-green mt-0.5 tabular-nums">
                    {study.overloadingDetectionLift}
                  </p>
                </div>
                <div className="rounded-2xl bg-canvas-tint border border-frosted-border px-4 py-3.5">
                  <p className="text-[11px] text-muted">Analyst Efficiency</p>
                  <p className="text-base font-semibold text-fir-green mt-0.5 tabular-nums">
                    {study.reviewTimeReduction}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
