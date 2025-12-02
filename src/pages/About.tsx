export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-exam-dark mb-6">About Gola</h1>

      <div className="bg-white border border-gray-200 rounded p-6 mb-6">
        <h2 className="text-lg font-semibold text-exam-dark mb-3">ANCC PMHNP Board Exam Preparation</h2>
        <p className="text-sm text-gray-700 mb-4">
          Gola is a comprehensive study application designed to help psychiatric-mental health nurse
          practitioners prepare for the ANCC board certification exam. With 656 practice questions,
          detailed rationales, and robust analytics, Gola provides everything you need to succeed.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded p-6 mb-6">
        <h2 className="text-lg font-semibold text-exam-dark mb-3">Features</h2>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex items-start">
            <div className="w-2 h-2 bg-exam-blue rounded-full mt-1.5 mr-3"></div>
            <div>
              <strong>Study Mode:</strong> Practice with immediate feedback and detailed explanations
              to reinforce learning
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-2 h-2 bg-exam-blue rounded-full mt-1.5 mr-3"></div>
            <div>
              <strong>Exam Mode:</strong> Simulate real exam conditions with timed sessions and
              delayed feedback
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-2 h-2 bg-exam-blue rounded-full mt-1.5 mr-3"></div>
            <div>
              <strong>Analytics Dashboard:</strong> Track your progress, identify weak areas, and
              monitor improvement over time
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-2 h-2 bg-exam-blue rounded-full mt-1.5 mr-3"></div>
            <div>
              <strong>Study Scheduler:</strong> Customizable study plans with preset schedules to
              help you prepare efficiently
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-2 h-2 bg-exam-blue rounded-full mt-1.5 mr-3"></div>
            <div>
              <strong>656 Practice Questions:</strong> Comprehensive question bank covering all exam
              domains with detailed rationales
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded p-6 mb-6">
        <h2 className="text-lg font-semibold text-exam-dark mb-3">How to Use</h2>
        <ol className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="font-medium mr-2">1.</span>
            <span>Choose between Study Mode for learning or Exam Mode for testing</span>
          </li>
          <li className="flex items-start">
            <span className="font-medium mr-2">2.</span>
            <span>Select the number of questions for your session</span>
          </li>
          <li className="flex items-start">
            <span className="font-medium mr-2">3.</span>
            <span>Review each question's recall context before answering</span>
          </li>
          <li className="flex items-start">
            <span className="font-medium mr-2">4.</span>
            <span>Study the rationales to understand the correct answers</span>
          </li>
          <li className="flex items-start">
            <span className="font-medium mr-2">5.</span>
            <span>Track your performance in the Analytics dashboard</span>
          </li>
          <li className="flex items-start">
            <span className="font-medium mr-2">6.</span>
            <span>Follow your study schedule to stay on track</span>
          </li>
        </ol>
      </div>

      <div className="bg-white border border-gray-200 rounded p-6">
        <h2 className="text-lg font-semibold text-exam-dark mb-3">Credits</h2>
        <div className="text-sm text-gray-700 space-y-2">
          <p>
            <strong>Developer:</strong> A. Ace Sirleaf
          </p>
          <p>
            <strong>Organization:</strong> Kola Lab
          </p>
          <p className="pt-3 border-t border-gray-200 mt-3 text-xs text-gray-500">
            This application is designed for educational purposes to support PMHNP board exam
            preparation. All content is for study purposes only.
          </p>
        </div>
      </div>
    </div>
  );
}
