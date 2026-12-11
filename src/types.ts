export type NavSection =
  | 'overview'
  | 'how-it-works'
  | 'detection'
  | 'integrations'
  | 'deployments'
  | 'request-access';

export type FootageVolumeTier =
  | 'Up to 50 hrs / month'
  | '50–250 hrs / month'
  | '250–1,000+ hrs / month'
  | 'Air-Gapped On-Premise';

export interface HowItWorksStep {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  readTime: string;
  technicalHighlights: string[];
  protocols: string[];
  latencyTarget: string;
  architectureNote: string;
}

export interface DetectionBox {
  id: string;
  label: string;
  confidence: number;
  status: 'compliant' | 'violation' | 'occupancy';
  x: number;
  y: number;
  width: number;
  height: number;
  detail: string;
}

export interface DetectionScenario {
  id: string;
  name: string;
  clipFilename: string;
  clipDuration: string;
  corridor: string;
  timestamp: string;
  weather: string;
  helmetStatus: 'Compliant' | 'Rider Unhelmeted' | 'Pillion Unhelmeted';
  overloadingStatus: 'Within Limit (≤2)' | 'Overloaded (3+ Riders)';
  passengerCount: number;
  maxAllowedRiders: number;
  evaluationTimeMs: number;
  boxes: DetectionBox[];
}

export interface IntegrationConnector {
  id: string;
  name: string;
  category: 'Video Upload' | 'Batch Archive' | 'Citation Export' | 'On-Premise Appliance';
  protocol: string;
  throughput: string;
  description: string;
  sampleEndpoint: string;
}

export interface DeploymentCaseStudy {
  id: string;
  city: string;
  region: string;
  authority: string;
  environment: 'Urban Intersections' | 'Expressway Corridors' | 'Bridge & Tunnel';
  monthlyFootageHours: number;
  timeframe: string;
  helmetComplianceGain: string;
  overloadingDetectionLift: string;
  reviewTimeReduction: string;
  summary: string;
}

export interface AccessRequestPayload {
  dateLabel: string;
  dayNumber: string;
  timeSlot: string;
  email: string;
  organization: string;
  footageVolume: FootageVolumeTier;
}

export interface InfoArticle {
  id: string;
  category: string;
  title: string;
  updatedAt: string;
  summary: string;
  points: string[];
}
