'use client';

import Link from 'next/link';
import { hardcodedCases } from '@/data/cases';
import { sortByPriority, getPriorityColor } from '@/lib/scoring';
import { formatDuration } from '@/lib/neglect-ledger';

export default function AuthorityPage() {
  // Get pending cases sorted by priority
  const pendingCases = sortByPriority(
    hardcodedCases.filter(c => c.resolutionStatus === 'pending')
  );

  // Get in-progress cases
  const inProgressCases = sortByPriority(
    hardcodedCases.filter(c => c.resolutionStatus === 'in-progress')
  );

  // Get critical cases (escalation level 3+)
  const criticalCases = sortByPriority(
    hardcodedCases.filter(c => c.escalationLevel >= 3 && c.resolutionStatus !== 'resolved')
  );

  // Get overdue cases
  const overdueCases = sortByPriority(
    hardcodedCases.filter(c => 
      Date.now() > c.urgencyDeadline.getTime() && 
      c.resolutionStatus !== 'resolved'
    )
  );

  const renderCaseRow = (caseData: typeof hardcodedCases[0]) => {
    const hoursUnresolved = (Date.now() - caseData.createdAt.getTime()) / (1000 * 60 * 60);
    const isOverdue = Date.now() > caseData.urgencyDeadline.getTime();
    const hoursUntilDeadline = (caseData.urgencyDeadline.getTime() - Date.now()) / (1000 * 60 * 60);

    return (
      <tr key={caseData.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
        <td style={{ padding: '0.75rem' }}>
          <Link href={`/case/${caseData.id}`} className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>
            {caseData.id}
          </Link>
        </td>
        <td style={{ padding: '0.75rem' }}>
          <div 
            className="badge"
            style={{ backgroundColor: getPriorityColor(caseData.priorityScore), color: 'white' }}
          >
            {caseData.priorityScore}
          </div>
        </td>
        <td style={{ padding: '0.75rem' }}>
          <span className="badge" style={{ backgroundColor: '#374151', color: 'white', fontSize: '0.75rem' }}>
            L{caseData.escalationLevel}
          </span>
        </td>
        <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>
          <div style={{ fontWeight: '500', textTransform: 'capitalize' }}>
            {caseData.aiEvaluation.category.replace('-', ' ')}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#4b5563', marginTop: '0.25rem' }}>
            {caseData.location.address}
          </div>
        </td>
        <td style={{ padding: '0.75rem' }}>
          <span 
            style={{
              textTransform: 'capitalize',
              fontWeight: '600',
              color: caseData.aiEvaluation.severity === 'critical' ? '#DC2626' :
                     caseData.aiEvaluation.severity === 'high' ? '#EA580C' :
                     caseData.aiEvaluation.severity === 'medium' ? '#D97706' : '#65A30D'
            }}
          >
            {caseData.aiEvaluation.severity}
          </span>
        </td>
        <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>
          {formatDuration(hoursUnresolved)}
        </td>
        <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>
          {isOverdue ? (
            <span style={{ color: '#dc2626', fontWeight: '600' }}>
              OVERDUE by {formatDuration(Math.abs(hoursUntilDeadline))}
            </span>
          ) : (
            <span style={{ color: '#16a34a' }}>
              {formatDuration(hoursUntilDeadline)} remaining
            </span>
          )}
        </td>
        <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>
          {caseData.assignedAuthority}
        </td>
        <td style={{ padding: '0.75rem', fontSize: '0.875rem', color: '#4b5563' }}>
          {caseData.aiEvaluation.reasoning.substring(0, 80)}...
        </td>
      </tr>
    );
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Authority Action Queue</h1>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ backgroundColor: '#fef2f2', border: '2px solid #fecaca' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#b91c1c' }}>{criticalCases.length}</div>
          <div style={{ fontSize: '0.875rem', color: '#dc2626' }}>Critical Cases (L3+)</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fff7ed', border: '2px solid #fed7aa' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#c2410c' }}>{overdueCases.length}</div>
          <div style={{ fontSize: '0.875rem', color: '#ea580c' }}>Overdue Cases</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fefce8', border: '2px solid #fef08a' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#a16207' }}>{pendingCases.length}</div>
          <div style={{ fontSize: '0.875rem', color: '#ca8a04' }}>Pending Cases</div>
        </div>
        <div className="card" style={{ backgroundColor: '#eff6ff', border: '2px solid #bfdbfe' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1d4ed8' }}>{inProgressCases.length}</div>
          <div style={{ fontSize: '0.875rem', color: '#2563eb' }}>In Progress</div>
        </div>
      </div>

      {/* Critical Cases Queue */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#b91c1c' }}>
          🚨 Critical Priority Queue (Escalation Level 3+)
        </h2>
        {criticalCases.length > 0 ? (
          <div className="card" style={{ border: '2px solid #fca5a5', padding: 0, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: '#fee2e2' }}>
                <tr>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Case ID</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Score</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Level</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Category & Location</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Severity</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Unresolved</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Deadline Status</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Authority</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>AI Justification</th>
                </tr>
              </thead>
              <tbody>
                {criticalCases.map(renderCaseRow)}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d' }}>
            No critical cases at this time.
          </div>
        )}
      </div>

      {/* Overdue Cases */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#c2410c' }}>
          ⏰ Overdue Cases
        </h2>
        {overdueCases.length > 0 ? (
          <div className="card" style={{ border: '2px solid #fdba74', padding: 0, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: '#ffedd5' }}>
                <tr>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Case ID</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Score</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Level</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Category & Location</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Severity</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Unresolved</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Deadline Status</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Authority</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>AI Justification</th>
                </tr>
              </thead>
              <tbody>
                {overdueCases.map(renderCaseRow)}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d' }}>
            No overdue cases.
          </div>
        )}
      </div>

      {/* Pending Cases */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Pending Cases (Priority Order)</h2>
        {pendingCases.length > 0 ? (
          <div className="card" style={{ padding: 0, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: '#f3f4f6' }}>
                <tr>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Case ID</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Score</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Level</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Category & Location</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Severity</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Unresolved</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Deadline Status</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Authority</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>AI Justification</th>
                </tr>
              </thead>
              <tbody>
                {pendingCases.map(renderCaseRow)}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', color: '#4b5563' }}>
            No pending cases.
          </div>
        )}
      </div>

      {/* In Progress Cases */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>In Progress Cases</h2>
        {inProgressCases.length > 0 ? (
          <div className="card" style={{ padding: 0, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: '#eff6ff' }}>
                <tr>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Case ID</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Score</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Level</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Category & Location</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Severity</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Unresolved</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Deadline Status</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Authority</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>AI Justification</th>
                </tr>
              </thead>
              <tbody>
                {inProgressCases.map(renderCaseRow)}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', color: '#4b5563' }}>
            No cases in progress.
          </div>
        )}
      </div>
    </div>
  );
}
