import { useEffect, useState, type FormEvent } from 'react';
import { CTA_HIGHWAY_BG } from '../data/motoguardData';
import type { AccessRequestPayload, FootageVolumeTier } from '../types';

interface DemoBookingSectionProps {
  preselectedVolumeTier?: FootageVolumeTier;
  onBookingConfirmed?: (payload: AccessRequestPayload) => void;
  onOpenAccessKeyModal: () => void;
}

const DATES = [
  { day: 'Tue', num: '12' },
  { day: 'Wed', num: '13' },
  { day: 'Thu', num: '14' },
  { day: 'Fri', num: '15' },
];

const TIME_SLOTS = ['10:00 AM', '2:30 PM'];

const VOLUME_OPTIONS: FootageVolumeTier[] = [
  'Up to 50 hrs / month',
  '50–250 hrs / month',
  '250–1,000+ hrs / month',
  'Air-Gapped On-Premise',
];

export function DemoBookingSection({
  preselectedVolumeTier,
  onBookingConfirmed,
  onOpenAccessKeyModal,
}: DemoBookingSectionProps) {
  const [selectedDate, setSelectedDate] = useState(DATES[1]);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [footageVolume, setFootageVolume] = useState<FootageVolumeTier>(
    preselectedVolumeTier ?? 'Up to 50 hrs / month'
  );
  const [error, setError] = useState<string | null>(null);
  const [confirmedRequest, setConfirmedRequest] = useState<{
    payload: AccessRequestPayload;
    reference: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedVolumeTier) {
      setFootageVolume(preselectedVolumeTier);
    }
  }, [preselectedVolumeTier]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedOrg = organization.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid agency or enterprise email address.');
      return;
    }
    if (!trimmedOrg) {
      setError('Please enter your government department or enterprise organization name.');
      return;
    }

    setError(null);
    const payload: AccessRequestPayload = {
      dateLabel: selectedDate.day,
      dayNumber: selectedDate.num,
      timeSlot: selectedTime,
      email: trimmedEmail,
      organization: trimmedOrg,
      footageVolume,
    };

    const reference = `MG-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRequest({ payload, reference });
    onBookingConfirmed?.(payload);
  };

  return (
    <section className="relative z-20 w-full max-w-6xl mx-auto px-2 sm:px-4 pb-12" id="demo">
      <div className="relative overflow-hidden rounded-[28px] bg-[#0B3B2D] p-8 sm:p-12 lg:p-14 shadow-glass-elevated border border-[#245a44]/40">
        {/* Atmospheric Dusk Highway & Pine Trees Backdrop */}
        <img
          src={CTA_HIGHWAY_BG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45 pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B3B2D]/92 via-[#0B3B2D]/82 to-[#072b20]/75 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 text-left">
            <p className="text-xs font-sans font-normal tracking-wider uppercase text-[#DCE6B8] mb-4">
              Enterprise &amp; Government Access
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-white font-normal tracking-[-0.015em] [text-wrap:balance]">
              Request an access key for your agency.
            </h2>
            <p className="mt-4 text-sm sm:text-base font-sans font-normal text-[#b8ceb3] leading-relaxed max-w-lg">
              Schedule a 20-minute onboarding review with our safety AI engineers and receive an
              evaluation access key to upload and inspect your recorded motorcycle footage.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                'Upload recorded MP4, MOV, AVI, or MKV traffic clips',
                'AI checks strictly for helmet compliance & overloading',
                'Provisioned sandbox access key within 24 hours',
              ].map((item) => (
                <li key={item} className="flex items-center space-x-3 text-sm text-white">
                  <span className="w-5 h-5 rounded-full bg-[#DCE6B8]/15 border border-[#DCE6B8]/40 flex items-center justify-center flex-shrink-0 text-[#DCE6B8]">
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Interactive Access Request Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#99B393]/60 shadow-glass-elevated">
              {confirmedRequest ? (
                <div className="py-6 text-left space-y-5">
                  <div className="w-11 h-11 rounded-2xl bg-kiwi-green flex items-center justify-center text-fir-green">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-sans font-normal text-botanical-green tabular-nums">
                      Access Request · {confirmedRequest.reference}
                    </p>
                    <h3 className="font-serif text-2xl text-fir-green mt-1">
                      Your institutional walkthrough is scheduled.
                    </h3>
                    <p className="text-xs font-sans font-normal text-muted mt-2 leading-relaxed">
                      Onboarding details and video upload preparation notes have been queued for{' '}
                      <span className="font-semibold text-charcoal">
                        {confirmedRequest.payload.email}
                      </span>
                      .
                    </p>
                  </div>

                  <div className="bg-canvas-tint rounded-xl border border-frosted-border p-4 space-y-2 text-xs">
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Walkthrough Slot</span>
                      <span className="font-semibold text-fir-green tabular-nums">
                        {confirmedRequest.payload.dateLabel} {confirmedRequest.payload.dayNumber} ·{' '}
                        {confirmedRequest.payload.timeSlot} EST
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Institution</span>
                      <span className="font-semibold text-fir-green">
                        {confirmedRequest.payload.organization}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Monthly Footage</span>
                      <span className="font-semibold text-fir-green tabular-nums">
                        {confirmedRequest.payload.footageVolume}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={onOpenAccessKeyModal}
                      className="flex-1 py-2.5 px-4 rounded-full bg-fir-green hover:bg-fir-green-dark text-white text-xs font-semibold transition-colors"
                    >
                      Test with sample access key →
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmedRequest(null)}
                      className="py-2.5 px-4 rounded-full border border-frosted-border text-xs font-semibold text-fir-green hover:bg-canvas-tint transition-colors"
                    >
                      Edit request
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="pb-5 mb-5 border-b border-[#d2e3d6]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[#0B3B2D] tracking-tight">
                        Select Briefing Date &amp; Time
                      </span>
                      <span className="text-[11px] font-sans font-normal text-[#4a6358]">EST (UTC-5)</span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 mb-3">
                      {DATES.map((d) => {
                        const isSelected = selectedDate.num === d.num;
                        return (
                          <button
                            key={d.num}
                            type="button"
                            onClick={() => setSelectedDate(d)}
                            aria-pressed={isSelected}
                            className={`py-2 px-2 rounded-xl text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green ${
                              isSelected
                                ? 'bg-[#0B3B2D] text-white shadow-sm'
                                : 'border border-[#d2e3d6] hover:border-[#0B3B2D] text-[#0B3B2D]'
                            }`}
                          >
                            <span
                              className={`block text-[10px] uppercase font-medium ${
                                isSelected ? 'text-[#DCE6B8]' : 'text-[#4a6358]'
                              }`}
                            >
                              {d.day}
                            </span>
                            <span className="block text-sm font-semibold tabular-nums">{d.num}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const isSelected = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            aria-pressed={isSelected}
                            className={`flex-1 py-2 px-3 rounded-full text-xs transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green ${
                              isSelected
                                ? 'bg-[#DCE6B8] border border-[#99B393]/60 font-semibold text-[#0B3B2D]'
                                : 'border border-[#d2e3d6] font-medium text-[#4a6358] hover:border-[#0B3B2D] hover:text-[#0B3B2D]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <form className="space-y-3.5" onSubmit={handleSubmit} noValidate>
                    <div>
                      <label htmlFor="demo-email" className="block text-[11px] font-medium text-[#4a6358] mb-1">
                        Government or Enterprise Email
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="safety-ops@agency.gov"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#d2e3d6] text-[#10221b] placeholder-[#4a6358]/60 focus:outline-none focus:border-[#0B3B2D] focus:ring-1 focus:ring-[#0B3B2D]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="demo-org" className="block text-[11px] font-medium text-[#4a6358] mb-1">
                        Agency / Department / Enterprise Name
                      </label>
                      <input
                        id="demo-org"
                        type="text"
                        value={organization}
                        onChange={(e) => {
                          setOrganization(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="e.g. Metro Department of Transportation"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#d2e3d6] text-[#10221b] placeholder-[#4a6358]/60 focus:outline-none focus:border-[#0B3B2D] focus:ring-1 focus:ring-[#0B3B2D]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="demo-volume" className="block text-[11px] font-medium text-[#4a6358] mb-1">
                        Estimated Monthly Video Upload Volume
                      </label>
                      <select
                        id="demo-volume"
                        value={footageVolume}
                        onChange={(e) => setFootageVolume(e.target.value as FootageVolumeTier)}
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#d2e3d6] text-[#10221b] bg-white focus:outline-none focus:border-[#0B3B2D] focus:ring-1 focus:ring-[#0B3B2D]"
                      >
                        {VOLUME_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full mt-2 py-3 px-5 rounded-full bg-[#DCE6B8] hover:bg-[#d8f3b8] text-[#0B3B2D] text-xs font-bold tracking-tight transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2D]"
                    >
                      Request access key &amp; briefing →
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
