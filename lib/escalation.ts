import { Case, EscalationLevel, EscalationHistory } from '@/types/case';

/**
 * Determine if a case should be escalated
 */
export function shouldEscalate(caseData: Case): boolean {
  const now = Date.now();
  const hoursUnresolved = (now - caseData.createdAt.getTime()) / (1000 * 60 * 60);
  const urgencyPassed = now > caseData.urgencyDeadline.getTime();

  // Critical cases that are overdue
  if (caseData.aiEvaluation.severity === 'critical' && urgencyPassed && caseData.escalationLevel < 4) {
    return true;
  }

  // High severity cases overdue by more than 48 hours
  if (caseData.aiEvaluation.severity === 'high' && urgencyPassed && hoursUnresolved > 48 && caseData.escalationLevel < 3) {
    return true;
  }

  // Medium severity cases overdue by more than 7 days
  if (caseData.aiEvaluation.severity === 'medium' && hoursUnresolved > 168 && caseData.escalationLevel < 2) {
    return true;
  }

  // Any case unresolved for more than 30 days
  if (hoursUnresolved > 720 && caseData.escalationLevel < 4) {
    return true;
  }

  return false;
}

/**
 * Calculate next escalation level
 */
export function getNextEscalationLevel(currentLevel: EscalationLevel, severity: string): EscalationLevel {
  if (severity === 'critical') {
    return 4 as EscalationLevel;
  }
  
  const nextLevel = Math.min(4, currentLevel + 1);
  return nextLevel as EscalationLevel;
}

/**
 * Get escalation reason
 */
export function getEscalationReason(caseData: Case, newLevel: EscalationLevel): string {
  const hoursUnresolved = (Date.now() - caseData.createdAt.getTime()) / (1000 * 60 * 60);
  const daysUnresolved = Math.floor(hoursUnresolved / 24);

  if (newLevel === 4) {
    if (caseData.aiEvaluation.severity === 'critical') {
      return 'Critical emergency case - systemic risk level';
    }
    return `Severe neglect: ${daysUnresolved} days unresolved - systemic risk`;
  }

  if (newLevel === 3) {
    return `High-risk neglect threshold reached - ${daysUnresolved} days unresolved`;
  }

  if (newLevel === 2) {
    return 'Urgency window exceeded without action';
  }

  if (newLevel === 1) {
    return 'Active case within urgency window';
  }

  return 'Initial registration and evaluation';
}

/**
 * Get escalation level description
 */
export function getEscalationDescription(level: EscalationLevel): string {
  const descriptions = {
    0: 'Newly registered - awaiting initial processing',
    1: 'Active - within urgency window',
    2: 'Overdue - exceeded urgency deadline',
    3: 'High-risk neglect - requires immediate attention',
    4: 'Systemic risk - critical escalation level'
  };
  return descriptions[level];
}

/**
 * Calculate time spent at each escalation level
 */
export function calculateTimeAtLevels(caseData: Case) {
  const timeAtLevels = {
    level0: 0,
    level1: 0,
    level2: 0,
    level3: 0,
    level4: 0
  };

  if (caseData.escalationHistory.length === 0) {
    const hoursSinceCreation = (Date.now() - caseData.createdAt.getTime()) / (1000 * 60 * 60);
    timeAtLevels.level0 = hoursSinceCreation;
    return timeAtLevels;
  }

  // Process each transition
  for (let i = 0; i < caseData.escalationHistory.length; i++) {
    const history = caseData.escalationHistory[i];
    const levelKey = `level${history.fromLevel}` as keyof typeof timeAtLevels;
    timeAtLevels[levelKey] += history.timeAtPreviousLevel;
  }

  // Add time at current level
  const lastTransition = caseData.escalationHistory[caseData.escalationHistory.length - 1];
  const hoursAtCurrentLevel = (Date.now() - lastTransition.timestamp.getTime()) / (1000 * 60 * 60);
  const currentLevelKey = `level${caseData.escalationLevel}` as keyof typeof timeAtLevels;
  timeAtLevels[currentLevelKey] += hoursAtCurrentLevel;

  return timeAtLevels;
}

/**
 * Get cases requiring escalation from a list
 */
export function getCasesForEscalation(cases: Case[]): Case[] {
  return cases.filter(c => c.resolutionStatus === 'pending' && shouldEscalate(c));
}

/**
 * Count total escalation transitions
 */
export function countEscalationTransitions(caseData: Case): number {
  return caseData.escalationHistory.length;
}

/**
 * Get highest escalation level reached
 */
export function getHighestEscalationReached(caseData: Case): EscalationLevel {
  let highest = caseData.escalationLevel;
  
  for (const history of caseData.escalationHistory) {
    if (history.toLevel > highest) {
      highest = history.toLevel;
    }
  }
  
  return highest as EscalationLevel;
}
