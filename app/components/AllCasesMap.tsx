'use client';

import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
// @ts-ignore
import 'leaflet.heat';
import type { Case } from '@/types/case';
import Link from 'next/link';

interface AllCasesMapProps {
  cases: Case[];
  showWardZones?: boolean;
  showHeatmap?: boolean;
  showLegend?: boolean;
}

interface WardData {
  ward: string;
  cases: Case[];
  highestSeverity: 'low' | 'medium' | 'high' | 'critical';
  severityScore: number;
  bounds: {
    minLat: number;
    maxLat: number;
    minLng: number;
    maxLng: number;
  };
  center: [number, number];
}

const getSeverityScore = (severity: string): number => {
  switch (severity) {
    case 'critical': return 4;
    case 'high': return 3;
    case 'medium': return 2;
    case 'low': return 1;
    default: return 0;
  }
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical': return '#DC2626';
    case 'high': return '#EA580C';
    case 'medium': return '#D97706';
    case 'low': return '#65A30D';
    default: return '#3B82F6';
  }
};

const getSeverityFillColor = (severity: string, opacity: number = 0.3) => {
  const color = getSeverityColor(severity);
  return color;
};

const createCustomIcon = (severity: string) => {
  const color = getSeverityColor(severity);
  const svgIcon = `
    <svg width="30" height="45" viewBox="0 0 30 45" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 0C6.716 0 0 6.716 0 15c0 10.5 15 30 15 30s15-19.5 15-30C30 6.716 23.284 0 15 0z" 
            fill="${color}" stroke="white" stroke-width="2"/>
      <circle cx="15" cy="15" r="6" fill="white"/>
    </svg>
  `;
  
  return L.divIcon({
    html: svgIcon,
    className: 'custom-marker',
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -45]
  });
};

// Calculate ward zones from case locations
const calculateWardZones = (cases: Case[]): WardData[] => {
  const wardMap = new Map<string, Case[]>();
  
  // Group cases by ward
  cases.forEach(caseData => {
    const ward = caseData.location.ward || 'Unknown';
    if (!wardMap.has(ward)) {
      wardMap.set(ward, []);
    }
    wardMap.get(ward)!.push(caseData);
  });

  // Calculate zone data for each ward
  const wardZones: WardData[] = [];
  wardMap.forEach((wardCases, ward) => {
    // Find highest severity in ward
    let highestSeverityScore = 0;
    let highestSeverity: 'low' | 'medium' | 'high' | 'critical' = 'low';
    
    wardCases.forEach(c => {
      const score = getSeverityScore(c.aiEvaluation.severity);
      if (score > highestSeverityScore) {
        highestSeverityScore = score;
        highestSeverity = c.aiEvaluation.severity;
      }
    });

    // Calculate bounds
    const lats = wardCases.map(c => c.location.latitude);
    const lngs = wardCases.map(c => c.location.longitude);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    // Calculate center
    const centerLat = (minLat + maxLat) / 2;
    const centerLng = (minLng + maxLng) / 2;

    wardZones.push({
      ward,
      cases: wardCases,
      highestSeverity,
      severityScore: highestSeverityScore,
      bounds: { minLat, maxLat, minLng, maxLng },
      center: [centerLat, centerLng]
    });
  });

  return wardZones;
};

export default function AllCasesMap({ cases, showWardZones = true, showHeatmap = false, showLegend = true }: AllCasesMapProps) {
  useEffect(() => {
    // Calculate center point from all cases
    const avgLat = cases.reduce((sum, c) => sum + c.location.latitude, 0) / cases.length;
    const avgLng = cases.reduce((sum, c) => sum + c.location.longitude, 0) / cases.length;

    // Initialize map
    const map = L.map('all-cases-map').setView([avgLat, avgLng], 12);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Calculate ward zones
    const wardZones = calculateWardZones(cases);

    // Add heatmap layer if enabled
    let heatLayer: any = null;
    if (showHeatmap) {
      // Prepare heatmap data [lat, lng, intensity]
      const heatmapData = cases.map(caseData => {
        // Intensity based on severity and priority
        const severityWeight = getSeverityScore(caseData.aiEvaluation.severity);
        const priorityWeight = caseData.priorityScore / 100;
        const intensity = severityWeight * 0.7 + priorityWeight * 0.3;
        
        return [
          caseData.location.latitude,
          caseData.location.longitude,
          intensity
        ];
      });

      // @ts-ignore - leaflet.heat doesn't have TypeScript definitions
      heatLayer = L.heatLayer(heatmapData, {
        radius: 35,
        blur: 25,
        maxZoom: 17,
        max: 5.0,
        gradient: {
          0.0: '#65A30D',  // low - green
          0.4: '#D97706',  // medium - yellow
          0.6: '#EA580C',  // high - orange
          0.8: '#DC2626'   // critical - red
        }
      }).addTo(map);
    }

    // Add ward zones if enabled
    if (showWardZones && wardZones.length > 0) {
      wardZones.forEach(zone => {
        // Create approximate polygon for ward based on bounds with some padding
        const padding = 0.008; // roughly 800m
        const polygon = L.polygon([
          [zone.bounds.minLat - padding, zone.bounds.minLng - padding],
          [zone.bounds.minLat - padding, zone.bounds.maxLng + padding],
          [zone.bounds.maxLat + padding, zone.bounds.maxLng + padding],
          [zone.bounds.maxLat + padding, zone.bounds.minLng - padding]
        ], {
          color: getSeverityColor(zone.highestSeverity),
          fillColor: getSeverityColor(zone.highestSeverity),
          fillOpacity: 0.15,
          weight: 2,
          dashArray: '5, 5'
        }).addTo(map);

        // Calculate severity breakdown
        const severityCounts = {
          critical: zone.cases.filter(c => c.aiEvaluation.severity === 'critical').length,
          high: zone.cases.filter(c => c.aiEvaluation.severity === 'high').length,
          medium: zone.cases.filter(c => c.aiEvaluation.severity === 'medium').length,
          low: zone.cases.filter(c => c.aiEvaluation.severity === 'low').length
        };

        const avgPriority = Math.round(
          zone.cases.reduce((sum, c) => sum + c.priorityScore, 0) / zone.cases.length
        );

        // Add ward label with info popup
        const wardLabel = L.marker(zone.center, {
          icon: L.divIcon({
            className: 'ward-label',
            html: `
              <div style="
                background: white;
                padding: 4px 10px;
                border: 2px solid ${getSeverityColor(zone.highestSeverity)};
                border-radius: 12px;
                font-weight: bold;
                font-size: 12px;
                color: ${getSeverityColor(zone.highestSeverity)};
                box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                white-space: nowrap;
              ">
                ${zone.ward}
              </div>
            `,
            iconSize: [100, 30],
            iconAnchor: [50, 15]
          })
        }).addTo(map);

        // Ward zone popup
        const zonePopup = `
          <div style="font-family: system-ui, sans-serif; min-width: 220px;">
            <div style="border-bottom: 2px solid ${getSeverityColor(zone.highestSeverity)}; padding-bottom: 8px; margin-bottom: 8px;">
              <strong style="font-size: 16px; color: ${getSeverityColor(zone.highestSeverity)};">
                Ward: ${zone.ward}
              </strong>
            </div>
            <div style="margin-bottom: 8px;">
              <strong>Total Cases:</strong> ${zone.cases.length}<br/>
              <strong>Avg Priority:</strong> ${avgPriority}<br/>
              <strong>Highest Severity:</strong> 
              <span style="color: ${getSeverityColor(zone.highestSeverity)}; font-weight: 600; text-transform: uppercase;">
                ${zone.highestSeverity}
              </span>
            </div>
            <div style="font-size: 12px; line-height: 1.6;">
              <strong style="display: block; margin-bottom: 4px;">Severity Breakdown:</strong>
              ${severityCounts.critical > 0 ? `<div style="color: #DC2626;">🔴 Critical: ${severityCounts.critical}</div>` : ''}
              ${severityCounts.high > 0 ? `<div style="color: #EA580C;">🟠 High: ${severityCounts.high}</div>` : ''}
              ${severityCounts.medium > 0 ? `<div style="color: #D97706;">🟡 Medium: ${severityCounts.medium}</div>` : ''}
              ${severityCounts.low > 0 ? `<div style="color: #65A30D;">🟢 Low: ${severityCounts.low}</div>` : ''}
            </div>
          </div>
        `;

        polygon.bindPopup(zonePopup);
        wardLabel.bindPopup(zonePopup);
      });
    }

    // Add markers for each case
    const markers: L.Marker[] = [];
    cases.forEach(caseData => {
      const icon = createCustomIcon(caseData.aiEvaluation.severity);
      const marker = L.marker(
        [caseData.location.latitude, caseData.location.longitude],
        { icon }
      ).addTo(map);

      // Create popup with case info
      const popupContent = `
        <div style="font-family: system-ui, sans-serif; min-width: 200px;">
          <strong style="color: ${getSeverityColor(caseData.aiEvaluation.severity)}; font-size: 14px;">
            ${caseData.id}
          </strong><br/>
          <span style="font-size: 12px; color: #1f2937; font-weight: 500;">
            ${caseData.aiEvaluation.category.replace('-', ' ').toUpperCase()}
          </span><br/>
          <span style="font-size: 11px; color: #4b5563;">${caseData.location.address}</span><br/>
          <div style="margin-top: 6px; display: flex; gap: 4px; flex-wrap: wrap;">
            <span style="font-size: 10px; padding: 2px 6px; background: ${getSeverityColor(caseData.aiEvaluation.severity)}; color: white; border-radius: 3px; font-weight: 600;">
              ${caseData.aiEvaluation.severity.toUpperCase()}
            </span>
            <span style="font-size: 10px; padding: 2px 6px; background: #374151; color: white; border-radius: 3px;">
              L${caseData.escalationLevel}
            </span>
            <span style="font-size: 10px; padding: 2px 6px; background: #f59e0b; color: white; border-radius: 3px;">
              Score: ${caseData.priorityScore}
            </span>
          </div>
          <div style="margin-top: 8px;">
            <a href="/case/${caseData.id}" style="font-size: 11px; color: #2563eb; text-decoration: none; font-weight: 500;">
              View Details →
            </a>
          </div>
        </div>
      `;
      marker.bindPopup(popupContent);
      markers.push(marker);
    });

    // Fit bounds to show all markers
    if (markers.length > 0) {
      const group = L.featureGroup(markers);
      map.fitBounds(group.getBounds().pad(0.1));
    }

    // Add legend
    const LegendControl = L.Control.extend({
      options: {
        position: 'bottomright'
      },
      onAdd: function() {
        const div = L.DomUtil.create('div', 'legend');
        div.style.cssText = 'background: white; padding: 12px; border-radius: 5px; border: 2px solid #e5e7eb; font-size: 12px;';
        div.innerHTML = `
          <strong style="display: block; margin-bottom: 8px; font-size: 13px;">Legend</strong>
          <div style="margin-bottom: 10px;">
            <strong style="display: block; margin-bottom: 6px; font-size: 11px; color: #6b7280;">Severity Markers</strong>
            <div style="display: flex; align-items: center; margin-bottom: 4px;">
              <div style="width: 20px; height: 20px; background: #DC2626; border-radius: 50%; margin-right: 8px;"></div>
              <span>Critical</span>
            </div>
            <div style="display: flex; align-items: center; margin-bottom: 4px;">
              <div style="width: 20px; height: 20px; background: #EA580C; border-radius: 50%; margin-right: 8px;"></div>
              <span>High</span>
            </div>
            <div style="display: flex; align-items: center; margin-bottom: 4px;">
              <div style="width: 20px; height: 20px; background: #D97706; border-radius: 50%; margin-right: 8px;"></div>
              <span>Medium</span>
            </div>
            <div style="display: flex; align-items: center;">
              <div style="width: 20px; height: 20px; background: #65A30D; border-radius: 50%; margin-right: 8px;"></div>
              <span>Low</span>
            </div>
          </div>
          ${showWardZones ? `
          <div style="border-top: 1px solid #e5e7eb; padding-top: 8px;">
            <strong style="display: block; margin-bottom: 6px; font-size: 11px; color: #6b7280;">Ward Zones</strong>
            <div style="display: flex; align-items: center; margin-bottom: 4px;">
              <div style="width: 30px; height: 3px; background: #4b5563; margin-right: 8px; border: 1px dashed #4b5563;"></div>
              <span style="font-size: 11px;">Colored by highest severity</span>
            </div>
          </div>
          ` : ''}
          ${showHeatmap ? `
          <div style="border-top: 1px solid #e5e7eb; padding-top: 8px;">
            <strong style="display: block; margin-bottom: 6px; font-size: 11px; color: #6b7280;">Heatmap</strong>
            <div style="font-size: 10px; line-height: 1.4;">
              <div style="display: flex; align-items: center; margin-bottom: 3px;">
                <div style="width: 12px; height: 12px; background: #DC2626; border-radius: 50%; margin-right: 6px;"></div>
                <span>High density/severity</span>
              </div>
              <div style="display: flex; align-items: center;">
                <div style="width: 12px; height: 12px; background: #65A30D; border-radius: 50%; margin-right: 6px;"></div>
                <span>Low density/severity</span>
              </div>
            </div>
          </div>
          ` : ''}
        `;
        return div;
      }
    });
    
    // Only add legend if showLegend is true
    if (showLegend) {
      const legend = new LegendControl();
      legend.addTo(map);
    }

    // Cleanup on unmount
    return () => {
      map.remove();
    };
  }, [cases, showWardZones, showHeatmap, showLegend]);

  return (
    <div 
      id="all-cases-map" 
      className="map-container"
      style={{ 
        borderRadius: '0.5rem',
        border: '2px solid #e5e7eb',
        overflow: 'hidden'
      }}
    />
  );
}
