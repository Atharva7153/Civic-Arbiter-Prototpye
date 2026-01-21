'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState } from 'react';
import { hardcodedCases } from '@/data/cases';

// Dynamically import map component (client-side only)
const AllCasesMap = dynamic(() => import('@/app/components/AllCasesMap'), {
  ssr: false,
  loading: () => <div style={{ height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6', borderRadius: '0.375rem', border: '2px solid #e5e7eb' }}>Loading map...</div>
});

export default function MapViewPage() {
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterEscalation, setFilterEscalation] = useState<string>('all');
  const [showWardZones, setShowWardZones] = useState<boolean>(true);
  const [showHeatmap, setShowHeatmap] = useState<boolean>(false);

  let filteredCases = [...hardcodedCases];

  // Apply filters
  if (filterSeverity !== 'all') {
    filteredCases = filteredCases.filter(c => c.aiEvaluation.severity === filterSeverity);
  }
  if (filterStatus !== 'all') {
    filteredCases = filteredCases.filter(c => c.resolutionStatus === filterStatus);
  }
  if (filterEscalation !== 'all') {
    filteredCases = filteredCases.filter(c => c.escalationLevel === parseInt(filterEscalation));
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Cases Map View</h1>
        <Link href="/cases" className="btn">
          View List
        </Link>
      </div>

      <p style={{ color: '#4b5563', marginBottom: '1.5rem' }}>
        Interactive map showing all civic cases with ward-based zoning colored by severity. Click on markers or zones to view details.
      </p>

      {/* Filters */}
      <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <div>
          <label style={{ marginRight: '0.5rem', fontWeight: '500' }}>
            <input 
              type="checkbox"
              checked={showWardZones}
              onChange={(e) => setShowWardZones(e.target.checked)}
              style={{ marginRight: '0.5rem' }}
            />
            Show Ward Zones
          </label>
        </div>

        <div>
          <label style={{ marginRight: '0.5rem', fontWeight: '500' }}>
            <input 
              type="checkbox"
              checked={showHeatmap}
              onChange={(e) => setShowHeatmap(e.target.checked)}
              style={{ marginRight: '0.5rem' }}
            />
            Show Heatmap
          </label>
        </div>

        <div style={{ borderLeft: '2px solid #e5e7eb', paddingLeft: '1.5rem' }}>
          <label style={{ marginRight: '0.5rem', fontWeight: '500' }}>Severity:</label>
          <select 
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="form-select" style={{ width: 'auto', display: 'inline-block' }}
          >
            <option value="all">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>

        <div>
          <label style={{ marginRight: '0.5rem', fontWeight: '500' }}>Status:</label>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="form-select" style={{ width: 'auto', display: 'inline-block' }}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div>
          <label style={{ marginRight: '0.5rem', fontWeight: '500' }}>Escalation:</label>
          <select 
            value={filterEscalation}
            onChange={(e) => setFilterEscalation(e.target.value)}
            className="form-select" style={{ width: 'auto', display: 'inline-block' }}
          >
            <option value="all">All Levels</option>
            <option value="0">Level 0</option>
            <option value="1">Level 1</option>
            <option value="2">Level 2</option>
            <option value="3">Level 3</option>
            <option value="4">Level 4</option>
          </select>
        </div>

        <div style={{ marginLeft: 'auto', fontSize: '0.875rem', color: '#6b7280' }}>
          Showing {filteredCases.length} of {hardcodedCases.length} cases
        </div>
      </div>

      {/* Map */}
      {filteredCases.length > 0 ? (
        <AllCasesMap cases={filteredCases} showWardZones={showWardZones} showHeatmap={showHeatmap} />
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
          No cases found matching the selected filters.
        </div>
      )}

      {/* Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
        <div className="card" style={{ backgroundColor: '#fef2f2', border: '2px solid #fecaca' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#b91c1c' }}>
            {filteredCases.filter(c => c.aiEvaluation.severity === 'critical').length}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#dc2626' }}>Critical Cases</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fff7ed', border: '2px solid #fed7aa' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#c2410c' }}>
            {filteredCases.filter(c => c.aiEvaluation.severity === 'high').length}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#ea580c' }}>High Severity</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fefce8', border: '2px solid #fef08a' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#a16207' }}>
            {filteredCases.filter(c => c.aiEvaluation.severity === 'medium').length}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#ca8a04' }}>Medium Severity</div>
        </div>
        <div className="card" style={{ backgroundColor: '#f0fdf4', border: '2px solid #bbf7d0' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#15803d' }}>
            {Array.from(new Set(filteredCases.map(c => c.location.ward || 'Unknown'))).length}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#059669' }}>Active Wards</div>
        </div>
      </div>
    </div>
  );
}
