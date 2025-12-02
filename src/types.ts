export interface Question {
  id: string;
  recall: string;
  question: string;
  options: string[];
  correctAnswer: number;
  rationale: string;
  domain?: string;
}

// Main ANCC PMHNP Exam Domains
export type ExamDomain =
  | 'Scientific Foundation'
  | 'Advanced Practice Skills'
  | 'Diagnosis & Treatment'
  | 'Psychotherapy'
  | 'Ethics & Legal';

// Domain performance tracking
export interface DomainPerformance {
  domain: ExamDomain;
  correct: number;
  total: number;
  percentage: number;
}

export interface SessionResult {
  id: string;
  mode: 'study' | 'exam';
  date: Date;
  questions: Question[];
  answers: (number | null)[];
  correctCount: number;
  totalQuestions: number;
  timeSpent: number;
}

export interface StudyProgress {
  totalQuestions: number;
  questionsStudied: number;
  correctAnswers: number;
  incorrectAnswers: number;
  lastStudyDate: Date | null;
  sessions: SessionResult[];
}

export interface StudySchedule {
  targetDate: Date;
  dailyGoals: {
    date: Date;
    questionsTarget: number;
    completed: boolean;
  }[];
}
