import { useState, useEffect } from 'react';
import { loadProgress } from '../utils/storage';
import type { StudyProgress } from '../types';

export default function Schedule() {
  const [progress, setProgress] = useState<StudyProgress | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<string>('intensive');

  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  const examDate = new Date('2025-11-24T09:00:00');
  const endDate = new Date('2025-11-23T18:00:00'); // Sunday 6 PM
  const now = new Date();

  const hoursRemaining = Math.max(0, Math.floor((endDate.getTime() - now.getTime()) / (1000 * 60 * 60)));
  const daysRemaining = Math.max(0, Math.floor((examDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));

  const questionsRemaining = progress ? 373 - progress.questionsStudied : 373;

  const presets = {
    intensive: {
      name: 'Intensive Review',
      description: 'Maximum coverage before Sunday 6 PM',
      sessions: [
        { time: 'Today 2 PM - 5 PM', questions: 150, type: 'Study Mode' },
        { time: 'Today 7 PM - 10 PM', questions: 150, type: 'Study Mode' },
        { time: 'Sunday 9 AM - 12 PM', questions: 156, type: 'Mixed Mode' },
        { time: 'Sunday 2 PM - 5 PM', questions: 150, type: 'Exam Mode' },
        { time: 'Sunday 5 PM - 6 PM', questions: 50, type: 'Final Review' },
      ],
    },
    balanced: {
      name: 'Balanced Approach',
      description: 'Steady pace with breaks',
      sessions: [
        { time: 'Today 3 PM - 5 PM', questions: 100, type: 'Study Mode' },
        { time: 'Today 8 PM - 10 PM', questions: 100, type: 'Study Mode' },
        { time: 'Sunday 10 AM - 12 PM', questions: 150, type: 'Study Mode' },
        { time: 'Sunday 2 PM - 4 PM', questions: 150, type: 'Exam Mode' },
        { time: 'Sunday 4 PM - 6 PM', questions: 156, type: 'Review & Exam' },
      ],
    },
    focused: {
      name: 'High-Yield Focus',
      description: 'Targeted review of key topics',
      sessions: [
        { time: 'Today 2 PM - 4 PM', questions: 75, type: 'Study Mode' },
        { time: 'Today 7 PM - 9 PM', questions: 75, type: 'Study Mode' },
        { time: 'Sunday 9 AM - 11 AM', questions: 100, type: 'Study Mode' },
        { time: 'Sunday 1 PM - 3 PM', questions: 100, type: 'Exam Mode' },
        { time: 'Sunday 3 PM - 5 PM', questions: 100, type: 'Exam Mode' },
        { time: 'Sunday 5 PM - 6 PM', questions: 50, type: 'Final Review' },
      ],
    },
  };

  const currentPreset = presets[selectedPreset as keyof typeof presets];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-exam-dark mb-6">Study Schedule</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded p-4">
          <div className="text-xs text-gray-500 mb-1">Exam Date</div>
          <div className="text-lg font-bold text-exam-dark">Monday, Nov 24</div>
          <div className="text-xs text-gray-600 mt-1">{daysRemaining} days away</div>
        </div>

        <div className="bg-white border border-gray-200 rounded p-4">
          <div className="text-xs text-gray-500 mb-1">Study Deadline</div>
          <div className="text-lg font-bold text-exam-blue">Sunday 6:00 PM</div>
          <div className="text-xs text-gray-600 mt-1">{hoursRemaining} hours remaining</div>
        </div>

        <div className="bg-white border border-gray-200 rounded p-4">
          <div className="text-xs text-gray-500 mb-1">Questions Left</div>
          <div className="text-lg font-bold text-exam-dark">{questionsRemaining}</div>
          <div className="text-xs text-gray-600 mt-1">of 373 total</div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded p-6 mb-6">
        <h2 className="text-lg font-semibold text-exam-dark mb-4">Choose Your Study Plan</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {Object.entries(presets).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => setSelectedPreset(key)}
              className={`text-left border rounded p-4 transition-all ${
                selectedPreset === key
                  ? 'border-exam-blue bg-blue-50'
                  : 'border-gray-200 hover:border-exam-dark'
              }`}
            >
              <div className="font-semibold text-exam-dark mb-1">{preset.name}</div>
              <div className="text-xs text-gray-600">{preset.description}</div>
            </button>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-semibold text-exam-dark mb-4">{currentPreset.name} - Schedule</h3>

          <div className="space-y-3">
            {currentPreset.sessions.map((session, idx) => (
              <div key={idx} className="border border-gray-200 rounded p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-medium text-exam-dark mb-1">{session.time}</div>
                    <div className="flex items-center space-x-3">
                      <span className="text-xs px-2 py-1 bg-exam-gray rounded text-exam-dark">
                        {session.type}
                      </span>
                      <span className="text-xs text-gray-600">
                        {session.questions} questions
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">~{Math.round(session.questions * 1.5)} min</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
            <div className="text-xs font-medium text-exam-dark mb-2">Study Tips</div>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>• Take a 10-minute break every hour</li>
              <li>• Review rationales carefully, even for correct answers</li>
              <li>• Focus on understanding concepts, not memorization</li>
              <li>• Get good rest the night before your exam</li>
              <li>• Stay hydrated and eat regular meals</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded p-6">
        <h2 className="text-lg font-semibold text-exam-dark mb-4">Quick Start</h2>
        <div className="grid grid-cols-2 gap-4">
          <a
            href="/study"
            className="border border-exam-dark hover:bg-exam-gray transition-colors rounded p-4 text-center"
          >
            <div className="text-sm font-medium text-exam-dark mb-1">Start Study Session</div>
            <div className="text-xs text-gray-600">Begin your scheduled review</div>
          </a>
          <a
            href="/exam"
            className="border border-exam-dark hover:bg-exam-gray transition-colors rounded p-4 text-center"
          >
            <div className="text-sm font-medium text-exam-dark mb-1">Take Practice Exam</div>
            <div className="text-xs text-gray-600">Simulate exam conditions</div>
          </a>
        </div>
      </div>
    </div>
  );
}
