import type { ExamDomain, Question, DomainPerformance } from '../types';

// Map fragmented domain names to main ANCC exam domains
export function mapToDomain(rawDomain: string | undefined): ExamDomain {
  if (!rawDomain) return 'Diagnosis & Treatment';

  const lower = rawDomain.toLowerCase();

  // Scientific Foundation
  if (
    lower.includes('scientific') ||
    lower.includes('neuroscience') ||
    lower.includes('neurobiology') ||
    lower.includes('pathophysiology') ||
    lower.includes('pharmacology') ||
    lower.includes('neurodevelopment') ||
    lower.includes('laboratory')
  ) {
    return 'Scientific Foundation';
  }

  // Advanced Practice Skills
  if (
    lower.includes('advanced practice') ||
    lower.includes('assessment') ||
    lower.includes('mental status') ||
    lower.includes('physical examination') ||
    lower.includes('neurological') ||
    lower.includes('pediatric') ||
    lower.includes('lifespan') ||
    lower.includes('developmental')
  ) {
    return 'Advanced Practice Skills';
  }

  // Psychotherapy
  if (
    lower.includes('psychotherapy') ||
    lower.includes('therapeutic') ||
    lower.includes('therap') ||
    lower.includes('theoretical')
  ) {
    return 'Psychotherapy';
  }

  // Ethics & Legal
  if (
    lower.includes('ethics') ||
    lower.includes('legal') ||
    lower.includes('cultural') ||
    lower.includes('professional') ||
    lower.includes('policy') ||
    lower.includes('diversity') ||
    lower.includes('integrative')
  ) {
    return 'Ethics & Legal';
  }

  // Diagnosis & Treatment (default/catch-all)
  return 'Diagnosis & Treatment';
}

// Get all 5 main domains
export const EXAM_DOMAINS: ExamDomain[] = [
  'Scientific Foundation',
  'Advanced Practice Skills',
  'Diagnosis & Treatment',
  'Psychotherapy',
  'Ethics & Legal'
];

// Domain colors for charts
export const DOMAIN_COLORS: Record<ExamDomain, string> = {
  'Scientific Foundation': '#3B82F6',
  'Advanced Practice Skills': '#10B981',
  'Diagnosis & Treatment': '#6366F1',
  'Psychotherapy': '#F59E0B',
  'Ethics & Legal': '#EC4899'
};

// Calculate domain performance from session data
export function calculateDomainPerformance(
  questions: Question[],
  answers: (number | null)[]
): DomainPerformance[] {
  const domainStats: Record<ExamDomain, { correct: number; total: number }> = {
    'Scientific Foundation': { correct: 0, total: 0 },
    'Advanced Practice Skills': { correct: 0, total: 0 },
    'Diagnosis & Treatment': { correct: 0, total: 0 },
    'Psychotherapy': { correct: 0, total: 0 },
    'Ethics & Legal': { correct: 0, total: 0 }
  };

  questions.forEach((q, idx) => {
    const domain = mapToDomain(q.domain);
    domainStats[domain].total++;
    if (answers[idx] === q.correctAnswer) {
      domainStats[domain].correct++;
    }
  });

  return EXAM_DOMAINS.map(domain => ({
    domain,
    correct: domainStats[domain].correct,
    total: domainStats[domain].total,
    percentage: domainStats[domain].total > 0
      ? Math.round((domainStats[domain].correct / domainStats[domain].total) * 100)
      : 0
  }));
}
