'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState } from 'react';
import { hardcodedCases } from '@/data/cases';
import { List, MapPin, Filter, AlertCircle, TrendingUp, Activity } from 'lucide-react';

// Dynamically import map component (client-side only)
const AllCasesMap = dynamic(() => import('@/app/components/AllCasesMap'), {
  ssr: false,
  loading: () => <div className="map-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6', borderRadius: '0.5rem', border: '2px solid #e5e7eb' }}>
    <div style={{ textAlign: 'center' }}>
      <MapPin size={48} style={{ margin: '0 auto', color: '#9ca3af' }} />
      <p style={{ marginTop: '1rem', color: '#6b7280' }}>Loading map...</p>
    </div>
  </div>
});

export default function MapViewPage() {
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterEscalation, setFilterEscalation] = useState<string>('all');
  const [showWardZones, setShowWardZones] = useState<boolean>(true);
  const [showHeatmap, setShowHeatmap] = useState<boolean>(false);
  const [showLegend, setShowLegend] = useState<boolean>(true);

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
    <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '2rem' }}>
      {/* Header */}
      <div className="flex flex-col md-header" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={28} />
            Cases Map View
          </h1>
          <Link href="/cases" className="btn btn-primary">
            <List size={18} />
            View List
          </Link>
        </div>
        <p style={{ color: '#4b5563', marginTop: '0.5rem', fontSize: '0.875rem' }}>
          Interactive map showing all civic cases with ward-based zoning colored by severity
        </p>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontWeight: '600', fontSize: '0.875rem' }}>
          <Filter size={16} />
          Filters & Options
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>
              <input 
                type="checkbox"
                checked={showWardZones}
                onChange={(e) => setShowWardZones(e.target.checked)}
              />
              Ward Zones
            </label>
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>
              <input 
                type="checkbox"
                checked={showHeatmap}
                onChange={(e) => setShowHeatmap(e.target.checked)}
              />
              Heatmap
            </label>
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>
              <input 
                type="checkbox"
                checked={showLegend}
                onChange={(e) => setShowLegend(e.target.checked)}
              />
              Legend
            </label>
          </div>

          <div style={{ borderLeft: '2px solid #e5e7eb', paddingLeft: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <label style={{ fontWeight: '500', fontSize: '0.875rem' }}>Severity:</label>
            <select 
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="form-select" style={{ width: 'auto', display: 'inline-block', padding: '0.5rem', fontSize: '0.875rem' }}
            >
              <option value="all">All</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <label style={{ fontWeight: '500', fontSize: '0.875rem' }}>Status:</label>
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <label style={{ fontWeight: '500', fontSize: '0.875rem' }}>Escalation:</label>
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

          <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Activity size={14} />
            {filteredCases.length} of {hardcodedCases.length} cases
          </div>
        </div>
      </div>

      {/* Map */}
      <div style={{ marginBottom: '1.5rem' }}>
        {filteredCases.length > 0 ? (
          <AllCasesMap cases={filteredCases} showWardZones={showWardZones} showHeatmap={showHeatmap} showLegend={showLegend} />
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
            <AlertCircle size={48} style={{ margin: '0 auto', marginBottom: '1rem' }} />
            <p>No cases found matching the selected filters.</p>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 grid-cols-sm-2 grid-cols-lg-4" style={{ gap: '1rem' }}>
        <div className="card" style={{ backgroundColor: '#fef2f2', border: '2px solid #fecaca' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <AlertCircle size={20} style={{ color: '#dc2626' }} />
            <div style={{ fontSize: '0.75rem', color: '#dc2626', fontWeight: '600' }}>CRITICAL CASES</div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#b91c1c' }}>
            {filteredCases.filter(c => c.aiEvaluation.severity === 'critical').length}
          </div>
        </div>
        <div className="card" style={{ backgroundColor: '#fff7ed', border: '2px solid #fed7aa' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <TrendingUp size={20} style={{ color: '#ea580c' }} />
            <div style={{ fontSize: '0.75rem', color: '#ea580c', fontWeight: '600' }}>HIGH SEVERITY</div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#c2410c' }}>
            {filteredCases.filter(c => c.aiEvaluation.severity === 'high').length}
          </div>
        </div>
        <div className="card" style={{ backgroundColor: '#fefce8', border: '2px solid #fef08a' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Activity size={20} style={{ color: '#ca8a04' }} />
            <div style={{ fontSize: '0.75rem', color: '#ca8a04', fontWeight: '600' }}>MEDIUM SEVERITY</div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#a16207' }}>
            {filteredCases.filter(c => c.aiEvaluation.severity === 'medium').length}
          </div>
        </div>
        <div className="card" style={{ backgroundColor: '#f0fdf4', border: '2px solid #bbf7d0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <MapPin size={20} style={{ color: '#059669' }} />
            <div style={{ fontSize: '0.75rem', color: '#059669', fontWeight: '600' }}>ACTIVE WARDS</div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#15803d' }}>
            {Array.from(new Set(filteredCases.map(c => c.location.ward || 'Unknown'))).length}
          </div>
        </div>
      </div>
    </div>
  );
}
