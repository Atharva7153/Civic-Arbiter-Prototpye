'use client';

import Link from 'next/link';
import { hardcodedCases } from '@/data/cases';
import { getCasesForEscalation, getEscalationDescription, shouldEscalate } from '@/lib/escalation';
import { formatDuration } from '@/lib/neglect-ledger';
import { getPriorityColor } from '@/lib/scoring';

export default function EscalationPage() {
  const casesNeedingEscalation = getCasesForEscalation(hardcodedCases);
  
  const level4Cases = hardcodedCases.filter(c => c.escalationLevel === 4);
  const level3Cases = hardcodedCases.filter(c => c.escalationLevel === 3);
  const level2Cases = hardcodedCases.filter(c => c.escalationLevel === 2);
  const level1Cases = hardcodedCases.filter(c => c.escalationLevel === 1);
  const level0Cases = hardcodedCases.filter(c => c.escalationLevel === 0);

  const renderCaseCard = (caseData: typeof hardcodedCases[0]) => {
    const hoursUnresolved = (Date.now() - caseData.createdAt.getTime()) / (1000 * 60 * 60);
    const isOverdue = Date.now() > caseData.urgencyDeadline.getTime();
    const needsEscalation = shouldEscalate(caseData);

    return (
      <div 
        key={caseData.id} 
        className="card"
        style={{
          border: needsEscalation ? '2px solid #ef4444' : '2px solid #e5e7eb',
          backgroundColor: needsEscalation ? '#fef2f2' : 'white'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
          <Link href={`/case/${caseData.id}`} className="btn" style={{ fontSize: '1.125rem', padding: '0.25rem 0.5rem' }}>
            {caseData.id}
          </Link>
          {needsEscalation && (
            <span className="badge" style={{ backgroundColor: '#dc2626', color: 'white', fontSize: '0.75rem' }}>
              NEEDS ESCALATION
            </span>
          )}
        </div>

        <div style={{ marginBottom: '0.5rem' }}>
          <span 
            className="badge"
            style={{ backgroundColor: getPriorityColor(caseData.priorityScore), color: 'white', fontSize: '0.75rem', marginRight: '0.5rem' }}
          >
            Priority: {caseData.priorityScore}
          </span>
          <span className="badge" style={{
            backgroundColor: caseData.resolutionStatus === 'resolved' ? '#d1fae5' :
                           caseData.resolutionStatus === 'in-progress' ? '#dbeafe' : '#fef3c7',
            color: caseData.resolutionStatus === 'resolved' ? '#065f46' :
                   caseData.resolutionStatus === 'in-progress' ? '#1e40af' : '#92400e',
            fontSize: '0.75rem'
          }}>
            {caseData.resolutionStatus}
          </span>
        </div>

        <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>{caseData.description.substring(0, 100)}...</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
          <div>
            <strong>Severity:</strong>{' '}
            <span style={{
              textTransform: 'capitalize',
              fontWeight: '600',
              color: caseData.aiEvaluation.severity === 'critical' ? '#DC2626' :
                     caseData.aiEvaluation.severity === 'high' ? '#EA580C' :
                     caseData.aiEvaluation.severity === 'medium' ? '#D97706' : '#65A30D'
            }}>
              {caseData.aiEvaluation.severity}
            </span>
          </div>
          <div>
            <strong>Unresolved:</strong> {formatDuration(hoursUnresolved)}
          </div>
          <div>
            <strong>Location:</strong> {caseData.location.ward}
          </div>
          <div>
            <strong>Authority:</strong> {caseData.assignedAuthority}
          </div>
        </div>

        {isOverdue && (
          <div style={{ fontSize: '0.75rem', color: '#dc2626', fontWeight: '600' }}>
            ⚠️ OVERDUE - Deadline passed {formatDuration(Math.abs((caseData.urgencyDeadline.getTime() - Date.now()) / (1000 * 60 * 60)))} ago
          </div>
        )}

        {caseData.escalationHistory.length > 0 && (
          <div style={{ fontSize: '0.75rem', color: '#4b5563', marginTop: '0.5rem' }}>
            {caseData.escalationHistory.length} escalation transitions
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Escalation Monitor</h1>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ backgroundColor: '#fee2e2', border: '2px solid #fca5a5' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#b91c1c' }}>{level4Cases.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#dc2626' }}>Level 4 (Systemic)</div>
        </div>
        <div className="card" style={{ backgroundColor: '#ffedd5', border: '2px solid #fdba74' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#c2410c' }}>{level3Cases.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#ea580c' }}>Level 3 (High-Risk)</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fef3c7', border: '2px solid #fcd34d' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#a16207' }}>{level2Cases.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#ca8a04' }}>Level 2 (Overdue)</div>
        </div>
        <div className="card" style={{ backgroundColor: '#dbeafe', border: '2px solid #93c5fd' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1d4ed8' }}>{level1Cases.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#2563eb' }}>Level 1 (Active)</div>
        </div>
        <div className="card" style={{ backgroundColor: '#d1fae5', border: '2px solid #6ee7b7' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#047857' }}>{level0Cases.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#059669' }}>Level 0 (New)</div>
        </div>
        <div className="card" style={{ backgroundColor: '#f3e8ff', border: '2px solid #d8b4fe' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#7e22ce' }}>{casesNeedingEscalation.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#9333ea' }}>Needs Escalation</div>
        </div>
      </div>

      {/* Cases Needing Escalation */}
      {casesNeedingEscalation.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#b91c1c' }}>
            🚨 Cases Requiring Immediate Escalation
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {casesNeedingEscalation.map(renderCaseCard)}
          </div>
        </div>
      )}

      {/* Level 4 - Systemic Risk */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Level 4: Systemic Risk</h2>
        <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1rem' }}>{getEscalationDescription(4)}</p>
        {level4Cases.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {level4Cases.map(renderCaseCard)}
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', color: '#4b5563' }}>
            No cases at this level.
          </div>
        )}
      </div>

      {/* Level 3 - High-Risk Neglect */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Level 3: High-Risk Neglect</h2>
        <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1rem' }}>{getEscalationDescription(3)}</p>
        {level3Cases.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {level3Cases.map(renderCaseCard)}
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', color: '#4b5563' }}>
            No cases at this level.
          </div>
        )}
      </div>

      {/* Level 2 - Overdue */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Level 2: Overdue</h2>
        <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1rem' }}>{getEscalationDescription(2)}</p>
        {level2Cases.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {level2Cases.map(renderCaseCard)}
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', color: '#4b5563' }}>
            No cases at this level.
          </div>
        )}
      </div>

      {/* Level 1 - Active */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Level 1: Active</h2>
        <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1rem' }}>{getEscalationDescription(1)}</p>
        {level1Cases.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {level1Cases.map(renderCaseCard)}
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', color: '#4b5563' }}>
            No cases at this level.
          </div>
        )}
      </div>

      {/* Level 0 - Newly Registered */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Level 0: Newly Registered</h2>
        <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1rem' }}>{getEscalationDescription(0)}</p>
        {level0Cases.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {level0Cases.map(renderCaseCard)}
          </div>
        ) : (
          <div className="card" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', color: '#4b5563' }}>
            No cases at this level.
          </div>
        )}
      </div>
    </div>
  );
}
