import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { loadProgress } from '../utils/storage';
import type { StudyProgress } from '../types';

export default function Home() {
  const [progress, setProgress] = useState<StudyProgress | null>(null);

  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  const percentage = progress
    ? Math.round((progress.questionsStudied / progress.totalQuestions) * 100)
    : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-exam-dark mb-2">ANCC PMHNP Board Prep</h1>
        <p className="text-sm text-gray-600">373 Practice Questions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded p-4">
          <div className="text-xs text-gray-500 mb-1">Progress</div>
          <div className="text-2xl font-bold text-exam-dark">{percentage}%</div>
          <div className="text-xs text-gray-600 mt-1">
            {progress?.questionsStudied || 0} / {progress?.totalQuestions || 373}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded p-4">
          <div className="text-xs text-gray-500 mb-1">Correct</div>
          <div className="text-2xl font-bold text-green-600">{progress?.correctAnswers || 0}</div>
          <div className="text-xs text-gray-600 mt-1">answers</div>
        </div>

        <div className="bg-white border border-gray-200 rounded p-4">
          <div className="text-xs text-gray-500 mb-1">Sessions</div>
          <div className="text-2xl font-bold text-exam-blue">{progress?.sessions.length || 0}</div>
          <div className="text-xs text-gray-600 mt-1">completed</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          to="/study"
          className="bg-white border border-exam-dark hover:bg-exam-gray transition-colors rounded p-6 group"
        >
          <h2 className="text-lg font-semibold text-exam-dark mb-2">Study Mode</h2>
          <p className="text-sm text-gray-600">
            Practice with immediate feedback and detailed rationales
          </p>
        </Link>

        <Link
          to="/exam"
          className="bg-white border border-exam-dark hover:bg-exam-gray transition-colors rounded p-6 group"
        >
          <h2 className="text-lg font-semibold text-exam-dark mb-2">Exam Mode</h2>
          <p className="text-sm text-gray-600">
            Simulate real exam conditions with timed sessions
          </p>
        </Link>

        <Link
          to="/analytics"
          className="bg-white border border-gray-200 hover:border-exam-dark transition-colors rounded p-6"
        >
          <h2 className="text-lg font-semibold text-exam-dark mb-2">Analytics</h2>
          <p className="text-sm text-gray-600">
            Review your performance and track improvement
          </p>
        </Link>

        <Link
          to="/schedule"
          className="bg-white border border-gray-200 hover:border-exam-dark transition-colors rounded p-6"
        >
          <h2 className="text-lg font-semibold text-exam-dark mb-2">Study Schedule</h2>
          <p className="text-sm text-gray-600">
            Plan your study sessions until exam day
          </p>
        </Link>
      </div>
    </div>
  );
}
