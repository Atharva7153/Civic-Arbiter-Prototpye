import { Case, Severity, RiskType, Urgency } from '@/types/case';

/**
 * Calculate civic priority score for a case
 * Score ranges from 0-100
 */
export function calculatePriorityScore(caseData: Case): number {
  let score = 0;

  // Severity weight (0-40 points)
  const severityWeights = {
    'critical': 40,
    'high': 30,
    'medium': 20,
    'low': 10
  };
  score += severityWeights[caseData.aiEvaluation.severity];

  // Risk type weight (0-25 points)
  const riskWeights = {
    'safety': 25,
    'health': 20,
    'infrastructure': 15,
    'inconvenience': 5
  };
  score += riskWeights[caseData.aiEvaluation.riskType];

  // Urgency weight (0-20 points)
  const urgencyWeights = {
    'immediate': 20,
    'short-term': 15,
    'medium-term': 10
  };
  score += urgencyWeights[caseData.aiEvaluation.urgency];

  // Time unresolved factor (0-10 points)
  const hoursUnresolved = (Date.now() - caseData.createdAt.getTime()) / (1000 * 60 * 60);
  const daysUnresolved = hoursUnresolved / 24;
  
  if (daysUnresolved > 20) {
    score += 10;
  } else if (daysUnresolved > 10) {
    score += 7;
  } else if (daysUnresolved > 5) {
    score += 5;
  } else if (daysUnresolved > 2) {
    score += 3;
  } else {
    score += 1;
  }

  // Escalation level bonus (0-5 points)
  score += caseData.escalationLevel;

  return Math.min(100, Math.round(score));
}

/**
 * Sort cases by priority score (highest first)
 */
export function sortByPriority(cases: Case[]): Case[] {
  return [...cases].sort((a, b) => b.priorityScore - a.priorityScore);
}

/**
 * Get priority level label
 */
export function getPriorityLabel(score: number): string {
  if (score >= 90) return 'Critical Priority';
  if (score >= 75) return 'High Priority';
  if (score >= 50) return 'Medium Priority';
  return 'Low Priority';
}

/**
 * Get priority color for UI
 */
export function getPriorityColor(score: number): string {
  if (score >= 90) return '#DC2626'; // red-600
  if (score >= 75) return '#EA580C'; // orange-600
  if (score >= 50) return '#D97706'; // amber-600
  return '#65A30D'; // lime-600
}
