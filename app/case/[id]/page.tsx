'use client';

import { use } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { getCaseById } from '@/data/cases';
import DateDisplay from '@/app/components/DateDisplay';
import { getPriorityLabel, getPriorityColor } from '@/lib/scoring';
import { getEscalationDescription } from '@/lib/escalation';
import { formatDuration } from '@/lib/neglect-ledger';

// Dynamically import map component (client-side only)
const CaseMap = dynamic(() => import('@/app/components/CaseMap'), {
  ssr: false,
  loading: () => <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6', borderRadius: '0.375rem' }}>Loading map...</div>
});

export default function CaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const caseData = getCaseById(id);

  if (!caseData) {
    return (
      <div className="container" style={{ paddingTop: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Case Not Found</h1>
        <Link href="/cases" className="btn">
          ← Back to Cases
        </Link>
      </div>
    );
  }

  const hoursUnresolved = (Date.now() - caseData.createdAt.getTime()) / (1000 * 60 * 60);

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <Link href="/cases" className="btn" style={{ marginBottom: '1rem', display: 'inline-block' }}>
        ← Back to Cases
      </Link>

      <div className="card">
        {/* Header */}
        <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '1rem', marginBottom: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{caseData.id}</h1>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span 
                className="badge"
                style={{ backgroundColor: getPriorityColor(caseData.priorityScore), color: 'white' }}
              >
                Priority Score: {caseData.priorityScore}
              </span>
              <span className="badge" style={{ backgroundColor: '#374151', color: 'white' }}>
                Escalation Level {caseData.escalationLevel}
              </span>
              <span className="badge" style={{
                backgroundColor: caseData.resolutionStatus === 'resolved' ? '#16a34a' :
                  caseData.resolutionStatus === 'in-progress' ? '#2563eb' : '#ca8a04',
                color: 'white'
              }}>
                {caseData.resolutionStatus.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>Description</h2>
          <p style={{ color: '#374151' }}>{caseData.description}</p>
        </div>

        {/* AI Evaluation */}
        <div style={{ marginBottom: '1.5rem', backgroundColor: '#eff6ff', padding: '1rem', borderRadius: '0.375rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem' }}>AI Evaluation</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <strong>Category:</strong>
              <p style={{ textTransform: 'capitalize' }}>{caseData.aiEvaluation.category.replace('-', ' ')}</p>
            </div>
            <div>
              <strong>Risk Type:</strong>
              <p style={{ textTransform: 'capitalize' }}>{caseData.aiEvaluation.riskType}</p>
            </div>
            <div>
              <strong>Severity:</strong>
              <p style={{ 
                textTransform: 'capitalize', 
                fontWeight: '600',
                color: caseData.aiEvaluation.severity === 'critical' ? '#DC2626' :
                       caseData.aiEvaluation.severity === 'high' ? '#EA580C' :
                       caseData.aiEvaluation.severity === 'medium' ? '#D97706' : '#65A30D'
              }}>
                {caseData.aiEvaluation.severity}
              </p>
            </div>
            <div>
              <strong>Urgency:</strong>
              <p style={{ textTransform: 'capitalize' }}>{caseData.aiEvaluation.urgency}</p>
            </div>
            <div>
              <strong>Responsibility Class:</strong>
              <p style={{ textTransform: 'capitalize' }}>{caseData.aiEvaluation.responsibilityClass}</p>
            </div>
            <div>
              <strong>AI Confidence:</strong>
              <p>{(caseData.aiEvaluation.confidenceScore * 100).toFixed(1)}%</p>
            </div>
          </div>
          <div>
            <strong>AI Reasoning:</strong>
            <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#374151' }}>{caseData.aiEvaluation.reasoning}</p>
          </div>
        </div>

        {/* Location Details */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem' }}>Location</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <strong>Address:</strong>
              <p>{caseData.location.address}</p>
            </div>
            <div>
              <strong>Ward:</strong>
              <p>{caseData.location.ward || 'N/A'}</p>
            </div>
            <div>
              <strong>Zone:</strong>
              <p>{caseData.location.zone || 'N/A'}</p>
            </div>
            <div>
              <strong>Coordinates:</strong>
              <p>{caseData.location.latitude}, {caseData.location.longitude}</p>
            </div>
          </div>
          
          {/* Interactive Map */}
          <CaseMap 
            latitude={caseData.location.latitude}
            longitude={caseData.location.longitude}
            address={caseData.location.address}
            caseId={caseData.id}
            severity={caseData.aiEvaluation.severity}
          />
        </div>

        {/* Timeline */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem' }}>Timeline</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            <div>
              <strong>Created:</strong>
              <p><DateDisplay date={caseData.createdAt} /></p>
            </div>
            <div>
              <strong>Last Updated:</strong>
              <p><DateDisplay date={caseData.updatedAt} /></p>
            </div>
            <div>
              <strong>Urgency Deadline:</strong>
              <p style={{
                color: Date.now() > caseData.urgencyDeadline.getTime() ? '#dc2626' : 'inherit',
                fontWeight: Date.now() > caseData.urgencyDeadline.getTime() ? '600' : 'normal'
              }}>
                <DateDisplay date={caseData.urgencyDeadline} />
                {Date.now() > caseData.urgencyDeadline.getTime() && ' (OVERDUE)'}
              </p>
            </div>
            <div>
              <strong>Time Unresolved:</strong>
              <p>{formatDuration(hoursUnresolved)}</p>
            </div>
            {caseData.resolvedAt && (
              <div>
                <strong>Resolved:</strong>
                <p><DateDisplay date={caseData.resolvedAt} /></p>
              </div>
            )}
          </div>
        </div>

        {/* Assignment */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem' }}>Assignment</h2>
          <p><strong>Assigned Authority:</strong> {caseData.assignedAuthority || 'Unassigned'}</p>
        </div>

        {/* Escalation History */}
        {caseData.escalationHistory.length > 0 && (
          <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem' }}>Escalation History</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {caseData.escalationHistory.map((history, index) => (
                <div key={index} style={{ 
                  borderLeft: '4px solid #f97316',
                  paddingLeft: '1rem',
                  paddingTop: '0.5rem',
                  paddingBottom: '0.5rem',
                  backgroundColor: '#fff7ed'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <p style={{ fontWeight: '600' }}>
                        Level {history.fromLevel} → Level {history.toLevel}
                      </p>
                      <p style={{ fontSize: '0.875rem', color: '#4b5563' }}>{history.reason}</p>
                      <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                        Time at previous level: {formatDuration(history.timeAtPreviousLevel)}
                      </p>
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                      <DateDisplay date={history.timestamp} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Current Escalation Status */}
        <div style={{ backgroundColor: '#fefce8', padding: '1rem', borderRadius: '0.375rem' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem' }}>Current Escalation Status</h2>
          <p style={{ fontSize: '0.875rem' }}>{getEscalationDescription(caseData.escalationLevel)}</p>
        </div>
      </div>
    </div>
  );
}
