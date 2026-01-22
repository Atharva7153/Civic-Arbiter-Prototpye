'use client';

import Link from 'next/link';
import { FileText, List, Map, Shield, AlertTriangle, BookOpen, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>
          CIVIC ARBITER
        </h1>
        <p style={{ fontSize: '1rem', color: '#6b7280' }}>
          Automated Decision-Making System for Civic Issue Management
        </p>
      </div>

      <div className="grid grid-cols-1 grid-cols-sm-2" style={{ gap: '1.25rem', maxWidth: '900px', margin: '0 auto' }}>
        <Link href="/submit" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #10b981', transition: 'transform 0.2s', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <FileText size={24} style={{ color: '#10b981' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981' }}>
                Submit Issue
              </h2>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              Report new civic issues with AI-powered evaluation
            </p>
          </div>
        </Link>

        <Link href="/cases" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #3b82f6', transition: 'transform 0.2s', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <List size={24} style={{ color: '#3b82f6' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#3b82f6' }}>
                Browse Cases
              </h2>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              View and filter all civic cases
            </p>
          </div>
        </Link>

        <Link href="/map" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #14b8a6', transition: 'transform 0.2s', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <Map size={24} style={{ color: '#14b8a6' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#14b8a6' }}>
                Map View
              </h2>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              Interactive map of all cases
            </p>
          </div>
        </Link>

        <Link href="/authority" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #8b5cf6', transition: 'transform 0.2s', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <Shield size={24} style={{ color: '#8b5cf6' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#8b5cf6' }}>
                Authority Queue
              </h2>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              Priority-ordered action queues
            </p>
          </div>
        </Link>

        <Link href="/escalation" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #f59e0b', transition: 'transform 0.2s', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <AlertTriangle size={24} style={{ color: '#f59e0b' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#f59e0b' }}>
                Escalation Monitor
              </h2>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              Track escalation levels
            </p>
          </div>
        </Link>

        <Link href="/neglect-ledger" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #ef4444', transition: 'transform 0.2s', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <BookOpen size={24} style={{ color: '#ef4444' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#ef4444' }}>
                Neglect Ledger
              </h2>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              Accountability tracking
            </p>
          </div>
        </Link>

        <Link href="/analytics" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', borderLeft: '4px solid #6366f1', transition: 'transform 0.2s', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <BarChart3 size={24} style={{ color: '#6366f1' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#6366f1' }}>
                Analytics
              </h2>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              Data visualization
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
