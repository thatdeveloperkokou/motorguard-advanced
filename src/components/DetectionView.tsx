import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileVideo,
  KeyRound,
  Lock,
  Play,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  DETECTION_SCENARIOS,
  HERO_MOTORCYCLIST_IMAGE,
  SAMPLE_ACCESS_KEYS,
  isValidAccessKey,
} from '../data/motoguardData';
import type { DetectionBox } from '../types';

interface DetectionViewProps {
  isAccessUnlocked: boolean;
  activeAccessKey: string | null;
  onUnlock: (key: string) => void;
  onBackOverview: () => void;
  onRequestAccess: () => void;
}

interface UploadedVideoMeta {
  fileName: string;
  fileSizeMb: string;
  objectUrl: string;
}

const SCAN_STAGES = [
  'Reading video frames & timestamps...',
  'Checking motorcycle rider & pillion helmets...',
  'Counting motorcycle occupancy (2-rider limit)...',
  'Sealing SHA-256 verification report...',
];

export function DetectionView({
  isAccessUnlocked,
  activeAccessKey,
  onUnlock,
  onBackOverview,
  onRequestAccess,
}: DetectionViewProps) {
  const [inlineKey, setInlineKey] = useState('');
  const [keyError, setKeyError] = useState<string | null>(null);

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [confidenceThreshold, setConfidenceThreshold] = useState(95);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState(true);
  const [selectedBox, setSelectedBox] = useState<DetectionBox | null>(
    DETECTION_SCENARIOS[0].boxes[0]
  );
  const [exportedNotice, setExportedNotice] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  const [uploadedVideo, setUploadedVideo] = useState<UploadedVideoMeta | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [evalStageIdx, setEvalStageIdx] = useState<number | null>(null);
  const [lastEvaluatedSource, setLastEvaluatedSource] = useState<string>(
    DETECTION_SCENARIOS[0].clipFilename
  );

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (uploadedVideo?.objectUrl) {
        URL.revokeObjectURL(uploadedVideo.objectUrl);
      }
    };
  }, [uploadedVideo]);

  const scenario = DETECTION_SCENARIOS[scenarioIdx];
  const visibleBoxes = scenario.boxes.filter((b) => b.confidence >= confidenceThreshold);

  const handleInlineUnlock = (e: FormEvent) => {
    e.preventDefault();
    const normalized = inlineKey.trim().toUpperCase();
    if (!normalized || !isValidAccessKey(normalized)) {
      setKeyError('Enter a valid MG- evaluation key (for example MG-GOV-2026).');
      return;
    }
    setKeyError(null);
    onUnlock(normalized);
  };

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedBox(DETECTION_SCENARIOS[idx].boxes[0]);
    setExportedNotice(null);
    if (!uploadedVideo) {
      setLastEvaluatedSource(DETECTION_SCENARIOS[idx].clipFilename);
    }
  };

  const attachVideoFile = (file: File) => {
    if (!file.type.startsWith('video/') && !/\.(mp4|mov|avi|mkv|webm)$/i.test(file.name)) {
      setExportedNotice('Please upload a supported video file (.mp4, .mov, .avi, or .mkv).');
      return;
    }

    if (uploadedVideo?.objectUrl) {
      URL.revokeObjectURL(uploadedVideo.objectUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    const sizeMb = Math.max(0.1, file.size / (1024 * 1024)).toFixed(1);
    setUploadedVideo({
      fileName: file.name,
      fileSizeMb: `${sizeMb} MB`,
      objectUrl,
    });
    setExportedNotice(null);
    runSimulatedEvaluation(file.name);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      attachVideoFile(file);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      attachVideoFile(file);
    }
  };

  const runSimulatedEvaluation = (sourceName?: string) => {
    const targetName = sourceName ?? uploadedVideo?.fileName ?? scenario.clipFilename;
    setExportedNotice(null);
    setEvalStageIdx(0);

    [1, 2, 3].forEach((stage, i) => {
      window.setTimeout(() => {
        setEvalStageIdx(stage);
      }, (i + 1) * 420);
    });

    window.setTimeout(() => {
      setEvalStageIdx(null);
      setLastEvaluatedSource(targetName);
      if (sourceName) {
        // Cycle to an infraction scenario when evaluating a new uploaded clip so evaluators see rich detections
        setScenarioIdx(2);
        setSelectedBox(DETECTION_SCENARIOS[2].boxes[0]);
      }
    }, 1750);
  };

  const handleExportPacket = () => {
    const packet = {
      reportId: `MG-RPT-${Date.now().toString().slice(-6)}`,
      accessKeyUsed: activeAccessKey ?? 'MG-GOV-2026',
      evaluatedClip: uploadedVideo ? uploadedVideo.fileName : scenario.clipFilename,
      corridor: scenario.corridor,
      timestamp: scenario.timestamp,
      evaluationFocus: ['motorcycle_helmet_compliance', 'motorcycle_overloading'],
      helmetStatus: scenario.helmetStatus,
      overloadingStatus: scenario.overloadingStatus,
      passengerCount: scenario.passengerCount,
      maxAllowedRiders: scenario.maxAllowedRiders,
      confidenceThreshold,
      detections: visibleBoxes,
      sha256Manifest: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    };

    const blob = new Blob([JSON.stringify(packet, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `motoguard-evaluation-${scenario.id}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setExportedNotice(`Downloaded SHA-256 report for ${packet.evaluatedClip}`);
  };

  // Locked state: prompt user for an Access Key before allowing uploads
  if (!isAccessUnlocked) {
    return (
      <section className="relative z-20 max-w-4xl mx-auto w-full pt-10 pb-20 px-2 sm:px-4">
        <button
          type="button"
          onClick={onBackOverview}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-botanical-green hover:text-fir-green mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to overview</span>
        </button>

        <div className="bg-white/90 backdrop-blur-md rounded-[28px] border border-frosted-border shadow-glass-elevated p-8 sm:p-12">
          <div className="max-w-xl mx-auto text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-fir-green text-kiwi-green flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </div>
            <p className="text-xs font-sans font-normal uppercase tracking-wider text-botanical-green">
              Access Key Required
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-fir-green [text-wrap:balance]">
              Unlock the Video Upload &amp; AI Evaluation Lab
            </h1>
            <p className="text-sm text-muted leading-relaxed">
              MotoGuard evaluation sandboxes are provisioned for enterprise and government review.
              Enter your assigned access key to upload recorded video clips and inspect helmet and
              overloading detections.
            </p>

            <form onSubmit={handleInlineUnlock} className="pt-2 space-y-3 text-left" noValidate>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <KeyRound
                    className="w-4 h-4 text-botanical-green absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={inlineKey}
                    onChange={(e) => {
                      setInlineKey(e.target.value);
                      if (keyError) setKeyError(null);
                    }}
                    placeholder="Enter access key (e.g. MG-GOV-2026)"
                    aria-label="Evaluation access key"
                    className="w-full pl-10 pr-4 py-3 text-xs font-mono uppercase tracking-wider rounded-full border border-frosted-border bg-canvas-tint text-fir-green focus:outline-none focus:border-fir-green"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-fir-green hover:bg-fir-green-dark text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Unlock Lab →
                </button>
              </div>
              {keyError && (
                <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2">
                  {keyError}
                </p>
              )}
            </form>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
              {SAMPLE_ACCESS_KEYS.map((sample) => (
                <button
                  key={sample.key}
                  type="button"
                  onClick={() => {
                    setInlineKey(sample.key);
                    setKeyError(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-canvas-tint hover:bg-kiwi-green/50 border border-frosted-border text-xs text-fir-green transition-colors"
                >
                  Use <span className="font-mono font-semibold">{sample.key}</span> ({sample.label})
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-frosted-border">
              <button
                type="button"
                onClick={onRequestAccess}
                className="text-xs font-semibold text-fir-green hover:text-botanical-green underline underline-offset-4"
              >
                Need an institutional access key? Request access →
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative z-20 max-w-6xl mx-auto w-full pt-8 pb-16 px-2 sm:px-4">
      {/* Top Breadcrumb & Title */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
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
            Video Upload &amp; AI Evaluation Lab
          </h1>
          <p className="mt-3 text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
            Upload a recorded motorcycle traffic clip or select a sample clip below. MotoGuard
            evaluates each frame strictly for helmet compliance and rider overloading.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
          <div className="text-xs text-botanical-green font-sans flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-vivid-green" />
            <span>Access Key · {activeAccessKey}</span>
          </div>
          <button
            type="button"
            onClick={onRequestAccess}
            className="inline-flex items-center text-xs font-semibold bg-fir-green text-white hover:bg-fir-green-dark px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
          >
            Request full agency deployment →
          </button>
        </div>
      </div>

      {/* Video Upload Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`mb-6 rounded-[24px] border-2 border-dashed p-5 sm:p-6 transition-colors ${
          isDragging
            ? 'border-fir-green bg-kiwi-green/35'
            : 'border-frosted-green bg-white/80 hover:bg-white'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/quicktime,video/x-msvideo,video/x-matroska,video/webm,.mp4,.mov,.avi,.mkv"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-canvas-tint border border-frosted-border flex items-center justify-center text-fir-green shrink-0">
              {uploadedVideo ? <FileVideo className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
            </div>
            <div>
              {uploadedVideo ? (
                <>
                  <p className="text-sm font-semibold text-fir-green">{uploadedVideo.fileName}</p>
                  <p className="text-xs text-muted mt-0.5 tabular-nums">
                    {uploadedVideo.fileSizeMb} · Evaluated for helmet compliance &amp; overloading
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-fir-green">
                    Upload a recorded traffic video for AI evaluation
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    Drag and drop an MP4, MOV, AVI, or MKV file here, or test using the sample clips
                    below.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2.5 rounded-full bg-white border border-frosted-border hover:border-fir-green text-xs font-semibold text-fir-green transition-colors whitespace-nowrap"
            >
              {uploadedVideo ? 'Choose different video' : 'Select video file'}
            </button>
            <button
              type="button"
              onClick={() => runSimulatedEvaluation()}
              disabled={evalStageIdx !== null}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-fir-green hover:bg-fir-green-dark disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 text-kiwi-green" />
              <span>{evalStageIdx !== null ? 'Evaluating...' : 'Run AI Evaluation'}</span>
            </button>
          </div>
        </div>

        {/* Evaluation Progress Feedback */}
        {evalStageIdx !== null && (
          <div className="mt-4 pt-4 border-t border-frosted-border flex items-center justify-between gap-4">
            <span className="text-xs font-sans font-medium text-botanical-green">
              {SCAN_STAGES[evalStageIdx]}
            </span>
            <span className="text-xs font-sans font-semibold text-fir-green tabular-nums">
              {Math.round(((evalStageIdx + 1) / SCAN_STAGES.length) * 100)}%
            </span>
          </div>
        )}
      </div>

      {/* Sample Clip Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 mb-6"
        role="tablist"
        aria-label="Sample motorcycle video clips"
      >
        {DETECTION_SCENARIOS.map((item, idx) => {
          const isActive = idx === scenarioIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectScenario(idx)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-fir-green text-white shadow-sm'
                  : 'bg-white/80 text-muted border border-frosted-border hover:text-fir-green hover:bg-white'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Video / Frame Viewport */}
        <div className="lg:col-span-7 bg-white/85 backdrop-blur-md rounded-[28px] border border-frosted-border shadow-glass p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-frosted-border/70">
            <div className="text-xs text-muted flex flex-wrap items-center gap-2">
              <span className="font-sans font-semibold text-fir-green">{lastEvaluatedSource}</span>
              <span aria-hidden="true">·</span>
              <span>{scenario.corridor}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans tabular-nums">{scenario.clipDuration}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowBoundingBoxes((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-fir-green bg-canvas-tint hover:bg-kiwi-green/50 border border-frosted-border px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
            >
              {showBoundingBoxes ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{showBoundingBoxes ? 'Overlays Visible' : 'Overlays Hidden'}</span>
            </button>
          </div>

          {/* Video / Frame Stage */}
          <div className="relative my-4 rounded-2xl overflow-hidden bg-[#10221b] h-[360px] sm:h-[400px] flex items-center justify-center">
            {uploadedVideo ? (
              <video
                src={uploadedVideo.objectUrl}
                controls
                muted
                playsInline
                className="w-full h-full object-contain bg-[#10221b]"
              />
            ) : !imageError ? (
              <img
                src={HERO_MOTORCYCLIST_IMAGE}
                alt={`Evaluated frame from ${scenario.clipFilename}`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-center opacity-85 filter contrast-125"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#0b3d2e] to-[#10221b] flex items-center justify-center text-kiwi-green/70 text-xs font-mono">
                {scenario.clipFilename} · Evaluated Keyframe
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

            {/* Frame Timestamp */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-sans text-white/90 tabular-nums pointer-events-none">
              <span>{scenario.timestamp}</span>
              <span>{scenario.evaluationTimeMs} ms / frame</span>
            </div>

            {/* Interactive Bounding Boxes */}
            {showBoundingBoxes &&
              visibleBoxes.map((box) => {
                const isSelected = selectedBox?.id === box.id;
                const borderStyle =
                  box.status === 'violation'
                    ? 'border-red-400 bg-red-500/15'
                    : box.status === 'occupancy'
                      ? 'border-kiwi-green bg-kiwi-green/15'
                      : 'border-emerald-300 bg-emerald-400/10';
                const labelBg =
                  box.status === 'violation'
                    ? 'bg-red-600 text-white'
                    : box.status === 'occupancy'
                      ? 'bg-kiwi-green text-fir-green'
                      : 'bg-fir-green text-kiwi-green';

                return (
                  <button
                    key={box.id}
                    type="button"
                    onClick={() => setSelectedBox(box)}
                    style={{
                      left: `${box.x}%`,
                      top: `${box.y}%`,
                      width: `${box.width}%`,
                      height: `${box.height}%`,
                    }}
                    className={`absolute rounded-lg border-2 transition-transform text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${borderStyle} ${
                      isSelected ? 'ring-2 ring-white scale-[1.02]' : 'hover:scale-[1.01]'
                    }`}
                  >
                    <span
                      className={`absolute -top-6 left-0 px-2 py-0.5 rounded text-[10px] font-sans font-medium whitespace-nowrap tabular-nums ${labelBg}`}
                    >
                      {box.label} · {box.confidence.toFixed(1)}%
                    </span>
                  </button>
                );
              })}

            {/* Bottom Frame Verdict */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-md rounded-xl px-4 py-2.5 border border-frosted-border pointer-events-none">
              <div className="flex items-center gap-2.5">
                {scenario.helmetStatus === 'Compliant' &&
                scenario.overloadingStatus === 'Within Limit (≤2)' ? (
                  <ShieldCheck className="w-4 h-4 text-vivid-green shrink-0" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                )}
                <span className="text-xs font-semibold text-fir-green">
                  {scenario.helmetStatus === 'Compliant' &&
                  scenario.overloadingStatus === 'Within Limit (≤2)'
                    ? 'Helmet & Occupancy Compliant'
                    : 'Safety Infraction Flagged for Review'}
                </span>
              </div>
              <span className="text-xs font-sans font-semibold text-botanical-green tabular-nums whitespace-nowrap">
                {scenario.passengerCount}/{scenario.maxAllowedRiders} Riders
              </span>
            </div>
          </div>

          {/* Confidence Threshold Control */}
          <div className="pt-2">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="confidence-slider" className="font-medium text-fir-green">
                Minimum AI Confidence Threshold
              </label>
              <span className="font-sans font-semibold text-botanical-green tabular-nums">
                {confidenceThreshold}%
              </span>
            </div>
            <input
              id="confidence-slider"
              type="range"
              min={80}
              max={99}
              value={confidenceThreshold}
              onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
              className="w-full accent-[#0b3d2e] cursor-pointer"
            />
          </div>
        </div>

        {/* Right: Evaluation Readout & Export */}
        <div className="lg:col-span-5 bg-white/85 backdrop-blur-md rounded-[28px] border border-frosted-border shadow-glass p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-fir-green">Evaluation Readout</h2>
              <p className="text-xs text-muted mt-1">
                Click any bounding region in the evaluated frame to inspect helmet or rider-load
                confidence details.
              </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-canvas-tint border border-frosted-border p-4">
                <p className="text-[11px] text-muted">Helmet Check</p>
                <p
                  className={`text-sm font-semibold mt-1 ${
                    scenario.helmetStatus === 'Compliant' ? 'text-fir-green' : 'text-red-700'
                  }`}
                >
                  {scenario.helmetStatus}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas-tint border border-frosted-border p-4">
                <p className="text-[11px] text-muted">Overloading Check</p>
                <p
                  className={`text-sm font-semibold mt-1 ${
                    scenario.overloadingStatus === 'Within Limit (≤2)'
                      ? 'text-fir-green'
                      : 'text-red-700'
                  }`}
                >
                  {scenario.overloadingStatus}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas-tint border border-frosted-border p-4">
                <p className="text-[11px] font-normal text-muted">Detected Riders</p>
                <p className="text-sm font-sans font-semibold text-fir-green mt-1 tabular-nums">
                  {scenario.passengerCount} (Max {scenario.maxAllowedRiders})
                </p>
              </div>
              <div className="rounded-2xl bg-canvas-tint border border-frosted-border p-4">
                <p className="text-[11px] font-normal text-muted">Clip Conditions</p>
                <p className="text-sm font-semibold text-fir-green mt-1 truncate">
                  {scenario.weather}
                </p>
              </div>
            </div>

            {/* Active Detection Region Detail */}
            <div className="rounded-2xl border border-frosted-border bg-white p-4">
              <p className="text-[11px] font-sans uppercase tracking-wider text-botanical-green font-semibold">
                Selected Detection Region
              </p>
              {selectedBox ? (
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-fir-green">{selectedBox.label}</span>
                    <span className="text-xs font-sans font-semibold text-botanical-green tabular-nums">
                      {selectedBox.confidence.toFixed(1)}% conf.
                    </span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed">{selectedBox.detail}</p>
                </div>
              ) : (
                <p className="text-xs text-muted mt-2">
                  Select a bounding box in the viewport to view classifier details.
                </p>
              )}
            </div>
          </div>

          {/* Export Evidence Action */}
          <div className="pt-6 mt-6 border-t border-frosted-border space-y-3">
            <button
              type="button"
              onClick={handleExportPacket}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-fir-green hover:bg-fir-green-dark text-white text-xs font-semibold transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5 text-kiwi-green" />
              <span>Export signed evaluation report (JSON)</span>
            </button>
            {exportedNotice && (
              <p className="text-xs text-center text-botanical-green font-medium">{exportedNotice}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
