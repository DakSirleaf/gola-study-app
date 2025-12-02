import { useState, useEffect } from 'react';
import questions from '../data/questions.json';
import type { Question, SessionResult } from '../types';
import { saveSession, getQuestionPriority } from '../utils/storage';
import { useNavigate } from 'react-router-dom';

type SelectionMode = 'smart' | 'random';

interface QuestionPriorityStats {
  unseenCount: number;
  needsWorkCount: number;
  masteredCount: number;
}

export default function StudyMode() {
  const navigate = useNavigate();
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [selectionMode, setSelectionMode] = useState<SelectionMode>('smart');
  const [priorityStats, setPriorityStats] = useState<QuestionPriorityStats | null>(null);
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
  const [selectionBreakdown, setSelectionBreakdown] = useState<{ unseen: number; needsWork: number; mastered: number } | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [startTime, setStartTime] = useState<Date | null>(null);

  // Load question priority stats on mount
  useEffect(() => {
    getQuestionPriority(questions).then((result) => {
      setPriorityStats(result.stats);
    });
  }, []);

  const startSession = async () => {
    let selected: Question[] = [];
    let breakdown = { unseen: 0, needsWork: 0, mastered: 0 };

    if (selectionMode === 'smart') {
      // Smart selection: prioritize unseen, then needs work, then mastered
      const priority = await getQuestionPriority(questions);

      const questionMap = new Map(questions.map((q) => [q.id, q]));

      // Shuffle each category
      const shuffleArray = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

      const unseenShuffled = shuffleArray(priority.unseen);
      const needsWorkShuffled = shuffleArray(priority.needsWork);
      const masteredShuffled = shuffleArray(priority.mastered);

      // Fill the session with priority order
      const selectedIds: string[] = [];
      let remaining = questionCount;

      // 1. Add unseen questions first
      const unseenToAdd = unseenShuffled.slice(0, remaining);
      selectedIds.push(...unseenToAdd);
      breakdown.unseen = unseenToAdd.length;
      remaining -= unseenToAdd.length;

      // 2. Add "needs work" questions
      if (remaining > 0) {
        const needsWorkToAdd = needsWorkShuffled.slice(0, remaining);
        selectedIds.push(...needsWorkToAdd);
        breakdown.needsWork = needsWorkToAdd.length;
        remaining -= needsWorkToAdd.length;
      }

      // 3. Fill with mastered questions if needed
      if (remaining > 0) {
        const masteredToAdd = masteredShuffled.slice(0, remaining);
        selectedIds.push(...masteredToAdd);
        breakdown.mastered = masteredToAdd.length;
      }

      // Shuffle the final selection so categories are mixed
      const shuffledIds = shuffleArray(selectedIds);
      selected = shuffledIds.map((id) => questionMap.get(id)!).filter(Boolean);
    } else {
      // Random selection
      const shuffled = [...questions].sort(() => Math.random() - 0.5);
      selected = shuffled.slice(0, questionCount);
    }

    setSelectedQuestions(selected);
    setSelectionBreakdown(selectionMode === 'smart' ? breakdown : null);
    setAnswers(new Array(selected.length).fill(null));
    setStarted(true);
    setStartTime(new Date());
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
  };

  const handleAnswerSelect = (optionIndex: number) => {
    if (showFeedback) return;
    setSelectedAnswer(optionIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers];
    newAnswers[currentIndex] = selectedAnswer;
    setAnswers(newAnswers);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentIndex < selectedQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(answers[currentIndex + 1]);
      setShowFeedback(answers[currentIndex + 1] !== null);
    } else {
      finishSession();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedAnswer(answers[currentIndex - 1]);
      setShowFeedback(answers[currentIndex - 1] !== null);
    }
  };

  const finishSession = async () => {
    if (!startTime) return;

    const correctCount = answers.filter(
      (ans, idx) => ans === selectedQuestions[idx].correctAnswer
    ).length;

    const session: SessionResult = {
      id: Date.now().toString(),
      mode: 'study',
      date: new Date(),
      questions: selectedQuestions,
      answers,
      correctCount,
      totalQuestions: selectedQuestions.length,
      timeSpent: Math.round((Date.now() - startTime.getTime()) / 1000),
    };

    await saveSession(session);

    // Refresh priority stats
    const result = await getQuestionPriority(questions);
    setPriorityStats(result.stats);

    navigate('/analytics');
  };

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-exam-dark mb-6">Study Mode</h1>

        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h2 className="text-sm font-semibold text-exam-dark mb-4">Session Setup</h2>

          {/* Question Count Selection */}
          <div className="mb-6">
            <label className="block text-xs text-gray-600 mb-2">Number of Questions</label>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-exam-blue"
            >
              <option value={10}>10 Questions</option>
              <option value={25}>25 Questions</option>
              <option value={50}>50 Questions</option>
              <option value={100}>100 Questions</option>
              <option value={373}>All 373 Questions</option>
            </select>
          </div>

          {/* Selection Mode */}
          <div className="mb-6">
            <label className="block text-xs text-gray-600 mb-2">Question Selection Mode</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSelectionMode('smart')}
                className={`p-3 border rounded-lg text-left transition-all ${
                  selectionMode === 'smart'
                    ? 'border-exam-blue bg-blue-50 ring-2 ring-exam-blue ring-opacity-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="text-sm font-medium text-exam-dark">Smart Selection</div>
                <div className="text-xs text-gray-600 mt-1">
                  Fresh questions first, then ones you got wrong
                </div>
              </button>
              <button
                onClick={() => setSelectionMode('random')}
                className={`p-3 border rounded-lg text-left transition-all ${
                  selectionMode === 'random'
                    ? 'border-exam-blue bg-blue-50 ring-2 ring-exam-blue ring-opacity-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="text-sm font-medium text-exam-dark">Random</div>
                <div className="text-xs text-gray-600 mt-1">
                  Randomly selects from all questions
                </div>
              </button>
            </div>
          </div>

          {/* Question Bank Stats */}
          {priorityStats && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-xs font-medium text-gray-600 mb-3">Your Question Bank Status</div>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{priorityStats.unseenCount}</div>
                  <div className="text-xs text-gray-600">Fresh / Unseen</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{priorityStats.needsWorkCount}</div>
                  <div className="text-xs text-gray-600">Needs Work</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{priorityStats.masteredCount}</div>
                  <div className="text-xs text-gray-600">Mastered</div>
                </div>
              </div>
              {selectionMode === 'smart' && (
                <div className="mt-3 text-xs text-gray-500 text-center">
                  {priorityStats.unseenCount > 0 ? (
                    <span className="text-blue-600 font-medium">
                      {Math.min(questionCount, priorityStats.unseenCount)} fresh questions will be included
                    </span>
                  ) : (
                    <span className="text-green-600 font-medium">
                      You've seen all questions! Focusing on ones that need work.
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          <button
            onClick={startSession}
            disabled={questions.length === 0}
            className="w-full bg-exam-dark text-white py-3 rounded text-sm font-medium hover:bg-exam-blue transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {questions.length === 0 ? 'No Questions Available' : 'Start Study Session'}
          </button>
        </div>

        <div className="text-xs text-gray-500">
          <p className="mb-2">Study Mode features:</p>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>Immediate feedback on each answer</li>
            <li>Detailed rationales for correct answers</li>
            <li>Navigate back to review previous questions</li>
            <li>Track your progress automatically</li>
          </ul>
        </div>
      </div>
    );
  }

  const currentQuestion = selectedQuestions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Question {currentIndex + 1} of {selectedQuestions.length}
        </div>
        <div className="flex items-center space-x-2">
          <div className="text-xs text-gray-500">
            Answered: {answers.filter(a => a !== null).length}
          </div>
          {selectionBreakdown && (
            <div className="text-xs text-gray-400">
              ({selectionBreakdown.unseen} new)
            </div>
          )}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
        <div className="mb-6">
          <div className="text-base font-medium text-exam-dark mb-4">
            {currentQuestion.question}
          </div>

          <div className="space-y-2">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswerSelect(idx)}
                disabled={showFeedback}
                className={`w-full text-left border rounded px-4 py-3 text-sm transition-colors ${
                  selectedAnswer === idx
                    ? showFeedback
                      ? idx === currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-50 text-green-900'
                        : 'border-red-500 bg-red-50 text-red-900'
                      : 'border-exam-blue bg-blue-50 ring-2 ring-exam-blue ring-opacity-50'
                    : showFeedback && idx === currentQuestion.correctAnswer
                    ? 'border-green-500 bg-green-50 text-green-900'
                    : 'border-gray-300 hover:border-exam-dark hover:bg-gray-50'
                } ${showFeedback ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span>
                {option}
              </button>
            ))}
          </div>
        </div>

        {showFeedback && (
          <div className={`border rounded-lg p-4 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className={`text-sm font-semibold mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
              {isCorrect ? 'Correct!' : 'Incorrect'}
            </div>
            <div className="text-xs text-gray-700 mb-2">
              <strong>Correct Answer:</strong> {String.fromCharCode(65 + currentQuestion.correctAnswer)}
            </div>
            <div className="text-xs text-gray-700">
              <strong>Rationale:</strong> {currentQuestion.rationale}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="px-4 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <div className="flex space-x-2">
          {!showFeedback ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className="px-6 py-2 bg-exam-dark text-white rounded text-sm hover:bg-exam-blue disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-exam-dark text-white rounded text-sm hover:bg-exam-blue"
            >
              {currentIndex < selectedQuestions.length - 1 ? 'Next Question' : 'Finish Session'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
