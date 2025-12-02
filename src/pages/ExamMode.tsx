import { useState, useEffect, useCallback } from 'react';
import questions from '../data/questions.json';
import type { Question, SessionResult } from '../types';
import { saveSession, getQuestionPriority } from '../utils/storage';
import { useNavigate } from 'react-router-dom';

type QuestionFilter = 'all' | 'unanswered' | 'flagged';
type SelectionMode = 'smart' | 'random';

interface QuestionPriorityStats {
  unseenCount: number;
  needsWorkCount: number;
  masteredCount: number;
}

export default function ExamMode() {
  const navigate = useNavigate();
  const [questionCount, setQuestionCount] = useState<number>(50);
  const [selectionMode, setSelectionMode] = useState<SelectionMode>('smart');
  const [priorityStats, setPriorityStats] = useState<QuestionPriorityStats | null>(null);
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
  const [selectionBreakdown, setSelectionBreakdown] = useState<{ unseen: number; needsWork: number; mastered: number } | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [timeLimit, setTimeLimit] = useState(0);
  const [filter, setFilter] = useState<QuestionFilter>('all');
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  // Load question priority stats on mount
  useEffect(() => {
    getQuestionPriority(questions).then((result) => {
      setPriorityStats(result.stats);
    });
  }, []);

  // Calculate time limit based on ANCC standard (1.2 minutes per question)
  const calculateTimeLimit = (numQuestions: number) => {
    return Math.floor(numQuestions * 1.2 * 60); // Convert to seconds
  };

  const handleSubmitExam = useCallback(async () => {
    if (!startTime || showResults) return;

    const correctCount = answers.filter(
      (ans, idx) => ans === selectedQuestions[idx].correctAnswer
    ).length;

    const session: SessionResult = {
      id: Date.now().toString(),
      mode: 'exam',
      date: new Date(),
      questions: selectedQuestions,
      answers,
      correctCount,
      totalQuestions: selectedQuestions.length,
      timeSpent: elapsedTime,
    };

    await saveSession(session);
    setShowResults(true);
    setShowSubmitConfirm(false);

    // Refresh priority stats after saving
    const result = await getQuestionPriority(questions);
    setPriorityStats(result.stats);
  }, [startTime, showResults, answers, selectedQuestions, elapsedTime]);

  useEffect(() => {
    if (!started || showResults) return;

    const interval = setInterval(() => {
      if (startTime) {
        const elapsed = Math.floor((Date.now() - startTime.getTime()) / 1000);
        setElapsedTime(elapsed);

        const remaining = Math.max(0, timeLimit - elapsed);
        setTimeRemaining(remaining);

        // Auto-submit when time expires
        if (remaining === 0 && elapsed > 0) {
          handleSubmitExam();
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [started, startTime, showResults, timeLimit, handleSubmitExam]);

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

      // Fill the exam with priority order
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
      breakdown = { unseen: 0, needsWork: 0, mastered: questionCount }; // Not tracked in random mode
    }

    const limit = calculateTimeLimit(selected.length);
    setSelectedQuestions(selected);
    setSelectionBreakdown(selectionMode === 'smart' ? breakdown : null);
    setAnswers(new Array(selected.length).fill(null));
    setFlagged(new Set());
    setTimeLimit(limit);
    setTimeRemaining(limit);
    setElapsedTime(0);
    setStarted(true);
    setStartTime(new Date());
    setCurrentIndex(0);
    setShowResults(false);
    setFilter('all');
  };

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const toggleFlag = () => {
    const newFlagged = new Set(flagged);
    if (newFlagged.has(currentIndex)) {
      newFlagged.delete(currentIndex);
    } else {
      newFlagged.add(currentIndex);
    }
    setFlagged(newFlagged);
  };

  // Get filtered question indices
  const getFilteredIndices = (): number[] => {
    const indices = selectedQuestions.map((_, idx) => idx);
    switch (filter) {
      case 'unanswered':
        return indices.filter(idx => answers[idx] === null);
      case 'flagged':
        return indices.filter(idx => flagged.has(idx));
      default:
        return indices;
    }
  };

  const filteredIndices = getFilteredIndices();

  const handleNext = () => {
    const currentFilteredPos = filteredIndices.indexOf(currentIndex);
    if (currentFilteredPos < filteredIndices.length - 1) {
      setCurrentIndex(filteredIndices[currentFilteredPos + 1]);
    } else if (filter !== 'all' && filteredIndices.length > 0) {
      setCurrentIndex(filteredIndices[0]);
    } else if (currentIndex < selectedQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    const currentFilteredPos = filteredIndices.indexOf(currentIndex);
    if (currentFilteredPos > 0) {
      setCurrentIndex(filteredIndices[currentFilteredPos - 1]);
    } else if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSkip = () => {
    // Flag the current question and move to next
    const newFlagged = new Set(flagged);
    newFlagged.add(currentIndex);
    setFlagged(newFlagged);
    handleNext();
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate pacing
  const calculatePacing = () => {
    if (!startTime || selectedQuestions.length === 0) return { status: 'on-track', message: '', color: '' };

    const answeredCount = answers.filter(a => a !== null).length;
    const expectedProgress = (elapsedTime / timeLimit) * selectedQuestions.length;
    const actualProgress = answeredCount;
    const difference = actualProgress - expectedProgress;

    // Seconds per question expected (1.2 minutes = 72 seconds)
    const secsPerQuestion = 72;
    const questionsBehind = Math.round(-difference);

    if (difference >= 2) {
      return {
        status: 'ahead',
        message: `${Math.round(difference)} questions ahead`,
        color: 'text-green-600 bg-green-50 border-green-200'
      };
    } else if (difference <= -2) {
      const timeNeeded = questionsBehind * secsPerQuestion;
      const minsNeeded = Math.ceil(timeNeeded / 60);
      return {
        status: 'behind',
        message: `${questionsBehind} questions behind (~${minsNeeded}min)`,
        color: 'text-red-600 bg-red-50 border-red-200'
      };
    }
    return {
      status: 'on-track',
      message: 'On pace',
      color: 'text-blue-600 bg-blue-50 border-blue-200'
    };
  };

  const pacing = calculatePacing();

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-exam-dark mb-6">Exam Mode</h1>

        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h2 className="text-sm font-semibold text-exam-dark mb-4">Exam Setup</h2>

          {/* Question Count Selection */}
          <div className="mb-6">
            <label className="block text-xs text-gray-600 mb-2">Number of Questions</label>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-exam-blue"
            >
              <option value={25}>25 Questions (~30 min)</option>
              <option value={50}>50 Questions (~1 hour)</option>
              <option value={75}>75 Questions (~1.5 hours)</option>
              <option value={100}>100 Questions (~2 hours)</option>
              <option value={175}>175 Questions - Full ANCC Simulation (3.5 hours)</option>
            </select>
            <div className="mt-2 text-xs text-gray-500">
              Time limit: {Math.floor(calculateTimeLimit(questionCount) / 60)} minutes ({(calculateTimeLimit(questionCount) / 60 / 60).toFixed(1)} hours)
            </div>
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
                  Prioritizes fresh questions you haven't seen, then ones you got wrong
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
                  Randomly selects from all 373 questions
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
              <div className="mt-3 text-xs text-gray-500 text-center">
                {priorityStats.unseenCount > 0 ? (
                  <span className="text-blue-600 font-medium">
                    {Math.min(questionCount, priorityStats.unseenCount)} fresh questions will be included in Smart mode
                  </span>
                ) : (
                  <span className="text-green-600 font-medium">
                    You've seen all questions! Focus on ones that need work.
                  </span>
                )}
              </div>
            </div>
          )}

          <button
            onClick={startSession}
            disabled={questions.length === 0}
            className="w-full bg-exam-dark text-white py-3 rounded text-sm font-medium hover:bg-exam-blue transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {questions.length === 0 ? 'No Questions Available' : 'Start Exam'}
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <h3 className="text-sm font-semibold text-blue-800 mb-2">ANCC Exam Simulation Features</h3>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• <strong>Smart Selection</strong> - Fresh questions first, then focus on weak areas</li>
            <li>• Countdown timer with 1.2 minutes per question (official ANCC pace)</li>
            <li>• Real-time pacing indicator - see if you're ahead or behind</li>
            <li>• Flag questions for review and come back later</li>
            <li>• Skip difficult questions and return to them</li>
            <li>• Navigate freely between all questions</li>
          </ul>
        </div>

        <div className="text-xs text-gray-500">
          <p className="mb-2">Exam Mode replicates real ANCC conditions:</p>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>No feedback until you submit the entire exam</li>
            <li>Pass threshold: 70%</li>
            <li>Detailed results and review after submission</li>
          </ul>
        </div>
      </div>
    );
  }

  if (showResults) {
    const correctCount = answers.filter(
      (ans, idx) => ans === selectedQuestions[idx].correctAnswer
    ).length;
    const percentage = Math.round((correctCount / selectedQuestions.length) * 100);
    const passed = percentage >= 70;

    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-exam-dark mb-6">Exam Results</h1>

        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <div className={`text-center py-6 mb-6 border-b ${passed ? 'border-green-200' : 'border-red-200'}`}>
            <div className={`text-6xl font-bold mb-2 ${passed ? 'text-green-600' : 'text-red-600'}`}>
              {percentage}%
            </div>
            <div className={`text-lg font-semibold mb-2 ${passed ? 'text-green-700' : 'text-red-700'}`}>
              {passed ? 'PASSED' : 'NOT PASSED'}
            </div>
            <div className="text-sm text-gray-600">
              {correctCount} / {selectedQuestions.length} correct
            </div>
            <div className="text-xs text-gray-500 mt-2">
              Time: {formatTime(elapsedTime)} | Flagged: {flagged.size}
            </div>

            {/* Selection breakdown if smart mode was used */}
            {selectionBreakdown && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-600 mb-2">Question Selection Breakdown:</div>
                <div className="flex justify-center space-x-4 text-xs">
                  <span className="text-blue-600">{selectionBreakdown.unseen} fresh</span>
                  <span className="text-orange-600">{selectionBreakdown.needsWork} review</span>
                  <span className="text-green-600">{selectionBreakdown.mastered} mastered</span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {selectedQuestions.map((q, idx) => {
              const userAnswer = answers[idx];
              const isCorrect = userAnswer === q.correctAnswer;
              const wasFlagged = flagged.has(idx);

              return (
                <div
                  key={idx}
                  className={`border rounded-lg p-4 ${
                    isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-medium text-gray-600">Question {idx + 1}</span>
                      {wasFlagged && (
                        <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded">Flagged</span>
                      )}
                    </div>
                    <div className={`text-xs font-semibold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </div>
                  </div>

                  <div className="text-sm text-exam-dark mb-3">{q.question}</div>

                  <div className="space-y-1 mb-3">
                    {q.options.map((option, optIdx) => (
                      <div
                        key={optIdx}
                        className={`text-xs px-2 py-1 rounded ${
                          optIdx === q.correctAnswer
                            ? 'bg-green-100 text-green-800 font-medium'
                            : optIdx === userAnswer
                            ? 'bg-red-100 text-red-800'
                            : 'text-gray-600'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}. {option}
                        {optIdx === q.correctAnswer && ' (Correct)'}
                        {optIdx === userAnswer && optIdx !== q.correctAnswer && ' (Your answer)'}
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-gray-700 bg-white border border-gray-200 rounded p-2">
                    <strong>Rationale:</strong> {q.rationale}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => navigate('/analytics')}
            className="px-6 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50"
          >
            View Analytics
          </button>
          <button
            onClick={() => {
              setStarted(false);
              setShowResults(false);
            }}
            className="px-6 py-2 bg-exam-dark text-white rounded text-sm hover:bg-exam-blue"
          >
            Take Another Exam
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = selectedQuestions[currentIndex];
  const selectedAnswer = answers[currentIndex];
  const answeredCount = answers.filter(a => a !== null).length;
  const unansweredCount = selectedQuestions.length - answeredCount;

  // Time warning thresholds
  const isLowTime = timeRemaining > 0 && timeRemaining <= 600; // 10 minutes
  const isCriticalTime = timeRemaining > 0 && timeRemaining <= 300; // 5 minutes
  const isExpired = timeRemaining === 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      {/* Header with Timer and Pacing */}
      <div className="mb-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Question {currentIndex + 1} of {selectedQuestions.length}
          </div>
          <div className={`text-sm font-mono font-bold px-3 py-1 rounded ${
            isExpired
              ? 'bg-red-600 text-white'
              : isCriticalTime
              ? 'bg-red-100 text-red-700'
              : isLowTime
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-exam-gray text-exam-dark'
          }`}>
            {isExpired ? 'TIME EXPIRED' : formatTime(timeRemaining)}
          </div>
        </div>

        {/* Pacing Indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs">
            <span className="text-gray-600">
              Answered: <span className="font-medium text-exam-dark">{answeredCount}</span>
            </span>
            <span className="text-gray-600">
              Remaining: <span className="font-medium text-orange-600">{unansweredCount}</span>
            </span>
            <span className="text-gray-600">
              Flagged: <span className="font-medium text-yellow-600">{flagged.size}</span>
            </span>
          </div>
          {pacing.message && (
            <div className={`text-xs px-3 py-1 rounded border ${pacing.color}`}>
              {pacing.message}
            </div>
          )}
        </div>
      </div>

      {/* Time Warning */}
      {isLowTime && !isExpired && (
        <div className={`mb-4 p-3 rounded text-sm ${
          isCriticalTime ? 'bg-red-50 border border-red-200 text-red-700' : 'bg-yellow-50 border border-yellow-200 text-yellow-700'
        }`}>
          {isCriticalTime ? 'Less than 5 minutes remaining!' : 'Less than 10 minutes remaining'}
        </div>
      )}

      {/* Question Card */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {flagged.has(currentIndex) && (
              <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded font-medium">
                Flagged for Review
              </span>
            )}
          </div>
          <button
            onClick={toggleFlag}
            className={`text-xs px-3 py-1.5 rounded border transition-colors ${
              flagged.has(currentIndex)
                ? 'bg-yellow-100 border-yellow-300 text-yellow-700 hover:bg-yellow-200'
                : 'bg-gray-50 border-gray-300 text-gray-600 hover:bg-gray-100'
            }`}
          >
            {flagged.has(currentIndex) ? 'Unflag' : 'Flag for Review'}
          </button>
        </div>

        <div className="text-base font-medium text-exam-dark mb-6">
          {currentQuestion.question}
        </div>

        <div className="space-y-2">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswerSelect(idx)}
              className={`w-full text-left border rounded px-4 py-3 text-sm transition-colors ${
                selectedAnswer === idx
                  ? 'border-exam-blue bg-blue-50 ring-2 ring-exam-blue ring-opacity-50'
                  : 'border-gray-300 hover:border-exam-dark hover:bg-gray-50'
              }`}
            >
              <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span>
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Question Navigator with Filter */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-medium text-gray-600">Question Navigator</div>
          <div className="flex space-x-1">
            <button
              onClick={() => setFilter('all')}
              className={`text-xs px-2 py-1 rounded ${
                filter === 'all' ? 'bg-exam-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All ({selectedQuestions.length})
            </button>
            <button
              onClick={() => setFilter('unanswered')}
              className={`text-xs px-2 py-1 rounded ${
                filter === 'unanswered' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Unanswered ({unansweredCount})
            </button>
            <button
              onClick={() => setFilter('flagged')}
              className={`text-xs px-2 py-1 rounded ${
                filter === 'flagged' ? 'bg-yellow-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Flagged ({flagged.size})
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
          {selectedQuestions.map((_, idx) => {
            const isFiltered = filter !== 'all' && !filteredIndices.includes(idx);
            if (isFiltered) return null;

            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 text-xs border rounded transition-colors ${
                  idx === currentIndex
                    ? 'border-exam-blue bg-exam-blue text-white ring-2 ring-exam-blue ring-opacity-50'
                    : flagged.has(idx)
                    ? 'border-yellow-400 bg-yellow-50 text-yellow-700'
                    : answers[idx] !== null
                    ? 'border-green-400 bg-green-50 text-green-700'
                    : 'border-gray-300 hover:border-exam-dark'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="px-4 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleSkip}
            className="px-4 py-2 border border-yellow-300 bg-yellow-50 text-yellow-700 rounded text-sm hover:bg-yellow-100"
          >
            Skip & Flag
          </button>
          <button
            onClick={() => setShowSubmitConfirm(true)}
            className="px-6 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Submit Exam
          </button>
        </div>

        <button
          onClick={handleNext}
          disabled={currentIndex === selectedQuestions.length - 1 && filter === 'all'}
          className="px-4 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4 shadow-xl">
            <h3 className="text-lg font-semibold text-exam-dark mb-4">Submit Exam?</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Questions Answered:</span>
                <span className="font-medium text-exam-dark">{answeredCount} / {selectedQuestions.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Unanswered:</span>
                <span className={`font-medium ${unansweredCount > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                  {unansweredCount}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Flagged for Review:</span>
                <span className={`font-medium ${flagged.size > 0 ? 'text-yellow-600' : 'text-gray-600'}`}>
                  {flagged.size}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Time Remaining:</span>
                <span className="font-medium text-exam-dark">{formatTime(timeRemaining)}</span>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded p-3 mb-4">
                <p className="text-sm text-orange-700">
                  You have {unansweredCount} unanswered question{unansweredCount > 1 ? 's' : ''}.
                  Unanswered questions will be marked incorrect.
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 hover:bg-gray-50 text-exam-dark text-sm font-medium rounded transition-colors"
              >
                Continue Exam
              </button>
              <button
                onClick={handleSubmitExam}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded transition-colors"
              >
                Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
