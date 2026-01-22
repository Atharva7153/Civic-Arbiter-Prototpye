'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { evaluateIssue } from '@/lib/ai-engine';
import { Category } from '@/types/case';
import { FileText, Send, Eye, MapPin } from 'lucide-react';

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
    <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '2rem' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <FileText size={28} />
        Submit Civic Issue
      </h1>
      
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

        <div className="grid grid-cols-1 grid-cols-sm-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
          <div className="form-group">
            <label className="form-label">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} />
                Latitude *
              </div>
            </label>
            <input
              type="number"
              step="any"
              required
              value={formData.latitude}
              onChange={(e) => setFormData({...formData, latitude: e.target.value})}
              className="form-input"
              placeholder="28.6139"
            />
          </div>
          <div className="form-group">
            <label className="form-label">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} />
                Longitude *
              </div>
            </label>
            <input
              type="number"
              step="any"
              required
              value={formData.longitude}
              onChange={(e) => setFormData({...formData, longitude: e.target.value})}
              className="form-input"
              placeholder="77.2090"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">
            Address *
          </label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            className="form-input"
            placeholder="Street address, landmark, area"
          />
        </div>

        <div className="grid grid-cols-1 grid-cols-sm-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">
              Ward
            </label>
            <input
              type="text"
              value={formData.ward}
              onChange={(e) => setFormData({...formData, ward: e.target.value})}
              className="form-input"
              placeholder="Ward 12"
            />
          </div>
          <div className="form-group">
            <label className="form-label">
              Zone
            </label>
            <input
              type="text"
              value={formData.zone}
              onChange={(e) => setFormData({...formData, zone: e.target.value})}
              className="form-input"
              placeholder="Central Zone"
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handlePreview}
            className="btn btn-primary"
          >
            <Eye size={18} />
            Preview AI Evaluation
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-success"
            style={{ opacity: isSubmitting ? 0.6 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
          >
            <Send size={18} />
            {isSubmitting ? 'Submitting...' : 'Submit Case'}
          </button>
        </div>
      </form>

      {aiPreview && (
        <div className="card" style={{ marginTop: '1.5rem', border: '2px solid #3b82f6' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Eye size={22} />
            AI Evaluation Preview
          </h2>
          
          <div className="grid grid-cols-1 grid-cols-sm-2" style={{ gap: '1rem' }}>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Category:</strong>
              <p style={{ marginTop: '0.25rem', textTransform: 'capitalize', fontSize: '0.875rem' }}>{aiPreview.category.replace('-', ' ')}</p>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Risk Type:</strong>
              <p style={{ marginTop: '0.25rem', textTransform: 'capitalize', fontSize: '0.875rem' }}>{aiPreview.riskType}</p>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Severity:</strong>
              <p style={{ 
                marginTop: '0.25rem', 
                textTransform: 'capitalize', 
                fontWeight: 'bold',
                fontSize: '0.875rem',
                color: aiPreview.severity === 'critical' ? '#DC2626' :
                       aiPreview.severity === 'high' ? '#EA580C' :
                       aiPreview.severity === 'medium' ? '#D97706' : '#65A30D'
              }}>
                {aiPreview.severity}
              </p>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Urgency:</strong>
              <p style={{ marginTop: '0.25rem', textTransform: 'capitalize', fontSize: '0.875rem' }}>{aiPreview.urgency}</p>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Responsibility:</strong>
              <p style={{ marginTop: '0.25rem', textTransform: 'capitalize', fontSize: '0.875rem' }}>{aiPreview.responsibilityClass}</p>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Confidence:</strong>
              <p style={{ marginTop: '0.25rem', fontSize: '0.875rem' }}>{(aiPreview.confidenceScore * 100).toFixed(1)}%</p>
            </div>
          </div>
          
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
            <strong style={{ fontSize: '0.875rem' }}>AI Reasoning:</strong>
            <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', lineHeight: '1.6', color: '#555' }}>{aiPreview.reasoning}</p>
          </div>
        </div>
      )}
    </div>
  );
}
