'use client';

import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface CaseMapProps {
  latitude: number;
  longitude: number;
  address: string;
  caseId: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
}

// Fix for default marker icons in Leaflet with Next.js
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const getSeverityColor = (severity?: string) => {
  switch (severity) {
    case 'critical': return '#DC2626';
    case 'high': return '#EA580C';
    case 'medium': return '#D97706';
    case 'low': return '#65A30D';
    default: return '#3B82F6';
  }
};

export default function CaseMap({ latitude, longitude, address, caseId, severity }: CaseMapProps) {
  useEffect(() => {
    // Initialize map
    const map = L.map('map').setView([latitude, longitude], 15);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Add marker with custom color based on severity
    const marker = L.marker([latitude, longitude], { icon }).addTo(map);
    
    // Add popup with case info
    const popupContent = `
      <div style="font-family: system-ui, sans-serif;">
        <strong style="color: ${getSeverityColor(severity)}; font-size: 14px;">${caseId}</strong><br/>
        <span style="font-size: 12px; color: #4b5563;">${address}</span><br/>
        ${severity ? `<span style="font-size: 11px; color: ${getSeverityColor(severity)}; font-weight: 600; text-transform: uppercase;">${severity} severity</span>` : ''}
      </div>
    `;
    marker.bindPopup(popupContent).openPopup();

    // Add a colored circle to indicate severity zone
    if (severity) {
      L.circle([latitude, longitude], {
        color: getSeverityColor(severity),
        fillColor: getSeverityColor(severity),
        fillOpacity: 0.15,
        radius: 200 // 200 meters radius
      }).addTo(map);
    }

    // Cleanup on unmount
    return () => {
      map.remove();
    };
  }, [latitude, longitude, address, caseId, severity]);

  return (
    <div 
      id="map" 
      className="map-container"
      style={{ 
        borderRadius: '0.5rem',
        border: '1px solid #e5e7eb',
        overflow: 'hidden'
      }}
    />
  );
}
