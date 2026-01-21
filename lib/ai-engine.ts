import { AIEvaluation, Category, RiskType, Severity, Urgency, ResponsibilityClass } from '@/types/case';

/**
 * Simulates AI evaluation of civic issues
 * In production, this would call an actual AI API
 */
export function evaluateIssue(description: string, category?: Category): AIEvaluation {
  const lowerDesc = description.toLowerCase();
  
  // Determine category if not provided
  let detectedCategory: Category = category || 'other';
  if (!category) {
    if (lowerDesc.includes('pothole') || lowerDesc.includes('road') || lowerDesc.includes('crack')) {
      detectedCategory = 'damaged-road';
    } else if (lowerDesc.includes('garbage') || lowerDesc.includes('waste') || lowerDesc.includes('trash')) {
      detectedCategory = 'waste-accumulation';
    } else if (lowerDesc.includes('water') || lowerDesc.includes('leak') || lowerDesc.includes('pipe')) {
      detectedCategory = 'water-leakage';
    } else if (lowerDesc.includes('wall') || lowerDesc.includes('building') || lowerDesc.includes('collapse')) {
      detectedCategory = 'unsafe-infrastructure';
    } else if (lowerDesc.includes('manhole') || lowerDesc.includes('danger') || lowerDesc.includes('unsafe')) {
      detectedCategory = 'public-safety-hazard';
    } else if (lowerDesc.includes('light') || lowerDesc.includes('lamp')) {
      detectedCategory = 'street-lighting';
    } else if (lowerDesc.includes('drain') || lowerDesc.includes('flood')) {
      detectedCategory = 'drainage';
    }
  }

  // Determine risk type
  let riskType: RiskType = 'inconvenience';
  if (lowerDesc.includes('danger') || lowerDesc.includes('collapse') || lowerDesc.includes('hazard') || 
      lowerDesc.includes('accident') || lowerDesc.includes('unsafe') || lowerDesc.includes('manhole')) {
    riskType = 'safety';
  } else if (lowerDesc.includes('waste') || lowerDesc.includes('garbage') || lowerDesc.includes('health')) {
    riskType = 'health';
  } else if (lowerDesc.includes('water') || lowerDesc.includes('road') || lowerDesc.includes('drain')) {
    riskType = 'infrastructure';
  }

  // Determine severity
  let severity: Severity = 'low';
  if (lowerDesc.includes('critical') || lowerDesc.includes('emergency') || lowerDesc.includes('collapse') || 
      lowerDesc.includes('burst') || lowerDesc.includes('major')) {
    severity = 'critical';
  } else if (lowerDesc.includes('large') || lowerDesc.includes('significant') || lowerDesc.includes('serious')) {
    severity = 'high';
  } else if (lowerDesc.includes('moderate') || lowerDesc.includes('medium')) {
    severity = 'medium';
  }

  // Determine urgency
  let urgency: Urgency = 'medium-term';
  if (severity === 'critical' || lowerDesc.includes('immediate') || lowerDesc.includes('emergency')) {
    urgency = 'immediate';
  } else if (severity === 'high' || lowerDesc.includes('urgent')) {
    urgency = 'short-term';
  }

  // Determine responsibility class
  let responsibilityClass: ResponsibilityClass = 'local';
  if (severity === 'critical' || urgency === 'immediate') {
    responsibilityClass = 'emergency';
  } else if (severity === 'high' || riskType === 'safety') {
    responsibilityClass = 'ward-level';
  }

  // Generate reasoning
  const reasoning = generateReasoning(detectedCategory, riskType, severity, urgency);

  // Confidence score (simulated)
  const confidenceScore = 0.75 + Math.random() * 0.2;

  return {
    category: detectedCategory,
    riskType,
    severity,
    urgency,
    responsibilityClass,
    reasoning,
    confidenceScore: Math.round(confidenceScore * 100) / 100
  };
}

function generateReasoning(
  category: Category, 
  riskType: RiskType, 
  severity: Severity, 
  urgency: Urgency
): string {
  const reasons: string[] = [];

  // Add category-specific reasoning
  switch (category) {
    case 'damaged-road':
      reasons.push('Road infrastructure issue affecting traffic flow and vehicle safety.');
      break;
    case 'waste-accumulation':
      reasons.push('Sanitation issue with potential health implications.');
      break;
    case 'water-leakage':
      reasons.push('Water infrastructure failure causing resource wastage.');
      break;
    case 'unsafe-infrastructure':
      reasons.push('Structural integrity concern requiring technical assessment.');
      break;
    case 'public-safety-hazard':
      reasons.push('Direct threat to public safety requiring immediate attention.');
      break;
    case 'street-lighting':
      reasons.push('Public lighting infrastructure affecting visibility and security.');
      break;
    case 'drainage':
      reasons.push('Drainage system malfunction with water logging potential.');
      break;
  }

  // Add risk-specific reasoning
  switch (riskType) {
    case 'safety':
      reasons.push('Poses significant safety risk to citizens.');
      break;
    case 'health':
      reasons.push('Health hazard requiring sanitation intervention.');
      break;
    case 'infrastructure':
      reasons.push('Infrastructure maintenance required to prevent escalation.');
      break;
    case 'inconvenience':
      reasons.push('Quality of life impact on local community.');
      break;
  }

  // Add severity-based action
  switch (severity) {
    case 'critical':
      reasons.push('Critical severity demands emergency response protocol.');
      break;
    case 'high':
      reasons.push('High priority requiring prompt administrative action.');
      break;
    case 'medium':
      reasons.push('Moderate issue requiring scheduled intervention.');
      break;
    case 'low':
      reasons.push('Low impact issue suitable for routine maintenance cycle.');
      break;
  }

  // Add urgency timeline
  switch (urgency) {
    case 'immediate':
      reasons.push('Requires immediate response within hours.');
      break;
    case 'short-term':
      reasons.push('Should be addressed within 24-48 hours.');
      break;
    case 'medium-term':
      reasons.push('Can be scheduled within normal workflow timeframe.');
      break;
  }

  return reasons.join(' ');
}
