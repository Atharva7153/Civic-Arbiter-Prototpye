'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { evaluateIssue } from '@/lib/ai-engine';
import { Category } from '@/types/case';

export default function SubmitPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    description: '',
    address: '',
    latitude: '',
    longitude: '',
    ward: '',
    zone: '',
    category: '' as Category | ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiPreview, setAiPreview] = useState<any>(null);

  const categories: Category[] = [
    'damaged-road',
    'waste-accumulation',
    'unsafe-infrastructure',
    'water-leakage',
    'public-safety-hazard',
    'street-lighting',
    'drainage',
    'other'
  ];

  const handlePreview = () => {
    if (formData.description) {
      const evaluation = evaluateIssue(
        formData.description, 
        formData.category as Category | undefined
      );
      setAiPreview(evaluation);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      alert('Case submitted successfully! In a real system, this would be saved to the database.');
      router.push('/cases');
    }, 1000);
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>Submit Civic Issue</h1>
      
      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label className="form-label">
            Issue Description *
          </label>
          <textarea
            required
            rows={5}
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="form-textarea"
            placeholder="Describe the civic issue in detail..."
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>
            Category (Optional - AI will auto-detect)
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value as Category})}
            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
          >
            <option value="">Auto-detect</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>
              Latitude *
            </label>
            <input
              type="number"
              step="any"
              required
              value={formData.latitude}
              onChange={(e) => setFormData({...formData, latitude: e.target.value})}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
              placeholder="28.6139"
            />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>
              Longitude *
            </label>
            <input
              type="number"
              step="any"
              required
              value={formData.longitude}
              onChange={(e) => setFormData({...formData, longitude: e.target.value})}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
              placeholder="77.2090"
            />
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>
            Address *
          </label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
            placeholder="Street address, landmark, area"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '25px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>
              Ward
            </label>
            <input
              type="text"
              value={formData.ward}
              onChange={(e) => setFormData({...formData, ward: e.target.value})}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
              placeholder="Ward 12"
            />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>
              Zone
            </label>
            <input
              type="text"
              value={formData.zone}
              onChange={(e) => setFormData({...formData, zone: e.target.value})}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
              placeholder="Central Zone"
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <button
            type="button"
            onClick={handlePreview}
            style={{ padding: '12px 25px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Preview AI Evaluation
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            style={{ padding: '12px 25px', backgroundColor: isSubmitting ? '#9ca3af' : '#10b981', color: 'white', border: 'none', borderRadius: '4px', fontSize: '15px', fontWeight: 'bold', cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Case'}
          </button>
        </div>
      </form>

      {aiPreview && (
        <div style={{ marginTop: '30px', backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', border: '2px solid #3b82f6' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>AI Evaluation Preview</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <strong>Category:</strong>
              <p style={{ marginTop: '5px', textTransform: 'capitalize' }}>{aiPreview.category.replace('-', ' ')}</p>
            </div>
            <div>
              <strong>Risk Type:</strong>
              <p style={{ marginTop: '5px', textTransform: 'capitalize' }}>{aiPreview.riskType}</p>
            </div>
            <div>
              <strong>Severity:</strong>
              <p style={{ 
                marginTop: '5px', 
                textTransform: 'capitalize', 
                fontWeight: 'bold',
                color: aiPreview.severity === 'critical' ? '#DC2626' :
                       aiPreview.severity === 'high' ? '#EA580C' :
                       aiPreview.severity === 'medium' ? '#D97706' : '#65A30D'
              }}>
                {aiPreview.severity}
              </p>
            </div>
            <div>
              <strong>Urgency:</strong>
              <p style={{ marginTop: '5px', textTransform: 'capitalize' }}>{aiPreview.urgency}</p>
            </div>
            <div>
              <strong>Responsibility:</strong>
              <p style={{ marginTop: '5px', textTransform: 'capitalize' }}>{aiPreview.responsibilityClass}</p>
            </div>
            <div>
              <strong>Confidence:</strong>
              <p style={{ marginTop: '5px' }}>{(aiPreview.confidenceScore * 100).toFixed(1)}%</p>
            </div>
          </div>
          
          <div style={{ marginTop: '20px' }}>
            <strong>AI Reasoning:</strong>
            <p style={{ marginTop: '10px', fontSize: '14px', lineHeight: '1.6', color: '#555' }}>{aiPreview.reasoning}</p>
          </div>
        </div>
      )}
    </div>
  );
}
