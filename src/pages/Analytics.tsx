import { useState, useEffect, useMemo } from 'react';
import { loadProgress, resetProgress, getQuestionPriority } from '../utils/storage';
import { calculateDomainPerformance, EXAM_DOMAINS } from '../utils/domains';
import type { StudyProgress, DomainPerformance } from '../types';
import questions from '../data/questions.json';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area
} from 'recharts';

type TabType = 'overview' | 'domains' | 'history';

export default function Analytics() {
  const [progress, setProgress] = useState<StudyProgress | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [questionStats, setQuestionStats] = useState<{ unseenCount: number; needsWorkCount: number; masteredCount: number } | null>(null);

  useEffect(() => {
    loadProgress().then(setProgress);
    getQuestionPriority(questions).then((result) => {
      setQuestionStats(result.stats);
    });
  }, []);

  // Calculate domain performance across all sessions
  const domainPerformance = useMemo((): DomainPerformance[] => {
    if (!progress || progress.sessions.length === 0) {
      return EXAM_DOMAINS.map(domain => ({
        domain,
        correct: 0,
        total: 0,
        percentage: 0
      }));
    }

    const allQuestions = progress.sessions.flatMap(s => s.questions);
    const allAnswers = progress.sessions.flatMap(s => s.answers);

    return calculateDomainPerformance(allQuestions, allAnswers);
  }, [progress]);

  // Radar chart data for domain performance
  const radarData = useMemo(() => {
    return domainPerformance.map(d => ({
      domain: d.domain.split(' ')[0], // Shortened name for radar
      fullName: d.domain,
      score: d.percentage,
      fullMark: 100
    }));
  }, [domainPerformance]);

  // Session trend data for area chart
  const sessionTrend = useMemo(() => {
    if (!progress) return [];
    return [...progress.sessions]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-15)
      .map((session, idx) => ({
        session: idx + 1,
        accuracy: Math.round((session.correctCount / session.totalQuestions) * 100),
        date: new Date(session.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        questions: session.totalQuestions,
        mode: session.mode
      }));
  }, [progress]);

  // Question mastery pie data
  const masteryData = useMemo(() => {
    if (!questionStats) return [];
    return [
      { name: 'Unseen', value: questionStats.unseenCount, color: '#3B82F6' },
      { name: 'Needs Work', value: questionStats.needsWorkCount, color: '#F59E0B' },
      { name: 'Mastered', value: questionStats.masteredCount, color: '#10B981' }
    ].filter(d => d.value > 0);
  }, [questionStats]);

  const handleReset = async () => {
    await resetProgress();
    const freshProgress = await loadProgress();
    setProgress(freshProgress);
    const result = await getQuestionPriority(questions);
    setQuestionStats(result.stats);
    setShowResetConfirm(false);
  };

  if (!progress) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center text-gray-500">Loading analytics...</div>
      </div>
    );
  }

  const totalAttempts = progress.correctAnswers + progress.incorrectAnswers;
  const accuracy = totalAttempts > 0
    ? Math.round((progress.correctAnswers / totalAttempts) * 100)
    : 0;

  const totalStudyTime = progress.sessions.reduce((sum, s) => sum + s.timeSpent, 0);
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  // Find weakest and strongest domains
  const sortedDomains = [...domainPerformance]
    .filter(d => d.total > 0)
    .sort((a, b) => a.percentage - b.percentage);
  const weakestDomain = sortedDomains[0];
  const strongestDomain = sortedDomains[sortedDomains.length - 1];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-exam-dark">Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Track your progress and identify areas for improvement</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'domains', label: 'Domain Analysis' },
          { id: 'history', label: 'Session History' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === tab.id
                ? 'bg-white text-exam-dark shadow-sm'
                : 'text-gray-600 hover:text-exam-dark'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Main Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
              <div className="text-blue-100 text-xs font-medium uppercase tracking-wide">Accuracy</div>
              <div className="text-4xl font-bold mt-1">{accuracy}%</div>
              <div className="text-blue-100 text-sm mt-2">{progress.correctAnswers} / {totalAttempts} correct</div>
            </div>

            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-5 text-white">
              <div className="text-emerald-100 text-xs font-medium uppercase tracking-wide">Questions Seen</div>
              <div className="text-4xl font-bold mt-1">{progress.questionsStudied}</div>
              <div className="text-emerald-100 text-sm mt-2">of 373 ({Math.round((progress.questionsStudied / 373) * 100)}%)</div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
              <div className="text-purple-100 text-xs font-medium uppercase tracking-wide">Study Time</div>
              <div className="text-4xl font-bold mt-1">{formatTime(totalStudyTime)}</div>
              <div className="text-purple-100 text-sm mt-2">{progress.sessions.length} sessions</div>
            </div>

            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-5 text-white">
              <div className="text-amber-100 text-xs font-medium uppercase tracking-wide">Exam Ready</div>
              <div className="text-4xl font-bold mt-1">{accuracy >= 70 ? 'Yes' : 'Not Yet'}</div>
              <div className="text-amber-100 text-sm mt-2">{accuracy >= 70 ? 'Above 70% threshold' : `Need ${70 - accuracy}% more`}</div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Trend */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-exam-dark mb-4">Performance Trend</h2>
              {sessionTrend.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  Complete sessions to see your progress trend
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={sessionTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} unit="%" />
                    <Tooltip
                      contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
                      formatter={(value: number) => [`${value}%`, 'Accuracy']}
                    />
                    <Area
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      fill="url(#colorAccuracy)"
                    />
                    {/* 70% threshold line */}
                    <Line
                      type="monotone"
                      dataKey={() => 70}
                      stroke="#10B981"
                      strokeDasharray="5 5"
                      strokeWidth={2}
                      dot={false}
                      name="Pass (70%)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Question Mastery Donut */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-exam-dark mb-4">Question Mastery</h2>
              {masteryData.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  Start studying to track mastery
                </div>
              ) : (
                <div className="flex items-center">
                  <ResponsiveContainer width="60%" height={280}>
                    <PieChart>
                      <Pie
                        data={masteryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {masteryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
                        formatter={(value: number) => [value, 'Questions']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 space-y-3">
                    {masteryData.map((item) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                          <span className="text-sm text-gray-600">{item.name}</span>
                        </div>
                        <span className="text-sm font-semibold text-exam-dark">{item.value}</span>
                      </div>
                    ))}
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Total</span>
                        <span className="text-sm font-semibold text-exam-dark">373</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Insights Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {strongestDomain && strongestDomain.total > 0 && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs font-medium text-green-600 uppercase tracking-wide">Strongest Area</div>
                    <div className="text-lg font-semibold text-exam-dark mt-1">{strongestDomain.domain}</div>
                    <div className="text-sm text-gray-600 mt-1">{strongestDomain.correct} / {strongestDomain.total} correct</div>
                  </div>
                  <div className="text-3xl font-bold text-green-600">{strongestDomain.percentage}%</div>
                </div>
              </div>
            )}

            {weakestDomain && weakestDomain.total > 0 && (
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs font-medium text-orange-600 uppercase tracking-wide">Needs Attention</div>
                    <div className="text-lg font-semibold text-exam-dark mt-1">{weakestDomain.domain}</div>
                    <div className="text-sm text-gray-600 mt-1">{weakestDomain.correct} / {weakestDomain.total} correct</div>
                  </div>
                  <div className="text-3xl font-bold text-orange-600">{weakestDomain.percentage}%</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Domain Analysis Tab */}
      {activeTab === 'domains' && (
        <div className="space-y-6">
          {/* Radar Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-exam-dark mb-2">Domain Proficiency Radar</h2>
            <p className="text-sm text-gray-500 mb-4">Visual overview of your performance across all exam domains</p>
            {totalAttempts === 0 ? (
              <div className="h-80 flex items-center justify-center text-gray-400">
                Complete questions to see domain analysis
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                  <PolarGrid stroke="#E5E7EB" />
                  <PolarAngleAxis
                    dataKey="domain"
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                  />
                  <Radar
                    name="Your Score"
                    dataKey="score"
                    stroke="#3B82F6"
                    fill="#3B82F6"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <Radar
                    name="Pass Threshold"
                    dataKey={() => 70}
                    stroke="#10B981"
                    fill="none"
                    strokeDasharray="5 5"
                    strokeWidth={2}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
                    formatter={(value: number, name: string, props: { payload?: { fullName?: string } }) => {
                      if (name === 'Pass Threshold') return ['70%', 'Target'];
                      return [`${value}%`, props.payload?.fullName || 'Score'];
                    }}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Domain Bars */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-exam-dark mb-2">Domain Breakdown</h2>
            <p className="text-sm text-gray-500 mb-6">Detailed performance by exam content area</p>
            {totalAttempts === 0 ? (
              <div className="h-64 flex items-center justify-center text-gray-400">
                Complete questions to see domain breakdown
              </div>
            ) : (
              <div className="space-y-4">
                {domainPerformance.map((domain) => (
                  <div key={domain.domain}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-exam-dark">{domain.domain}</span>
                      <div className="flex items-center space-x-3">
                        <span className="text-xs text-gray-500">{domain.correct}/{domain.total}</span>
                        <span className={`text-sm font-bold ${
                          domain.percentage >= 70 ? 'text-green-600' : domain.percentage >= 50 ? 'text-amber-600' : 'text-red-600'
                        }`}>
                          {domain.percentage}%
                        </span>
                      </div>
                    </div>
                    <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`absolute left-0 top-0 h-full rounded-full transition-all duration-500 ${
                          domain.percentage >= 70 ? 'bg-gradient-to-r from-green-400 to-green-500' :
                          domain.percentage >= 50 ? 'bg-gradient-to-r from-amber-400 to-amber-500' :
                          'bg-gradient-to-r from-red-400 to-red-500'
                        }`}
                        style={{ width: `${domain.percentage}%` }}
                      />
                      {/* 70% marker */}
                      <div className="absolute top-0 h-full w-0.5 bg-green-600" style={{ left: '70%' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Session History Tab */}
      {activeTab === 'history' && (
        <div className="space-y-6">
          {/* Session Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-exam-dark mb-2">Session Performance</h2>
            <p className="text-sm text-gray-500 mb-4">Your last 15 sessions with score comparison</p>
            {sessionTrend.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-gray-400">
                No sessions yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sessionTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} unit="%" />
                  <Tooltip
                    contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
                    formatter={(value: number, name: string) => {
                      if (name === 'accuracy') return [`${value}%`, 'Score'];
                      return [value, name];
                    }}
                  />
                  <Bar dataKey="accuracy" radius={[4, 4, 0, 0]}>
                    {sessionTrend.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.accuracy >= 70 ? '#10B981' : entry.accuracy >= 50 ? '#F59E0B' : '#EF4444'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Session List */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-exam-dark">Recent Sessions</h2>
            </div>
            {progress.sessions.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                No sessions yet. Start studying to track your progress!
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {[...progress.sessions]
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .slice(0, 10)
                  .map((session) => {
                    const sessionAccuracy = Math.round((session.correctCount / session.totalQuestions) * 100);
                    return (
                      <div key={session.id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold ${
                              sessionAccuracy >= 70 ? 'bg-green-500' : sessionAccuracy >= 50 ? 'bg-amber-500' : 'bg-red-500'
                            }`}>
                              {sessionAccuracy}%
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                  session.mode === 'exam'
                                    ? 'bg-red-100 text-red-700'
                                    : 'bg-blue-100 text-blue-700'
                                }`}>
                                  {session.mode === 'exam' ? 'Exam' : 'Study'}
                                </span>
                                <span className="text-sm text-gray-600">
                                  {session.totalQuestions} questions
                                </span>
                              </div>
                              <div className="text-xs text-gray-400 mt-1">
                                {new Date(session.date).toLocaleDateString('en-US', {
                                  weekday: 'short',
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-exam-dark">
                              {session.correctCount} / {session.totalQuestions}
                            </div>
                            <div className="text-xs text-gray-400">
                              {formatTime(session.timeSpent)}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reset Button - Fixed at bottom */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <button
          onClick={() => setShowResetConfirm(true)}
          className="text-sm text-red-600 hover:text-red-700 font-medium"
        >
          Reset All Progress
        </button>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl">
            <h3 className="text-lg font-semibold text-exam-dark mb-2">Reset Progress?</h3>
            <p className="text-sm text-gray-600 mb-6">
              This will permanently delete all your sessions, progress data, and performance statistics. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 hover:bg-gray-50 text-exam-dark text-sm font-medium rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
