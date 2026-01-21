import { Case, NeglectLedgerEntry } from '@/types/case';
import { 
  calculateTimeAtLevels, 
  countEscalationTransitions, 
  getHighestEscalationReached 
} from './escalation';

/**
 * Generate neglect ledger entry for a case
 */
export function generateNeglectLedgerEntry(caseData: Case): NeglectLedgerEntry {
  const totalUnresolvedDuration = (Date.now() - caseData.createdAt.getTime()) / (1000 * 60 * 60);
  const timeAtLevels = calculateTimeAtLevels(caseData);

  return {
    caseId: caseData.id,
    totalUnresolvedDuration,
    escalationTransitions: countEscalationTransitions(caseData),
    currentEscalationLevel: caseData.escalationLevel,
    highestEscalationReached: getHighestEscalationReached(caseData),
    timeAtEachLevel: timeAtLevels,
    lastUpdated: caseData.updatedAt
  };
}

/**
 * Generate neglect ledger for all cases
 */
export function generateNeglectLedger(cases: Case[]): NeglectLedgerEntry[] {
  return cases
    .filter(c => c.resolutionStatus !== 'resolved')
    .map(generateNeglectLedgerEntry)
    .sort((a, b) => b.totalUnresolvedDuration - a.totalUnresolvedDuration);
}

/**
 * Get chronic neglect cases (high escalation, long duration)
 */
export function getChronicNeglectCases(ledger: NeglectLedgerEntry[]): NeglectLedgerEntry[] {
  return ledger.filter(entry => 
    entry.currentEscalationLevel >= 3 && 
    entry.totalUnresolvedDuration > 168 // More than 7 days
  );
}

/**
 * Format duration in human-readable format
 */
export function formatDuration(hours: number): string {
  if (hours < 1) {
    return `${Math.round(hours * 60)} minutes`;
  }
  if (hours < 24) {
    return `${Math.round(hours)} hours`;
  }
  const days = Math.floor(hours / 24);
  const remainingHours = Math.round(hours % 24);
  
  if (remainingHours === 0) {
    return `${days} days`;
  }
  return `${days} days ${remainingHours} hours`;
}
