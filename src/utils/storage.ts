import localforage from 'localforage';
import type { StudyProgress, SessionResult } from '../types';

const STORAGE_KEYS = {
  PROGRESS: 'gola_study_progress',
  SESSIONS: 'gola_sessions',
  QUESTION_STATS: 'gola_question_stats',
};

// Track individual question performance
export interface QuestionStats {
  questionId: string;
  timesAttempted: number;
  timesCorrect: number;
  lastAttempted: Date | null;
}

export type QuestionStatsMap = Record<string, QuestionStats>;

export const loadProgress = async (): Promise<StudyProgress> => {
  const stored = await localforage.getItem<StudyProgress>(STORAGE_KEYS.PROGRESS);
  return stored || {
    totalQuestions: 373,
    questionsStudied: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    lastStudyDate: null,
    sessions: [],
  };
};

export const saveProgress = async (progress: StudyProgress): Promise<void> => {
  await localforage.setItem(STORAGE_KEYS.PROGRESS, progress);
};

export const loadQuestionStats = async (): Promise<QuestionStatsMap> => {
  const stored = await localforage.getItem<QuestionStatsMap>(STORAGE_KEYS.QUESTION_STATS);
  return stored || {};
};

export const saveQuestionStats = async (stats: QuestionStatsMap): Promise<void> => {
  await localforage.setItem(STORAGE_KEYS.QUESTION_STATS, stats);
};

export const saveSession = async (session: SessionResult): Promise<void> => {
  const progress = await loadProgress();
  const questionStats = await loadQuestionStats();

  // Update session tracking
  progress.sessions.push(session);
  progress.lastStudyDate = session.date;

  // Track unique questions studied
  const uniqueQuestionIds = new Set<string>();
  progress.sessions.forEach(s => {
    s.questions.forEach(q => uniqueQuestionIds.add(q.id));
  });
  progress.questionsStudied = uniqueQuestionIds.size;

  // Update individual question stats
  session.questions.forEach((question, idx) => {
    const answer = session.answers[idx];
    const isCorrect = answer === question.correctAnswer;

    if (!questionStats[question.id]) {
      questionStats[question.id] = {
        questionId: question.id,
        timesAttempted: 0,
        timesCorrect: 0,
        lastAttempted: null,
      };
    }

    questionStats[question.id].timesAttempted++;
    if (isCorrect) {
      questionStats[question.id].timesCorrect++;
    }
    questionStats[question.id].lastAttempted = session.date;
  });

  const correctInSession = session.answers.filter((ans, idx) =>
    ans === session.questions[idx].correctAnswer
  ).length;

  progress.correctAnswers += correctInSession;
  progress.incorrectAnswers += session.totalQuestions - correctInSession;

  await saveProgress(progress);
  await saveQuestionStats(questionStats);
};

export const getSessions = async (): Promise<SessionResult[]> => {
  const progress = await loadProgress();
  return progress.sessions;
};

export const resetProgress = async (): Promise<void> => {
  await localforage.removeItem(STORAGE_KEYS.PROGRESS);
  await localforage.removeItem(STORAGE_KEYS.SESSIONS);
  await localforage.removeItem(STORAGE_KEYS.QUESTION_STATS);
};

// Get question selection priority for fresh questions mode
export const getQuestionPriority = async (
  allQuestions: { id: string }[]
): Promise<{
  unseen: string[];
  needsWork: string[];
  mastered: string[];
  stats: { unseenCount: number; needsWorkCount: number; masteredCount: number };
}> => {
  const questionStats = await loadQuestionStats();

  const unseen: string[] = [];
  const needsWork: string[] = [];
  const mastered: string[] = [];

  allQuestions.forEach((q) => {
    const stats = questionStats[q.id];

    if (!stats || stats.timesAttempted === 0) {
      // Never attempted
      unseen.push(q.id);
    } else {
      const accuracy = stats.timesCorrect / stats.timesAttempted;
      if (accuracy < 0.7) {
        // Less than 70% correct - needs work
        needsWork.push(q.id);
      } else {
        // 70%+ correct - mastered
        mastered.push(q.id);
      }
    }
  });

  return {
    unseen,
    needsWork,
    mastered,
    stats: {
      unseenCount: unseen.length,
      needsWorkCount: needsWork.length,
      masteredCount: mastered.length,
    },
  };
};
