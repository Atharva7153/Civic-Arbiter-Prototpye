import { Case } from '@/types/case';

// Helper function to create dates relative to now
const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);
const hoursAgo = (hours: number) => new Date(Date.now() - hours * 60 * 60 * 1000);
const hoursFromNow = (hours: number) => new Date(Date.now() + hours * 60 * 60 * 1000);

export const hardcodedCases: Case[] = [
  {
    id: 'CASE-001',
    timestamp: daysAgo(15),
    location: {
      latitude: 28.6139,
      longitude: 77.2090,
      address: 'Connaught Place, Central Delhi',
      ward: 'Ward 12',
      zone: 'Central Zone'
    },
    imageUrl: '/images/pothole1.jpg',
    description: 'Large pothole on main road causing traffic disruption and vehicle damage',
    aiEvaluation: {
      category: 'damaged-road',
      riskType: 'safety',
      severity: 'high',
      urgency: 'short-term',
      responsibilityClass: 'ward-level',
      reasoning: 'High traffic area with significant safety risk. Multiple vehicles damaged. Requires immediate attention to prevent accidents.',
      confidenceScore: 0.92
    },
    priorityScore: 87,
    escalationLevel: 3,
    resolutionStatus: 'pending',
    escalationHistory: [
      {
        timestamp: daysAgo(15),
        fromLevel: 0,
        toLevel: 1,
        reason: 'Initial registration and evaluation',
        timeAtPreviousLevel: 0
      },
      {
        timestamp: daysAgo(10),
        fromLevel: 1,
        toLevel: 2,
        reason: 'Urgency window exceeded without action',
        timeAtPreviousLevel: 120
      },
      {
        timestamp: daysAgo(5),
        fromLevel: 2,
        toLevel: 3,
        reason: 'High-risk neglect threshold reached',
        timeAtPreviousLevel: 120
      }
    ],
    createdAt: daysAgo(15),
    updatedAt: hoursAgo(2),
    urgencyDeadline: daysAgo(13),
    assignedAuthority: 'Central Delhi PWD'
  },
  {
    id: 'CASE-002',
    timestamp: daysAgo(3),
    location: {
      latitude: 28.5355,
      longitude: 77.3910,
      address: 'Sector 18, Noida',
      ward: 'Ward 45',
      zone: 'East Zone'
    },
    description: 'Overflowing garbage bins and waste accumulation near residential area',
    aiEvaluation: {
      category: 'waste-accumulation',
      riskType: 'health',
      severity: 'medium',
      urgency: 'short-term',
      responsibilityClass: 'local',
      reasoning: 'Health hazard due to waste accumulation. Potential for disease spread. Requires clearance within 48 hours.',
      confidenceScore: 0.88
    },
    priorityScore: 72,
    escalationLevel: 1,
    resolutionStatus: 'in-progress',
    escalationHistory: [
      {
        timestamp: daysAgo(3),
        fromLevel: 0,
        toLevel: 1,
        reason: 'Active case within urgency window',
        timeAtPreviousLevel: 0
      }
    ],
    createdAt: daysAgo(3),
    updatedAt: hoursAgo(6),
    urgencyDeadline: hoursFromNow(18),
    assignedAuthority: 'Noida Municipal Corporation'
  },
  {
    id: 'CASE-003',
    timestamp: daysAgo(1),
    location: {
      latitude: 28.7041,
      longitude: 77.1025,
      address: 'Model Town, North Delhi',
      ward: 'Ward 8',
      zone: 'North Zone'
    },
    imageUrl: '/images/water-leak.jpg',
    description: 'Major water pipeline burst causing flooding and water wastage',
    aiEvaluation: {
      category: 'water-leakage',
      riskType: 'infrastructure',
      severity: 'critical',
      urgency: 'immediate',
      responsibilityClass: 'emergency',
      reasoning: 'Critical infrastructure failure. Massive water wastage and property damage. Requires immediate emergency response.',
      confidenceScore: 0.95
    },
    priorityScore: 98,
    escalationLevel: 4,
    resolutionStatus: 'in-progress',
    escalationHistory: [
      {
        timestamp: daysAgo(1),
        fromLevel: 0,
        toLevel: 4,
        reason: 'Critical emergency case - direct escalation to highest level',
        timeAtPreviousLevel: 0
      }
    ],
    createdAt: daysAgo(1),
    updatedAt: hoursAgo(1),
    urgencyDeadline: hoursAgo(22),
    assignedAuthority: 'Delhi Jal Board Emergency Unit'
  },
  {
    id: 'CASE-004',
    timestamp: daysAgo(7),
    location: {
      latitude: 28.5494,
      longitude: 77.2501,
      address: 'Saket, South Delhi',
      ward: 'Ward 28',
      zone: 'South Zone'
    },
    description: 'Non-functional street lights in residential colony',
    aiEvaluation: {
      category: 'street-lighting',
      riskType: 'safety',
      severity: 'medium',
      urgency: 'medium-term',
      responsibilityClass: 'local',
      reasoning: 'Safety concern for evening/night hours. Moderate risk of crime increase. Should be addressed within a week.',
      confidenceScore: 0.85
    },
    priorityScore: 65,
    escalationLevel: 2,
    resolutionStatus: 'pending',
    escalationHistory: [
      {
        timestamp: daysAgo(7),
        fromLevel: 0,
        toLevel: 1,
        reason: 'Initial registration and evaluation',
        timeAtPreviousLevel: 0
      },
      {
        timestamp: daysAgo(3),
        fromLevel: 1,
        toLevel: 2,
        reason: 'Urgency window exceeded',
        timeAtPreviousLevel: 96
      }
    ],
    createdAt: daysAgo(7),
    updatedAt: daysAgo(1),
    urgencyDeadline: daysAgo(2),
    assignedAuthority: 'South Delhi Municipal Corporation'
  },
  {
    id: 'CASE-005',
    timestamp: hoursAgo(12),
    location: {
      latitude: 28.6692,
      longitude: 77.4538,
      address: 'Indirapuram, Ghaziabad',
      ward: 'Ward 52',
      zone: 'East Zone'
    },
    imageUrl: '/images/unsafe-wall.jpg',
    description: 'Collapsing boundary wall near school premises poses immediate danger',
    aiEvaluation: {
      category: 'unsafe-infrastructure',
      riskType: 'safety',
      severity: 'critical',
      urgency: 'immediate',
      responsibilityClass: 'emergency',
      reasoning: 'Structural collapse risk near educational institution. High probability of casualties if not addressed immediately. Emergency response required.',
      confidenceScore: 0.97
    },
    priorityScore: 99,
    escalationLevel: 4,
    resolutionStatus: 'in-progress',
    escalationHistory: [
      {
        timestamp: hoursAgo(12),
        fromLevel: 0,
        toLevel: 4,
        reason: 'Critical safety hazard requiring immediate emergency intervention',
        timeAtPreviousLevel: 0
      }
    ],
    createdAt: hoursAgo(12),
    updatedAt: hoursAgo(2),
    urgencyDeadline: hoursAgo(10),
    assignedAuthority: 'Ghaziabad Development Authority'
  },
  {
    id: 'CASE-006',
    timestamp: daysAgo(20),
    location: {
      latitude: 28.6304,
      longitude: 77.2177,
      address: 'Karol Bagh, Central Delhi',
      ward: 'Ward 15',
      zone: 'Central Zone'
    },
    description: 'Blocked drainage system causing water logging during rain',
    aiEvaluation: {
      category: 'drainage',
      riskType: 'infrastructure',
      severity: 'high',
      urgency: 'short-term',
      responsibilityClass: 'ward-level',
      reasoning: 'Recurring drainage issue affecting multiple households. Health and property damage risk. Requires systematic clearance.',
      confidenceScore: 0.89
    },
    priorityScore: 81,
    escalationLevel: 3,
    resolutionStatus: 'pending',
    escalationHistory: [
      {
        timestamp: daysAgo(20),
        fromLevel: 0,
        toLevel: 1,
        reason: 'Initial registration',
        timeAtPreviousLevel: 0
      },
      {
        timestamp: daysAgo(15),
        fromLevel: 1,
        toLevel: 2,
        reason: 'Exceeded urgency deadline',
        timeAtPreviousLevel: 120
      },
      {
        timestamp: daysAgo(8),
        fromLevel: 2,
        toLevel: 3,
        reason: 'Chronic neglect pattern detected',
        timeAtPreviousLevel: 168
      }
    ],
    createdAt: daysAgo(20),
    updatedAt: hoursAgo(4),
    urgencyDeadline: daysAgo(18),
    assignedAuthority: 'Central Delhi PWD'
  },
  {
    id: 'CASE-007',
    timestamp: daysAgo(2),
    location: {
      latitude: 28.4595,
      longitude: 77.0266,
      address: 'Gurgaon Sector 29',
      ward: 'Ward 72',
      zone: 'South Zone'
    },
    description: 'Illegal dumping of construction waste on public land',
    aiEvaluation: {
      category: 'waste-accumulation',
      riskType: 'health',
      severity: 'medium',
      urgency: 'short-term',
      responsibilityClass: 'local',
      reasoning: 'Environmental violation with moderate health impact. Requires removal and enforcement action against violators.',
      confidenceScore: 0.83
    },
    priorityScore: 68,
    escalationLevel: 1,
    resolutionStatus: 'pending',
    escalationHistory: [
      {
        timestamp: daysAgo(2),
        fromLevel: 0,
        toLevel: 1,
        reason: 'Active case within urgency window',
        timeAtPreviousLevel: 0
      }
    ],
    createdAt: daysAgo(2),
    updatedAt: hoursAgo(8),
    urgencyDeadline: hoursFromNow(36),
    assignedAuthority: 'MCG Gurgaon'
  },
  {
    id: 'CASE-008',
    timestamp: hoursAgo(6),
    location: {
      latitude: 28.5355,
      longitude: 77.3910,
      address: 'Sector 62, Noida',
      ward: 'Ward 47',
      zone: 'East Zone'
    },
    description: 'Minor road crack requiring preventive maintenance',
    aiEvaluation: {
      category: 'damaged-road',
      riskType: 'infrastructure',
      severity: 'low',
      urgency: 'medium-term',
      responsibilityClass: 'local',
      reasoning: 'Early-stage road damage. Low immediate risk but could escalate if neglected. Preventive maintenance recommended.',
      confidenceScore: 0.79
    },
    priorityScore: 42,
    escalationLevel: 0,
    resolutionStatus: 'pending',
    escalationHistory: [],
    createdAt: hoursAgo(6),
    updatedAt: hoursAgo(6),
    urgencyDeadline: hoursFromNow(162),
    assignedAuthority: 'Noida Authority'
  },
  {
    id: 'CASE-009',
    timestamp: daysAgo(30),
    location: {
      latitude: 28.6139,
      longitude: 77.2090,
      address: 'Barakhamba Road, Central Delhi',
      ward: 'Ward 12',
      zone: 'Central Zone'
    },
    imageUrl: '/images/hazard.jpg',
    description: 'Open manhole cover in busy pedestrian area',
    aiEvaluation: {
      category: 'public-safety-hazard',
      riskType: 'safety',
      severity: 'critical',
      urgency: 'immediate',
      responsibilityClass: 'emergency',
      reasoning: 'Severe safety hazard with high probability of fatal accidents. Requires immediate cordoning and repair.',
      confidenceScore: 0.96
    },
    priorityScore: 95,
    escalationLevel: 4,
    resolutionStatus: 'pending',
    escalationHistory: [
      {
        timestamp: daysAgo(30),
        fromLevel: 0,
        toLevel: 4,
        reason: 'Critical public safety emergency',
        timeAtPreviousLevel: 0
      }
    ],
    createdAt: daysAgo(30),
    updatedAt: hoursAgo(3),
    urgencyDeadline: daysAgo(30),
    assignedAuthority: 'NDMC Delhi'
  },
  {
    id: 'CASE-010',
    timestamp: daysAgo(5),
    location: {
      latitude: 28.7041,
      longitude: 77.1025,
      address: 'Ashok Vihar, North Delhi',
      ward: 'Ward 9',
      zone: 'North Zone'
    },
    description: 'Park maintenance required - broken benches and overgrown vegetation',
    aiEvaluation: {
      category: 'other',
      riskType: 'inconvenience',
      severity: 'low',
      urgency: 'medium-term',
      responsibilityClass: 'local',
      reasoning: 'Quality of life issue with low immediate risk. Routine maintenance can be scheduled within normal workflow.',
      confidenceScore: 0.76
    },
    priorityScore: 38,
    escalationLevel: 1,
    resolutionStatus: 'pending',
    escalationHistory: [
      {
        timestamp: daysAgo(5),
        fromLevel: 0,
        toLevel: 1,
        reason: 'Standard case processing',
        timeAtPreviousLevel: 0
      }
    ],
    createdAt: daysAgo(5),
    updatedAt: daysAgo(2),
    urgencyDeadline: hoursFromNow(84),
    assignedAuthority: 'North Delhi Municipal Corporation'
  },
  {
    id: 'CASE-011',
    timestamp: daysAgo(12),
    location: {
      latitude: 28.5494,
      longitude: 77.2501,
      address: 'Mehrauli, South Delhi',
      ward: 'Ward 29',
      zone: 'South Zone'
    },
    description: 'Damaged traffic signal causing congestion',
    aiEvaluation: {
      category: 'public-safety-hazard',
      riskType: 'safety',
      severity: 'high',
      urgency: 'short-term',
      responsibilityClass: 'ward-level',
      reasoning: 'Traffic management system failure. Accident risk and congestion. Requires urgent repair.',
      confidenceScore: 0.91
    },
    priorityScore: 84,
    escalationLevel: 2,
    resolutionStatus: 'pending',
    escalationHistory: [
      {
        timestamp: daysAgo(12),
        fromLevel: 0,
        toLevel: 1,
        reason: 'Initial registration',
        timeAtPreviousLevel: 0
      },
      {
        timestamp: daysAgo(7),
        fromLevel: 1,
        toLevel: 2,
        reason: 'Urgency window exceeded',
        timeAtPreviousLevel: 120
      }
    ],
    createdAt: daysAgo(12),
    updatedAt: hoursAgo(5),
    urgencyDeadline: daysAgo(10),
    assignedAuthority: 'Delhi Traffic Police'
  },
  {
    id: 'CASE-012',
    timestamp: hoursAgo(24),
    location: {
      latitude: 28.6692,
      longitude: 77.4538,
      address: 'Vaishali, Ghaziabad',
      ward: 'Ward 51',
      zone: 'East Zone'
    },
    description: 'Stray dog menace in residential area',
    aiEvaluation: {
      category: 'public-safety-hazard',
      riskType: 'safety',
      severity: 'medium',
      urgency: 'medium-term',
      responsibilityClass: 'local',
      reasoning: 'Animal safety concern with moderate risk. Requires coordinated capture and rehabilitation effort.',
      confidenceScore: 0.81
    },
    priorityScore: 58,
    escalationLevel: 0,
    resolutionStatus: 'pending',
    escalationHistory: [],
    createdAt: hoursAgo(24),
    updatedAt: hoursAgo(24),
    urgencyDeadline: hoursFromNow(120),
    assignedAuthority: 'Ghaziabad Municipal Corporation'
  }
];

export function getCaseById(id: string): Case | undefined {
  return hardcodedCases.find(c => c.id === id);
}

export function getCasesByStatus(status: string) {
  return hardcodedCases.filter(c => c.resolutionStatus === status);
}

export function getCasesByEscalationLevel(level: number) {
  return hardcodedCases.filter(c => c.escalationLevel === level);
}

export function getCasesByZone(zone: string) {
  return hardcodedCases.filter(c => c.location.zone === zone);
}
