'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          CIVIC ARBITER
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>
          Automated Decision-Making System for Civic Issue Management
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
        <Link href="/submit" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #10b981', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem' }}>
              Submit Issue
            </h2>
            <p style={{ color: '#6b7280' }}>
              Report new civic issues with AI-powered evaluation
            </p>
          </div>
        </Link>

        <Link href="/cases" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #3b82f6', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6', marginBottom: '0.5rem' }}>
              Browse Cases
            </h2>
            <p style={{ color: '#6b7280' }}>
              View and filter all civic cases
            </p>
          </div>
        </Link>

        <Link href="/map" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #14b8a6', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#14b8a6', marginBottom: '0.5rem' }}>
              Map View
            </h2>
            <p style={{ color: '#6b7280' }}>
              Interactive map of all cases
            </p>
          </div>
        </Link>

        <Link href="/authority" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #8b5cf6', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#8b5cf6', marginBottom: '0.5rem' }}>
              Authority Queue
            </h2>
            <p style={{ color: '#6b7280' }}>
              Priority-ordered action queues
            </p>
          </div>
        </Link>

        <Link href="/escalation" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #f59e0b', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f59e0b', marginBottom: '0.5rem' }}>
              Escalation Monitor
            </h2>
            <p style={{ color: '#6b7280' }}>
              Track escalation levels
            </p>
          </div>
        </Link>

        <Link href="/neglect-ledger" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #ef4444', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ef4444', marginBottom: '0.5rem' }}>
              Neglect Ledger
            </h2>
            <p style={{ color: '#6b7280' }}>
              Accountability tracking
            </p>
          </div>
        </Link>

        <Link href="/analytics" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #6366f1', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#6366f1', marginBottom: '0.5rem' }}>
              Analytics
            </h2>
            <p style={{ color: '#6b7280' }}>
              Data visualization
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
