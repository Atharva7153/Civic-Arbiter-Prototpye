'use client';

import { useState } from 'react';
import Link from 'next/link';
import { hardcodedCases } from '@/data/cases';
import { getPriorityLabel, getPriorityColor } from '@/lib/scoring';
import { getEscalationDescription } from '@/lib/escalation';
import { List, FileText, Map, Filter, SortAsc } from 'lucide-react';

export default function CasesPage() {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterEscalation, setFilterEscalation] = useState<string>('all');
  const [filterWard, setFilterWard] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'priority' | 'date'>('priority');

  // Get unique wards
  const uniqueWards = Array.from(new Set(hardcodedCases.map(c => c.location.ward || 'Unknown'))).sort();

  let filteredCases = [...hardcodedCases];

  // Filter by status
  if (filterStatus !== 'all') {
    filteredCases = filteredCases.filter(c => c.resolutionStatus === filterStatus);
  }

  // Filter by escalation
  if (filterEscalation !== 'all') {
    filteredCases = filteredCases.filter(c => c.escalationLevel === parseInt(filterEscalation));
  }

  // Filter by ward
  if (filterWard !== 'all') {
    filteredCases = filteredCases.filter(c => (c.location.ward || 'Unknown') === filterWard);
  }

  // Sort
  if (sortBy === 'priority') {
    filteredCases.sort((a, b) => b.priorityScore - a.priorityScore);
  } else {
    filteredCases.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  return (
    <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <List size={28} />
          All Civic Cases
        </h1>
        <Link href="/submit" className="btn btn-success">
          <FileText size={18} />
          Submit New
        </Link>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontWeight: '600', fontSize: '0.875rem' }}>
          <Filter size={16} />
          Filters & Sorting
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Status:</label>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="form-select" style={{ width: 'auto', display: 'inline-block', padding: '0.5rem', fontSize: '0.875rem' }}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Escalation:</label>
          <select 
            value={filterEscalation}
            onChange={(e) => setFilterEscalation(e.target.value)}
            className="form-select" style={{ width: 'auto', display: 'inline-block', padding: '0.5rem', fontSize: '0.875rem' }}
          >
            <option value="all">All Levels</option>
            <option value="0">Level 0</option>
            <option value="1">Level 1</option>
            <option value="2">Level 2</option>
            <option value="3">Level 3</option>
            <option value="4">Level 4</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Ward:</label>
          <select 
            value={filterWard}
            onChange={(e) => setFilterWard(e.target.value)}
            className="form-select" style={{ width: 'auto', display: 'inline-block', padding: '0.5rem', fontSize: '0.875rem' }}
          >
            <option value="all">All Wards</option>
            {uniqueWards.map(ward => (
              <option key={ward} value={ward}>{ward}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}><SortAsc size={16} /> Sort:</label>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'priority' | 'date')}
            className="form-select" style={{ width: 'auto', display: 'inline-block', padding: '0.5rem', fontSize: '0.875rem' }}
          >
            <option value="priority">Priority Score</option>
            <option value="date">Date (Newest)</option>
          </select>
        </div>

        <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#6b7280' }}>
          {filteredCases.length} of {hardcodedCases.length}
        </div>
        </div>
      </div>

      {/* Cases List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredCases.map(caseData => (
          <Link 
            key={caseData.id} 
            href={`/case/${caseData.id}`}
            className="card"
            style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>{caseData.id}</h3>
                  <span className="badge" style={{ backgroundColor: getPriorityColor(caseData.priorityScore), color: 'white' }}>
                    Score: {caseData.priorityScore}
                  </span>
                  <span className="badge" style={{ backgroundColor: '#e5e7eb', color: '#1f2937' }}>
                    Level {caseData.escalationLevel}
                  </span>
                  <span className="badge" style={{
                    backgroundColor: caseData.resolutionStatus === 'resolved' ? '#d1fae5' :
                                     caseData.resolutionStatus === 'in-progress' ? '#dbeafe' : '#fef3c7',
                    color: caseData.resolutionStatus === 'resolved' ? '#065f46' :
                           caseData.resolutionStatus === 'in-progress' ? '#1e40af' : '#92400e'
                  }}>
                    {caseData.resolutionStatus}
                  </span>
                </div>

                <p style={{ color: '#374151', marginBottom: '0.5rem', fontSize: '0.875rem' }}>{caseData.description}</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <div>
                    <strong>Category:</strong>{' '}
                    <span style={{ textTransform: 'capitalize' }}>
                      {caseData.aiEvaluation.category.replace('-', ' ')}
                    </span>
                  </div>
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
                    <strong>Location:</strong> {caseData.location.address}
                  </div>
                </div>

                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.5rem' }}>
                  Created: {caseData.createdAt.toLocaleString()} | 
                  Assigned to: {caseData.assignedAuthority || 'Unassigned'}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredCases.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem 0', color: '#6b7280' }}>
          No cases found matching the selected filters.
        </div>
      )}
    </div>
  );
}
