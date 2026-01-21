'use client';

import { useEffect } from 'react';
import { hardcodedCases } from '@/data/cases';

declare global {
  interface Window {
    google: any;
  }
}

export default function AnalyticsPage() {
  useEffect(() => {
    // Load Google Charts
    const script = document.createElement('script');
    script.src = 'https://www.gstatic.com/charts/loader.js';
    script.onload = () => {
      window.google.charts.load('current', { packages: ['corechart', 'bar'] });
      window.google.charts.setOnLoadCallback(drawCharts);
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const drawCharts = () => {
    drawCategoryDistribution();
    drawSeverityDistribution();
    drawEscalationDistribution();
    drawStatusDistribution();
    drawPriorityScoreDistribution();
    drawZoneDistribution();
    drawCasesOverTime();
    drawAuthorityPerformance();
    drawResolutionTimeDistribution();
    drawWardPerformance();
    drawCategoryTrends();
    drawResponseTimeAnalysis();
  };

  const drawCategoryDistribution = () => {
    const categoryCount: Record<string, number> = {};
    hardcodedCases.forEach(c => {
      categoryCount[c.aiEvaluation.category] = (categoryCount[c.aiEvaluation.category] || 0) + 1;
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Category', 'Count'],
      ...Object.entries(categoryCount).map(([cat, count]) => [
        cat.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        count
      ])
    ]);

    const options = {
      title: 'Issue Distribution by Category',
      pieHole: 0.4,
      colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'],
    };

    const chart = new window.google.visualization.PieChart(document.getElementById('category_chart'));
    chart.draw(data, options);
  };

  const drawSeverityDistribution = () => {
    const severityCount: Record<string, number> = {
      'low': 0,
      'medium': 0,
      'high': 0,
      'critical': 0
    };
    hardcodedCases.forEach(c => {
      severityCount[c.aiEvaluation.severity]++;
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Severity', 'Count', { role: 'style' }],
      ['Low', severityCount.low, '#65A30D'],
      ['Medium', severityCount.medium, '#D97706'],
      ['High', severityCount.high, '#EA580C'],
      ['Critical', severityCount.critical, '#DC2626']
    ]);

    const options = {
      title: 'Issue Distribution by Severity',
      legend: { position: 'none' },
      vAxis: { title: 'Number of Cases' },
      hAxis: { title: 'Severity Level' }
    };

    const chart = new window.google.visualization.ColumnChart(document.getElementById('severity_chart'));
    chart.draw(data, options);
  };

  const drawEscalationDistribution = () => {
    const escalationCount: Record<number, number> = {
      0: 0, 1: 0, 2: 0, 3: 0, 4: 0
    };
    hardcodedCases.forEach(c => {
      escalationCount[c.escalationLevel]++;
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Escalation Level', 'Count', { role: 'style' }],
      ['Level 0', escalationCount[0], '#22C55E'],
      ['Level 1', escalationCount[1], '#84CC16'],
      ['Level 2', escalationCount[2], '#EAB308'],
      ['Level 3', escalationCount[3], '#F97316'],
      ['Level 4', escalationCount[4], '#DC2626']
    ]);

    const options = {
      title: 'Cases by Escalation Level',
      legend: { position: 'none' },
      vAxis: { title: 'Number of Cases' },
      hAxis: { title: 'Escalation Level' }
    };

    const chart = new window.google.visualization.ColumnChart(document.getElementById('escalation_chart'));
    chart.draw(data, options);
  };

  const drawStatusDistribution = () => {
    const statusCount: Record<string, number> = {};
    hardcodedCases.forEach(c => {
      statusCount[c.resolutionStatus] = (statusCount[c.resolutionStatus] || 0) + 1;
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Status', 'Count'],
      ...Object.entries(statusCount).map(([status, count]) => [
        status.charAt(0).toUpperCase() + status.slice(1),
        count
      ])
    ]);

    const options = {
      title: 'Cases by Resolution Status',
      colors: ['#EF4444', '#3B82F6', '#10B981', '#6B7280']
    };

    const chart = new window.google.visualization.PieChart(document.getElementById('status_chart'));
    chart.draw(data, options);
  };

  const drawPriorityScoreDistribution = () => {
    const scoreRanges = {
      '0-25': 0,
      '26-50': 0,
      '51-75': 0,
      '76-90': 0,
      '91-100': 0
    };

    hardcodedCases.forEach(c => {
      if (c.priorityScore <= 25) scoreRanges['0-25']++;
      else if (c.priorityScore <= 50) scoreRanges['26-50']++;
      else if (c.priorityScore <= 75) scoreRanges['51-75']++;
      else if (c.priorityScore <= 90) scoreRanges['76-90']++;
      else scoreRanges['91-100']++;
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Priority Range', 'Count', { role: 'style' }],
      ['0-25', scoreRanges['0-25'], '#9CA3AF'],
      ['26-50', scoreRanges['26-50'], '#65A30D'],
      ['51-75', scoreRanges['51-75'], '#D97706'],
      ['76-90', scoreRanges['76-90'], '#EA580C'],
      ['91-100', scoreRanges['91-100'], '#DC2626']
    ]);

    const options = {
      title: 'Priority Score Distribution',
      legend: { position: 'none' },
      vAxis: { title: 'Number of Cases' },
      hAxis: { title: 'Priority Score Range' }
    };

    const chart = new window.google.visualization.ColumnChart(document.getElementById('priority_chart'));
    chart.draw(data, options);
  };

  const drawZoneDistribution = () => {
    const zoneCount: Record<string, number> = {};
    hardcodedCases.forEach(c => {
      const zone = c.location.zone || 'Unknown';
      zoneCount[zone] = (zoneCount[zone] || 0) + 1;
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Zone', 'Count'],
      ...Object.entries(zoneCount).map(([zone, count]) => [zone, count])
    ]);

    const options = {
      title: 'Cases by Geographic Zone',
      colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
    };

    const chart = new window.google.visualization.PieChart(document.getElementById('zone_chart'));
    chart.draw(data, options);
  };

  const drawCasesOverTime = () => {
    // Group cases by creation date (day)
    const dateMap = new Map<string, number>();
    hardcodedCases.forEach(c => {
      const dateKey = c.createdAt.toLocaleDateString();
      dateMap.set(dateKey, (dateMap.get(dateKey) || 0) + 1);
    });

    // Sort by date and create cumulative count
    const sortedDates = Array.from(dateMap.entries())
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime());
    
    let cumulative = 0;
    const data = window.google.visualization.arrayToDataTable([
      ['Date', 'New Cases', 'Cumulative'],
      ...sortedDates.map(([date, count]) => {
        cumulative += count;
        return [date, count, cumulative];
      })
    ]);

    const options = {
      title: 'Cases Over Time',
      seriesType: 'bars',
      series: { 1: { type: 'line', color: '#DC2626', lineWidth: 3 } },
      colors: ['#3B82F6'],
      vAxis: { title: 'Number of Cases' },
      hAxis: { title: 'Date', slantedText: true, slantedTextAngle: 45 }
    };

    const chart = new window.google.visualization.ComboChart(document.getElementById('timeline_chart'));
    chart.draw(data, options);
  };

  const drawAuthorityPerformance = () => {
    // Count cases by authority and calculate resolution rate
    const authorityStats = new Map<string, { total: number; resolved: number }>();
    
    hardcodedCases.forEach(c => {
      const authority = c.assignedAuthority || 'Unassigned';
      if (!authorityStats.has(authority)) {
        authorityStats.set(authority, { total: 0, resolved: 0 });
      }
      const stats = authorityStats.get(authority)!;
      stats.total++;
      if (c.resolutionStatus === 'resolved') {
        stats.resolved++;
      }
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Authority', 'Total Cases', 'Resolved Cases', 'Resolution Rate (%)'],
      ...Array.from(authorityStats.entries()).map(([authority, stats]) => [
        authority,
        stats.total,
        stats.resolved,
        Math.round((stats.resolved / stats.total) * 100)
      ])
    ]);

    const options = {
      title: 'Authority Performance & Workload',
      vAxis: { title: 'Number of Cases' },
      hAxis: { title: 'Authority', slantedText: true, slantedTextAngle: 30 },
      seriesType: 'bars',
      series: { 2: { type: 'line', targetAxisIndex: 1, color: '#10B981', lineWidth: 3 } },
      vAxes: {
        0: { title: 'Cases' },
        1: { title: 'Resolution Rate (%)' }
      },
      colors: ['#3B82F6', '#8B5CF6']
    };

    const chart = new window.google.visualization.ComboChart(document.getElementById('authority_chart'));
    chart.draw(data, options);
  };

  const drawResolutionTimeDistribution = () => {
    // Calculate resolution time in hours for resolved cases
    const resolvedCases = hardcodedCases.filter(c => c.resolvedAt);
    const timeRanges = {
      '0-24 hours': 0,
      '1-3 days': 0,
      '3-7 days': 0,
      '1-2 weeks': 0,
      '2+ weeks': 0
    };

    resolvedCases.forEach(c => {
      if (c.resolvedAt) {
        const hours = (c.resolvedAt.getTime() - c.createdAt.getTime()) / (1000 * 60 * 60);
        if (hours <= 24) timeRanges['0-24 hours']++;
        else if (hours <= 72) timeRanges['1-3 days']++;
        else if (hours <= 168) timeRanges['3-7 days']++;
        else if (hours <= 336) timeRanges['1-2 weeks']++;
        else timeRanges['2+ weeks']++;
      }
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Time Range', 'Cases', { role: 'style' }],
      ['0-24 hours', timeRanges['0-24 hours'], '#10B981'],
      ['1-3 days', timeRanges['1-3 days'], '#84CC16'],
      ['3-7 days', timeRanges['3-7 days'], '#EAB308'],
      ['1-2 weeks', timeRanges['1-2 weeks'], '#F97316'],
      ['2+ weeks', timeRanges['2+ weeks'], '#DC2626']
    ]);

    const options = {
      title: 'Resolution Time Distribution (Resolved Cases Only)',
      legend: { position: 'none' },
      vAxis: { title: 'Number of Cases' },
      hAxis: { title: 'Time to Resolution' }
    };

    const chart = new window.google.visualization.ColumnChart(document.getElementById('resolution_time_chart'));
    chart.draw(data, options);
  };

  const drawWardPerformance = () => {
    // Analyze ward-level metrics
    const wardStats = new Map<string, { 
      total: number; 
      critical: number; 
      avgPriority: number;
      totalPriority: number;
    }>();

    hardcodedCases.forEach(c => {
      const ward = c.location.ward || 'Unknown';
      if (!wardStats.has(ward)) {
        wardStats.set(ward, { total: 0, critical: 0, avgPriority: 0, totalPriority: 0 });
      }
      const stats = wardStats.get(ward)!;
      stats.total++;
      stats.totalPriority += c.priorityScore;
      if (c.aiEvaluation.severity === 'critical') {
        stats.critical++;
      }
    });

    // Calculate averages
    wardStats.forEach(stats => {
      stats.avgPriority = Math.round(stats.totalPriority / stats.total);
    });

    const data = window.google.visualization.arrayToDataTable([
      ['Ward', 'Total Cases', 'Critical Cases', 'Avg Priority'],
      ...Array.from(wardStats.entries()).map(([ward, stats]) => [
        ward,
        stats.total,
        stats.critical,
        stats.avgPriority
      ])
    ]);

    const options = {
      title: 'Ward-wise Case Analysis',
      vAxis: { title: 'Count / Score' },
      hAxis: { title: 'Ward' },
      seriesType: 'bars',
      series: { 2: { type: 'line', targetAxisIndex: 0, color: '#DC2626', lineWidth: 3 } },
      colors: ['#3B82F6', '#F59E0B']
    };

    const chart = new window.google.visualization.ComboChart(document.getElementById('ward_chart'));
    chart.draw(data, options);
  };

  const drawCategoryTrends = () => {
    // Show category distribution over severity levels
    const categories = Array.from(new Set(hardcodedCases.map(c => c.aiEvaluation.category)));
    const severities = ['low', 'medium', 'high', 'critical'];
    
    const dataArray: any[] = [['Category', ...severities]];
    
    categories.forEach(category => {
      const row: any[] = [category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')];
      severities.forEach(severity => {
        const count = hardcodedCases.filter(c => 
          c.aiEvaluation.category === category && c.aiEvaluation.severity === severity
        ).length;
        row.push(count);
      });
      dataArray.push(row);
    });

    const data = window.google.visualization.arrayToDataTable(dataArray);

    const options = {
      title: 'Category vs Severity Distribution',
      isStacked: true,
      colors: ['#65A30D', '#D97706', '#EA580C', '#DC2626'],
      vAxis: { title: 'Number of Cases' },
      hAxis: { title: 'Category', slantedText: true, slantedTextAngle: 30 }
    };

    const chart = new window.google.visualization.ColumnChart(document.getElementById('category_trend_chart'));
    chart.draw(data, options);
  };

  const drawResponseTimeAnalysis = () => {
    // Calculate time from creation to first escalation
    const withEscalation = hardcodedCases.filter(c => c.escalationHistory.length > 0);
    
    const data = window.google.visualization.arrayToDataTable([
      ['Case ID', 'Hours to Escalation', 'Escalation Level', 'Priority Score'],
      ...withEscalation.map(c => {
        const firstEscalation = c.escalationHistory[0];
        const hours = (firstEscalation.timestamp.getTime() - c.createdAt.getTime()) / (1000 * 60 * 60);
        return [
          c.id,
          Math.round(hours * 10) / 10,
          c.escalationLevel,
          c.priorityScore
        ];
      })
    ]);

    const options = {
      title: 'Response Time Analysis (Hours to First Escalation)',
      hAxis: { title: 'Case ID', slantedText: true, slantedTextAngle: 45 },
      vAxis: { title: 'Hours' },
      seriesType: 'bars',
      series: {
        1: { type: 'line', targetAxisIndex: 1, color: '#F59E0B', lineWidth: 2 },
        2: { type: 'line', targetAxisIndex: 1, color: '#DC2626', lineWidth: 2 }
      },
      vAxes: {
        0: { title: 'Hours to Escalation' },
        1: { title: 'Level / Score' }
      },
      colors: ['#3B82F6']
    };

    const chart = new window.google.visualization.ComboChart(document.getElementById('response_time_chart'));
    chart.draw(data, options);
  };

  // Calculate statistics
  const totalCases = hardcodedCases.length;
  const criticalCases = hardcodedCases.filter(c => c.aiEvaluation.severity === 'critical').length;
  const highEscalation = hardcodedCases.filter(c => c.escalationLevel >= 3).length;
  const overdueCases = hardcodedCases.filter(c => Date.now() > c.urgencyDeadline.getTime()).length;
  const avgPriorityScore = Math.round(
    hardcodedCases.reduce((sum, c) => sum + c.priorityScore, 0) / totalCases
  );
  const unresolvedCases = hardcodedCases.filter(c => c.resolutionStatus !== 'resolved').length;

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Analytics Dashboard</h1>

      {/* Summary Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ backgroundColor: '#eff6ff', border: '2px solid #bfdbfe' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1d4ed8' }}>{totalCases}</div>
          <div style={{ fontSize: '0.875rem', color: '#2563eb' }}>Total Cases</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fef2f2', border: '2px solid #fecaca' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#b91c1c' }}>{criticalCases}</div>
          <div style={{ fontSize: '0.875rem', color: '#dc2626' }}>Critical Severity</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fff7ed', border: '2px solid #fed7aa' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#c2410c' }}>{highEscalation}</div>
          <div style={{ fontSize: '0.875rem', color: '#ea580c' }}>High Escalation</div>
        </div>
        <div className="card" style={{ backgroundColor: '#fefce8', border: '2px solid #fef08a' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#a16207' }}>{overdueCases}</div>
          <div style={{ fontSize: '0.875rem', color: '#ca8a04' }}>Overdue Cases</div>
        </div>
        <div className="card" style={{ backgroundColor: '#f3e8ff', border: '2px solid #d8b4fe' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#7e22ce' }}>{avgPriorityScore}</div>
          <div style={{ fontSize: '0.875rem', color: '#9333ea' }}>Avg Priority</div>
        </div>
        <div className="card" style={{ backgroundColor: '#f0fdf4', border: '2px solid #bbf7d0' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#15803d' }}>{unresolvedCases}</div>
          <div style={{ fontSize: '0.875rem', color: '#059669' }}>Unresolved</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
        <div className="card">
          <div id="timeline_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="authority_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="category_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="severity_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="ward_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="resolution_time_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="escalation_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="status_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="category_trend_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="response_time_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="priority_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>

        <div className="card">
          <div id="zone_chart" style={{ width: '100%', height: '400px' }}></div>
        </div>
      </div>
    </div>
  );
}
