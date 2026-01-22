'use client';

import Link from 'next/link';
import { hardcodedCases } from '@/data/cases';
import { generateNeglectLedger, getChronicNeglectCases, formatDuration } from '@/lib/neglect-ledger';
import { getEscalationDescription } from '@/lib/escalation';
import { BookOpen, AlertTriangle, TrendingUp, Clock, Activity, Info } from 'lucide-react';

export default function NeglectLedgerPage() {
  const neglectLedger = generateNeglectLedger(hardcodedCases);
  const chronicNeglect = getChronicNeglectCases(neglectLedger);

  return (
    <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '2rem' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <BookOpen size={28} />
        Neglect Ledger
      </h1>

      <div className="card" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'start', gap: '0.75rem' }}>
          <Info size={20} style={{ color: '#3b82f6', marginTop: '0.125rem', flexShrink: 0 }} />
          <div>
            <h2 style={{ fontWeight: '600', marginBottom: '0.5rem', fontSize: '1rem' }}>About the Neglect Ledger</h2>
            <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: '1.5' }}>
              The Neglect Ledger is a persistent record of escalation transitions and unresolved durations.
              It provides traceability, institutional memory, and accountability for civic issue management.
            </p>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 grid-cols-sm-2 grid-cols-lg-4" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ backgroundColor: '#fef2f2', border: '2px solid #fecaca' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <AlertTriangle size={20} style={{ color: '#dc2626' }} />
            <div style={{ fontSize: '0.75rem', color: '#dc2626', fontWeight: '600' }}>CHRONIC NEGLECT</div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#b91c1c' }}>{chronicNeglect.length}</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fff7ed', border: '2px solid #fed7aa' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <TrendingUp size={20} style={{ color: '#ea580c' }} />
            <div style={{ fontSize: '0.75rem', color: '#ea580c', fontWeight: '600' }}>HIGH ESCALATION</div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#c2410c' }}>
            {neglectLedger.filter(e => e.currentEscalationLevel >= 3).length}
          </div>
        </div>
        <div className="card" style={{ backgroundColor: '#fefce8', border: '2px solid #fef08a' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Clock size={20} style={{ color: '#ca8a04' }} />
            <div style={{ fontSize: '0.75rem', color: '#ca8a04', fontWeight: '600' }}>TOTAL DAYS</div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#a16207' }}>
            {Math.round(neglectLedger.reduce((sum, e) => sum + e.totalUnresolvedDuration, 0) / 24)}
          </div>
        </div>
        <div className="card" style={{ backgroundColor: '#f3e8ff', border: '2px solid #d8b4fe' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Activity size={20} style={{ color: '#9333ea' }} />
            <div style={{ fontSize: '0.75rem', color: '#9333ea', fontWeight: '600' }}>AVG ESCALATIONS</div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#7e22ce' }}>
            {Math.round(
              neglectLedger.reduce((sum, e) => sum + e.escalationTransitions, 0) / neglectLedger.length
            )}
          </div>
        </div>
      </div>

      {/* Chronic Neglect Cases */}
      {chronicNeglect.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#b91c1c', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={22} />
            Chronic Neglect Cases (Level 3+, 7+ Days)
          </h2>
          <div className="card table-container" style={{ border: '2px solid #fca5a5', padding: 0 }}>
            <table>
              <thead style={{ backgroundColor: '#fee2e2' }}>
                <tr>
                  <th>Case ID</th>
                  <th>Current Level</th>
                  <th>Highest Level</th>
                  <th>Total Unresolved</th>
                  <th>Escalations</th>
                  <th>Time at Each Level</th>
                </tr>
              </thead>
              <tbody>
                {chronicNeglect.map(entry => {
                  const caseData = hardcodedCases.find(c => c.id === entry.caseId);
                  return (
                    <tr key={entry.caseId} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td>
                        <Link href={`/case/${entry.caseId}`} className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                          {entry.caseId}
                        </Link>
                        {caseData && (
                          <div style={{ fontSize: '0.7rem', color: '#4b5563', marginTop: '0.25rem' }}>
                            {caseData.aiEvaluation.category.replace('-', ' ')}
                          </div>
                        )}
                      </td>
                      <td>
                        <span className="badge" style={{ backgroundColor: '#dc2626', color: 'white' }}>
                          Level {entry.currentEscalationLevel}
                        </span>
                      </td>
                      <td>
                        <span className="badge" style={{ backgroundColor: '#374151', color: 'white' }}>
                          Level {entry.highestEscalationReached}
                        </span>
                      </td>
                      <td style={{ fontWeight: '600', color: '#b91c1c' }}>
                        {formatDuration(entry.totalUnresolvedDuration)}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="badge" style={{ backgroundColor: '#ffedd5', color: '#9a3412', fontWeight: '600' }}>
                          {entry.escalationTransitions}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.7rem' }}>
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
        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpen size={22} />
          Complete Neglect Ledger
        </h2>
        <div className="card table-container" style={{ padding: 0 }}>
          <table>
            <thead style={{ backgroundColor: '#f3f4f6' }}>
              <tr>
                <th>Case ID</th>
                <th>Current Level</th>
                <th>Highest Level</th>
                <th>Total Unresolved</th>
                <th>Escalations</th>
                <th>Time at Each Level</th>
                <th>Last Updated</th>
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
                    <td>
                      <Link href={`/case/${entry.caseId}`} className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                        {entry.caseId}
                      </Link>
                      {caseData && (
                        <div style={{ fontSize: '0.7rem', color: '#4b5563', textTransform: 'capitalize', marginTop: '0.25rem' }}>
                          {caseData.aiEvaluation.category.replace('-', ' ')}
                        </div>
                      )}
                    </td>
                    <td>
                      <span 
                        className="badge"
                        style={{
                          backgroundColor: entry.currentEscalationLevel >= 3 ? '#dc2626' :
                            entry.currentEscalationLevel === 2 ? '#f97316' :
                            entry.currentEscalationLevel === 1 ? '#eab308' : '#22c55e',
                          color: 'white'
                        }}
                      >
                        Level {entry.currentEscalationLevel}
                      </span>
                    </td>
                    <td>
                      <span className="badge" style={{ backgroundColor: '#e5e7eb', color: '#1f2937' }}>
                        Level {entry.highestEscalationReached}
                      </span>
                    </td>
                    <td>
                      <span style={{
                        fontWeight: entry.totalUnresolvedDuration > 168 ? 'bold' : 'normal',
                        color: entry.totalUnresolvedDuration > 168 ? '#b91c1c' : 'inherit'
                      }}>
                        {formatDuration(entry.totalUnresolvedDuration)}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span className="badge" style={{ backgroundColor: '#dbeafe', color: '#1e40af' }}>
                        {entry.escalationTransitions}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.7rem' }}>
                      {entry.timeAtEachLevel.level0 > 0 && <div>L0: {formatDuration(entry.timeAtEachLevel.level0)}</div>}
                      {entry.timeAtEachLevel.level1 > 0 && <div>L1: {formatDuration(entry.timeAtEachLevel.level1)}</div>}
                      {entry.timeAtEachLevel.level2 > 0 && <div>L2: {formatDuration(entry.timeAtEachLevel.level2)}</div>}
                      {entry.timeAtEachLevel.level3 > 0 && <div>L3: {formatDuration(entry.timeAtEachLevel.level3)}</div>}
                      {entry.timeAtEachLevel.level4 > 0 && <div>L4: {formatDuration(entry.timeAtEachLevel.level4)}</div>}
                    </td>
                    <td style={{ fontSize: '0.7rem', color: '#4b5563' }}>
                      {entry.lastUpdated.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}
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
