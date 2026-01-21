export type RiskType = 'safety' | 'health' | 'infrastructure' | 'inconvenience';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export type Urgency = 'immediate' | 'short-term' | 'medium-term';

export type ResponsibilityClass = 'local' | 'ward-level' | 'emergency';

export type Category = 
  | 'damaged-road' 
  | 'waste-accumulation' 
  | 'unsafe-infrastructure' 
  | 'water-leakage' 
  | 'public-safety-hazard'
  | 'street-lighting'
  | 'drainage'
  | 'other';

export type ResolutionStatus = 'pending' | 'in-progress' | 'resolved' | 'rejected';

export type EscalationLevel = 0 | 1 | 2 | 3 | 4;

export interface Location {
  latitude: number;
  longitude: number;
  address: string;
  ward?: string;
  zone?: string;
}

export interface AIEvaluation {
  category: Category;
  riskType: RiskType;
  severity: Severity;
  urgency: Urgency;
  responsibilityClass: ResponsibilityClass;
  reasoning: string;
  confidenceScore: number;
}

export interface EscalationHistory {
  timestamp: Date;
  fromLevel: EscalationLevel;
  toLevel: EscalationLevel;
  reason: string;
  timeAtPreviousLevel: number; // in hours
}

export interface Case {
  id: string;
  timestamp: Date;
  location: Location;
  imageUrl?: string;
  description: string;
  aiEvaluation: AIEvaluation;
  priorityScore: number;
  escalationLevel: EscalationLevel;
  resolutionStatus: ResolutionStatus;
  escalationHistory: EscalationHistory[];
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  assignedAuthority?: string;
  urgencyDeadline: Date;
}

export interface NeglectLedgerEntry {
  caseId: string;
  totalUnresolvedDuration: number; // in hours
  escalationTransitions: number;
  currentEscalationLevel: EscalationLevel;
  highestEscalationReached: EscalationLevel;
  timeAtEachLevel: {
    level0: number;
    level1: number;
    level2: number;
    level3: number;
    level4: number;
  };
  lastUpdated: Date;
}
