import type {
  DeploymentCaseStudy,
  DetectionScenario,
  HowItWorksStep,
  InfoArticle,
  IntegrationConnector,
} from '../types';

export const HERO_MOTORCYCLIST_IMAGE =
  '/src/assets/images/hero_motorcyclist_monochrome_1797016472429.jpg';

export const HERO_HORIZON_BG =
  '/src/assets/images/hero_urban_horizon_1797016586308.jpg';

export const ARC_STEP_IMAGES = [
  '/src/assets/images/arc_card_intersection_1797016585688.jpg',
  '/src/assets/images/arc_card_helmet_riders_1797016585919.jpg',
  '/src/assets/images/hero_urban_horizon_1797016586308.jpg',
];

export const CTA_HIGHWAY_BG =
  '/src/assets/images/cta_dusk_highway_1797016586662.jpg';

export const SAMPLE_ACCESS_KEYS = [
  { key: 'MG-GOV-2026', label: 'Municipal Transit Pilot' },
  { key: 'MG-ENT-PILOT', label: 'Enterprise Fleet Audit' },
];

export function isValidAccessKey(rawKey: string): boolean {
  const normalized = rawKey.trim().toUpperCase();
  if (normalized === 'MG-GOV-2026' || normalized === 'MG-ENT-PILOT') {
    return true;
  }
  return /^MG-[A-Z0-9-]{5,}$/.test(normalized);
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    id: 'step-01',
    stepNumber: 'Step 01',
    title: 'Upload recorded footage',
    summary:
      'Submit recorded intersection, patrol, or gantry video files via our encrypted portal or batch archive connector—no live camera streaming required.',
    readTime: 'MP4, MOV, AVI & MKV',
    technicalHighlights: [
      'Zero live-network integration or street hardware changes—upload archived or newly exported video clips directly.',
      'Supports 720p to 4K recordings across MP4, MOV, AVI, and MKV containers with automatic frame extraction.',
      'Encrypted TLS 1.3 transfer and optional on-premise ingestion keep sensitive agency footage inside institutional boundaries.',
    ],
    protocols: ['Encrypted Web Upload', 'AWS S3 / GCS Sync', 'SFTP Drop', 'SHA-256 Ingest'],
    latencyTarget: 'Batch & single-clip ready',
    architectureNote:
      'Uploaded files are hashed on receipt, sampled at calibrated frame intervals, and routed exclusively to MotoGuard helmet and occupancy evaluation workers.',
  },
  {
    id: 'step-02',
    stepNumber: 'Step 02',
    title: 'AI evaluates helmets & load',
    summary:
      'Specialized vision models inspect every frame to verify rider and pillion helmet compliance and flag overloaded motorcycles carrying 3 or more riders.',
    readTime: '99.4% verified precision',
    technicalHighlights: [
      'Multi-stage rider-to-motorcycle association separates driver and pillion head regions for accurate helmet checks.',
      'Passenger occupancy counter isolates two-wheelers carrying three or more riders or unsafe cargo-seat overloading.',
      'Dual-frame consensus eliminates false flags caused by sun glare, visors, motion blur, or overlapping vehicles.',
    ],
    protocols: ['Helmet Check v4', 'Occupancy Counter', 'Pillion Verification', 'Multi-Frame Audit'],
    latencyTarget: '140 ms per keyframe',
    architectureNote:
      'MotoGuard focuses strictly on protective helmet verification and motorcycle overloading, keeping evaluation precision consistently high across day and dusk clips.',
  },
  {
    id: 'step-03',
    stepNumber: 'Step 03',
    title: 'Export audit & evidence',
    summary:
      'Download tamper-evident evaluation reports with frame timestamps, tight bounding crops, and SHA-256 custody manifests for official review.',
    readTime: 'CJIS-ready custody',
    technicalHighlights: [
      'Produces a SHA-256 signed evidence bundle containing full-scene context, helmet status, and rider count crops.',
      'Human-in-the-loop review queue lets authorized traffic analysts confirm, annotate, or dismiss flags rapidly.',
      'Exports structured JSON, CSV, and PDF packets ready for municipal ticketing or internal safety audits.',
    ],
    protocols: ['SHA-256 Manifest', 'JSON / CSV Export', 'PDF Case Packet', 'Webhook Dispatch'],
    latencyTarget: '1.6 s report seal',
    architectureNote:
      'Compliant clips are automatically purged on configurable schedules while flagged violation segments remain encrypted for authorized agency review.',
  },
];

export const DETECTION_SCENARIOS: DetectionScenario[] = [
  {
    id: 'scenario-compliant',
    name: 'Clip 01 · Compliant Helmet & Load',
    clipFilename: 'arterial_north_0814.mp4',
    clipDuration: '00:18 · 1080p',
    corridor: '5th Ave & Pine St Intersection',
    timestamp: '2026-12-11 08:14:22.410 UTC',
    weather: 'Light Morning Fog · 64% Humidity',
    helmetStatus: 'Compliant',
    overloadingStatus: 'Within Limit (≤2)',
    passengerCount: 1,
    maxAllowedRiders: 2,
    evaluationTimeMs: 132,
    boxes: [
      {
        id: 'b-helmet',
        label: 'Full-Face Helmet',
        confidence: 99.4,
        status: 'compliant',
        x: 42,
        y: 12,
        width: 17,
        height: 18,
        detail: 'Protective helmet shell geometry verified across 8 consecutive frames.',
      },
      {
        id: 'b-rider',
        label: '1 Rider · Within Limit',
        confidence: 98.9,
        status: 'occupancy',
        x: 33,
        y: 28,
        width: 34,
        height: 46,
        detail: 'Occupancy count 1 of 2 allowed riders · No overloading violation.',
      },
    ],
  },
  {
    id: 'scenario-no-helmet',
    name: 'Clip 02 · Unhelmeted Rider Flagged',
    clipFilename: 'overpass_west_0819.mov',
    clipDuration: '00:24 · 4K',
    corridor: 'Market Blvd & 14th St',
    timestamp: '2026-12-11 08:19:05.112 UTC',
    weather: 'Overcast Dry · Daylight',
    helmetStatus: 'Rider Unhelmeted',
    overloadingStatus: 'Within Limit (≤2)',
    passengerCount: 1,
    maxAllowedRiders: 2,
    evaluationTimeMs: 141,
    boxes: [
      {
        id: 'b-no-helmet',
        label: 'No Helmet Detected',
        confidence: 99.6,
        status: 'violation',
        x: 41,
        y: 11,
        width: 18,
        height: 19,
        detail: 'Unprotected rider head contour flagged across 6 consecutive keyframes.',
      },
      {
        id: 'b-rider-2',
        label: '1 Rider · Load Compliant',
        confidence: 99.1,
        status: 'occupancy',
        x: 31,
        y: 29,
        width: 38,
        height: 45,
        detail: 'Single rider confirmed (1/2 capacity) · Helmet violation packet queued.',
      },
    ],
  },
  {
    id: 'scenario-overloaded',
    name: 'Clip 03 · Overloaded (3 Riders) & Pillion',
    clipFilename: 'harbor_approach_0827.mp4',
    clipDuration: '00:32 · 1080p',
    corridor: 'Harbor Approach Checkpoint',
    timestamp: '2026-12-11 08:27:49.885 UTC',
    weather: 'Clear Daylight · High Contrast',
    helmetStatus: 'Pillion Unhelmeted',
    overloadingStatus: 'Overloaded (3+ Riders)',
    passengerCount: 3,
    maxAllowedRiders: 2,
    evaluationTimeMs: 148,
    boxes: [
      {
        id: 'b-pillion-head',
        label: 'Pillion Unhelmeted',
        confidence: 98.8,
        status: 'violation',
        x: 44,
        y: 13,
        width: 19,
        height: 18,
        detail: 'Secondary passenger cranial contour shows no protective helmet.',
      },
      {
        id: 'b-overload',
        label: 'Overloaded · 3 Riders',
        confidence: 99.2,
        status: 'violation',
        x: 29,
        y: 31,
        width: 41,
        height: 43,
        detail: '3 riders detected on single motorcycle (exceeds 2-rider legal limit).',
      },
    ],
  },
];

export const INTEGRATION_CONNECTORS: IntegrationConnector[] = [
  {
    id: 'web-upload-portal',
    name: 'Encrypted Video Upload Portal',
    category: 'Video Upload',
    protocol: 'Chunked HTTPS / TLS 1.3',
    throughput: 'Up to 4 GB per clip',
    description:
      'Browser-based drag-and-drop uploader for municipal safety analysts and enterprise compliance officers submitting recorded clips.',
    sampleEndpoint: 'https://ingest.motoguard.io/v2/uploads/presign',
  },
  {
    id: 's3-sftp-batch',
    name: 'S3, GCS & SFTP Batch Archive Sync',
    category: 'Batch Archive',
    protocol: 'S3 Event Hook / SFTP Polling',
    throughput: '1,200 clips / hour',
    description:
      'Automatically pulls archived intersection and bodycam/dashcam exports from institutional object buckets on scheduled intervals.',
    sampleEndpoint: 's3://metro-dot-archives/motorcycle-audits/2026-12/',
  },
  {
    id: 'citation-webhook',
    name: 'Municipal Evidence & Audit API',
    category: 'Citation Export',
    protocol: 'REST JSON + Signed PDF Bundle',
    throughput: '1.6 s packet seal',
    description:
      'Delivers tamper-evident helmet and overloading violation summaries with frame crops and SHA-256 custody manifests to agency case systems.',
    sampleEndpoint: 'https://records.metro-dot.gov/ingest/v1/evaluations',
  },
  {
    id: 'airgapped-appliance',
    name: 'Air-Gapped On-Premise Evaluator',
    category: 'On-Premise Appliance',
    protocol: 'Signed OCI Container / Offline Bundle',
    throughput: '140 ms / frame local',
    description:
      'Deploys inside sovereign government data centers with zero outbound internet access for strictly confidential video archives.',
    sampleEndpoint: 'oci://registry.motoguard.io/upload-evaluator:2026.12',
  },
];

export const DEPLOYMENT_CASE_STUDIES: DeploymentCaseStudy[] = [
  {
    id: 'dep-1',
    city: 'Austin, TX',
    region: 'North America',
    authority: 'Central Texas Mobility & Safety Bureau',
    environment: 'Urban Intersections',
    monthlyFootageHours: 420,
    timeframe: '6-month archive evaluation',
    helmetComplianceGain: '+34% helmet compliance',
    overloadingDetectionLift: '99.1% pillion occupancy accuracy',
    reviewTimeReduction: '71% faster analyst triage',
    summary:
      'Safety analysts uploaded 420 hours/month of exported arterial video clips without altering street hardware. Automated helmet and pillion screening reduced manual review from 14 hours/week to under 4 hours.',
  },
  {
    id: 'dep-2',
    city: 'Medellín Metro',
    region: 'Latin America',
    authority: 'Valle de Aburrá Transit Authority',
    environment: 'Expressway Corridors',
    monthlyFootageHours: 680,
    timeframe: '9-month corridor audit',
    helmetComplianceGain: '+41% corridor compliance',
    overloadingDetectionLift: '1,840+ overload cases flagged',
    reviewTimeReduction: '64% lower review backlog',
    summary:
      'High-density two-wheeler corridors evaluated through nightly batch uploads to flag unhelmeted riders and 3+ passenger motorcycle overloading for targeted safety campaigns.',
  },
  {
    id: 'dep-3',
    city: 'Rotterdam Port Link',
    region: 'Europe',
    authority: 'Rijnmond Tunnel & Campus Logistics',
    environment: 'Bridge & Tunnel',
    monthlyFootageHours: 190,
    timeframe: '4-month enterprise pilot',
    helmetComplianceGain: '+28% protective gear adherence',
    overloadingDetectionLift: '99.5% dual-rider precision',
    reviewTimeReduction: '82% automated audit assembly',
    summary:
      'On-premise upload evaluator audits contractor two-wheeler gate recordings daily to enforce mandatory helmet rules and two-rider limits across port access roads.',
  },
];

export const FOOTER_INFO_ARTICLES: Record<string, InfoArticle> = {
  'responsible-ai': {
    id: 'responsible-ai',
    category: 'Governance & Trust',
    title: 'Responsible Computer Vision Policy',
    updatedAt: 'Updated December 2026',
    summary:
      'MotoGuard is architected strictly for motorcycle helmet verification and passenger overloading detection—never biometric facial identification.',
    points: [
      'No facial recognition embeddings or personal identity databases are ever generated or stored.',
      'Helmet detection evaluates protective shell contours, while occupancy models count seated riders per two-wheeler.',
      'Quarterly precision audits validate consistent accuracy across daylight, overcast, and dusk video uploads.',
    ],
  },
  'human-loop': {
    id: 'human-loop',
    category: 'Governance & Trust',
    title: 'Human-in-the-Loop Evidence Review',
    updatedAt: 'Updated December 2026',
    summary:
      'Every automated helmet or overloading flag is assembled as a structured draft requiring authorized agency reviewer sign-off.',
    points: [
      'Frame context view displays pre- and post-event frames alongside helmet and rider count bounding boxes.',
      'Reviewers can confirm, annotate, or dismiss flags with audit reason codes prior to issuing reports.',
      'Full decision audit trail preserves reviewer ID, timestamp, and cryptographic file checksum.',
    ],
  },
  privacy: {
    id: 'privacy',
    category: 'Governance & Trust',
    title: 'Data Privacy & Zero-Retention Options',
    updatedAt: 'Updated December 2026',
    summary:
      'Uploaded video files are processed strictly for authorized institutional evaluations with configurable retention and automatic purging.',
    points: [
      'Compliant frames without helmet or overloading infractions can be discarded automatically after evaluation.',
      'Configurable retention windows (7 to 90 days) automatically purge archived clips and dismissed drafts.',
      'Available across sovereign US/EU cloud zones or 100% air-gapped on-premise government deployments.',
    ],
  },
  cjis: {
    id: 'cjis',
    category: 'Governance & Trust',
    title: 'CJIS & Institutional Security Controls',
    updatedAt: 'Updated December 2026',
    summary:
      'Built to satisfy municipal IT, law enforcement, and enterprise compliance security baselines out of the box.',
    points: [
      'AES-256 encryption at rest and TLS 1.3 transport for every uploaded video file and exported evidence packet.',
      'Access-key evaluation sandboxes isolate test uploads from production agency workspaces.',
      'Role-based access control (RBAC) with SAML 2.0 / OIDC single sign-on and immutable SIEM audit logs.',
    ],
  },
  custody: {
    id: 'custody',
    category: 'Governance & Trust',
    title: 'Cryptographic Chain of Custody',
    updatedAt: 'Updated December 2026',
    summary:
      'Every exported evaluation packet carries a deterministic SHA-256 manifest verifying integrity from original video upload to final report.',
    points: [
      'Original uploaded video file hash is bound directly to every extracted violation frame crop.',
      'Packet verification records original clip filename, frame offset, confidence scores, and model version.',
      'Exportable in JSON, CSV, and court-ready PDF formats for municipal record archivists.',
    ],
  },
  'api-docs': {
    id: 'api-docs',
    category: 'Resources',
    title: 'Batch Upload & Webhook API Reference',
    updatedAt: 'API v2.4 · Stable',
    summary:
      'Automate recorded video submissions and retrieve helmet and overloading evaluation summaries programmatically.',
    points: [
      'POST /v2/uploads/presign — Generate an encrypted upload URL for MP4, MOV, AVI, or MKV clips.',
      'Webhook Event: evaluation.completed — Emits JSON results with helmet status, rider count, and frame crops.',
      'GET /v2/evaluations/{id}/manifest — Retrieves the SHA-256 chain-of-custody verification record.',
    ],
  },
  status: {
    id: 'status',
    category: 'Resources',
    title: 'Platform Availability & Evaluation Workers',
    updatedAt: 'Current Operational Summary',
    summary:
      'All regional batch video evaluation clusters and portal upload endpoints are operating normally with 99.98% trailing uptime.',
    points: [
      'North America (US-East / US-West): Operational · Median clip turnaround 140 ms/frame.',
      'Europe (Frankfurt / Amsterdam): Operational · Median clip turnaround 135 ms/frame.',
      'On-Premise Evaluator Registry: Operational · Latest release 2026.12.1.',
    ],
  },
  careers: {
    id: 'careers',
    category: 'Resources',
    title: 'Careers at MotoGuard',
    updatedAt: 'Open Roles · 2026',
    summary:
      'We are a focused team of computer vision engineers, infrastructure specialists, and public safety partners making motorcycle transit safer.',
    points: [
      'Senior Computer Vision Engineer (Helmet & Multi-Rider Occupancy) — Austin or Remote.',
      'Enterprise Security & Batch Ingestion Engineer — Remote.',
      'Public Sector Partnerships Lead — Government & Transit — Hybrid.',
    ],
  },
  terms: {
    id: 'terms',
    category: 'Legal',
    title: 'Terms of Service & Enterprise Licensing',
    updatedAt: 'Effective January 2026',
    summary:
      'MotoGuard access is provisioned via custom enterprise and government agreements following institutional evaluation.',
    points: [
      'Agencies retain 100% ownership of all uploaded video files, frame crops, and evaluation reports.',
      'MotoGuard never monetizes, resells, or trains public generative models on agency footage.',
      'Evaluation access keys are scoped strictly to authorized pilot testing and expire automatically.',
    ],
  },
};
