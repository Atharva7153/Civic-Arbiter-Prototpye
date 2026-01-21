'use client';

import Link from 'next/link';
import { hardcodedCases } from '@/data/cases';
import { generateNeglectLedger, getChronicNeglectCases, formatDuration } from '@/lib/neglect-ledger';
import { getEscalationDescription } from '@/lib/escalation';

export default function NeglectLedgerPage() {
  const neglectLedger = generateNeglectLedger(hardcodedCases);
  const chronicNeglect = getChronicNeglectCases(neglectLedger);

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Neglect Ledger</h1>

      <div className="card" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', marginBottom: '1.5rem' }}>
        <h2 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>About the Neglect Ledger</h2>
        <p style={{ fontSize: '0.875rem', color: '#374151' }}>
          The Neglect Ledger is a persistent record of escalation transitions and unresolved durations.
          It provides traceability, institutional memory, and accountability for civic issue management.
        </p>
      </div>

      {/* Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ backgroundColor: '#fef2f2', border: '2px solid #fecaca' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#b91c1c' }}>{chronicNeglect.length}</div>
          <div style={{ fontSize: '0.875rem', color: '#dc2626' }}>Chronic Neglect Cases</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fff7ed', border: '2px solid #fed7aa' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#c2410c' }}>
            {neglectLedger.filter(e => e.currentEscalationLevel >= 3).length}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#ea580c' }}>High Escalation (L3+)</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fefce8', border: '2px solid #fef08a' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#a16207' }}>
            {Math.round(neglectLedger.reduce((sum, e) => sum + e.totalUnresolvedDuration, 0) / 24)}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#ca8a04' }}>Total Days Unresolved</div>
        </div>
        <div className="card" style={{ backgroundColor: '#f3e8ff', border: '2px solid #d8b4fe' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#7e22ce' }}>
            {Math.round(
              neglectLedger.reduce((sum, e) => sum + e.escalationTransitions, 0) / neglectLedger.length
            )}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#9333ea' }}>Avg Escalations per Case</div>
        </div>
      </div>

      {/* Chronic Neglect Cases */}
      {chronicNeglect.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#b91c1c' }}>
            🚨 Chronic Neglect Cases (Level 3+, 7+ Days)
          </h2>
          <div className="card" style={{ border: '2px solid #fca5a5', padding: 0, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: '#fee2e2' }}>
                <tr>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Case ID</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Current Level</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Highest Level</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Total Unresolved</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Escalations</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Time at Each Level</th>
                </tr>
              </thead>
              <tbody>
                {chronicNeglect.map(entry => {
                  const caseData = hardcodedCases.find(c => c.id === entry.caseId);
                  return (
                    <tr key={entry.caseId} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '0.75rem' }}>
                        <Link href={`/case/${entry.caseId}`} className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>
                          {entry.caseId}
                        </Link>
                        {caseData && (
                          <div style={{ fontSize: '0.75rem', color: '#4b5563' }}>
                            {caseData.aiEvaluation.category.replace('-', ' ')}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        <span className="badge" style={{ backgroundColor: '#dc2626', color: 'white', fontSize: '0.75rem' }}>
                          Level {entry.currentEscalationLevel}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        <span className="badge" style={{ backgroundColor: '#374151', color: 'white', fontSize: '0.75rem' }}>
                          Level {entry.highestEscalationReached}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem', fontWeight: '600', color: '#b91c1c' }}>
                        {formatDuration(entry.totalUnresolvedDuration)}
                      </td>
                      <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                        <span className="badge" style={{ backgroundColor: '#ffedd5', color: '#9a3412', fontWeight: '600' }}>
                          {entry.escalationTransitions}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem', fontSize: '0.75rem' }}>
                        {entry.timeAtEachLevel.level0 > 0 && <div>L0: {formatDuration(entry.timeAtEachLevel.level0)}</div>}
                        {entry.timeAtEachLevel.level1 > 0 && <div>L1: {formatDuration(entry.timeAtEachLevel.level1)}</div>}
                        {entry.timeAtEachLevel.level2 > 0 && <div>L2: {formatDuration(entry.timeAtEachLevel.level2)}</div>}
                        {entry.timeAtEachLevel.level3 > 0 && <div>L3: {formatDuration(entry.timeAtEachLevel.level3)}</div>}
                        {entry.timeAtEachLevel.level4 > 0 && <div>L4: {formatDuration(entry.timeAtEachLevel.level4)}</div>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Full Neglect Ledger */}
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Complete Neglect Ledger</h2>
        <div className="card" style={{ padding: 0, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#f3f4f6' }}>
              <tr>
                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Case ID</th>
                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Current Level</th>
                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Highest Level</th>
                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Total Unresolved</th>
                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Escalations</th>
                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Time at Each Level</th>
                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {neglectLedger.map(entry => {
                const caseData = hardcodedCases.find(c => c.id === entry.caseId);
                const isChronicNeglect = chronicNeglect.some(c => c.caseId === entry.caseId);
                
                return (
                  <tr 
                    key={entry.caseId} 
                    style={{
                      borderBottom: '1px solid #e5e7eb',
                      backgroundColor: isChronicNeglect ? '#fef2f2' : 'white'
                    }}
                  >
                    <td style={{ padding: '0.75rem' }}>
                      <Link href={`/case/${entry.caseId}`} className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>
                        {entry.caseId}
                      </Link>
                      {caseData && (
                        <div style={{ fontSize: '0.75rem', color: '#4b5563', textTransform: 'capitalize' }}>
                          {caseData.aiEvaluation.category.replace('-', ' ')}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '0.75rem' }}>
                      <span 
                        className="badge"
                        style={{
                          backgroundColor: entry.currentEscalationLevel >= 3 ? '#dc2626' :
                            entry.currentEscalationLevel === 2 ? '#f97316' :
                            entry.currentEscalationLevel === 1 ? '#eab308' : '#22c55e',
                          color: 'white',
                          fontSize: '0.75rem'
                        }}
                      >
                        Level {entry.currentEscalationLevel}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem' }}>
                      <span className="badge" style={{ backgroundColor: '#e5e7eb', color: '#1f2937', fontSize: '0.75rem' }}>
                        Level {entry.highestEscalationReached}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem' }}>
                      <span style={{
                        fontWeight: entry.totalUnresolvedDuration > 168 ? 'bold' : 'normal',
                        color: entry.totalUnresolvedDuration > 168 ? '#b91c1c' : 'inherit'
                      }}>
                        {formatDuration(entry.totalUnresolvedDuration)}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                      <span className="badge" style={{ backgroundColor: '#dbeafe', color: '#1e40af', fontSize: '0.875rem' }}>
                        {entry.escalationTransitions}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem', fontSize: '0.75rem' }}>
                      {entry.timeAtEachLevel.level0 > 0 && <div>L0: {formatDuration(entry.timeAtEachLevel.level0)}</div>}
                      {entry.timeAtEachLevel.level1 > 0 && <div>L1: {formatDuration(entry.timeAtEachLevel.level1)}</div>}
                      {entry.timeAtEachLevel.level2 > 0 && <div>L2: {formatDuration(entry.timeAtEachLevel.level2)}</div>}
                      {entry.timeAtEachLevel.level3 > 0 && <div>L3: {formatDuration(entry.timeAtEachLevel.level3)}</div>}
                      {entry.timeAtEachLevel.level4 > 0 && <div>L4: {formatDuration(entry.timeAtEachLevel.level4)}</div>}
                    </td>
                    <td style={{ padding: '0.75rem', fontSize: '0.75rem', color: '#4b5563' }}>
                      {entry.lastUpdated.toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
