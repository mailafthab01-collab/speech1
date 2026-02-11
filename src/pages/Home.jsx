import { useEffect, useRef, useState } from "react";

export default function Home({ user, onLogout }) {
  const [isListening, setIsListening] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [conversations, setConversations] = useState([]);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [ratingInterview, setRatingInterview] = useState(0);
  const [ratingExperience, setRatingExperience] = useState(0);

  const recognitionRef = useRef(null);
  const profileRef = useRef(null);
  const isListeningRef = useRef(isListening);

  // Keep the ref in sync with the state so event handlers have the latest value
  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      // Combine all results into a single transcript
      const transcript = Array.from(event.results)
        .map(result => result[0].transcript)
        .join('');
      
      setQuestion(transcript);
      // Keep recording until user clicks "Get Answer" - don't auto-process
    };

    recognition.onend = () => {
      // If recognition stops but we are still in listening mode, restart it.
      // This handles cases where the browser stops recognition after a pause.
      if (isListeningRef.current) {
        recognitionRef.current.start();
      }
    };

    recognition.onerror = () => setIsListening(false); // Stop on any recognition error
    recognitionRef.current = recognition;
  }, []);

    // Close profile menu when clicking outside
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (profileRef.current && !profileRef.current.contains(event.target)) {
          setShowProfileMenu(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
  const startListening = () => {
    setQuestion("");
    setAnswer("");
    setIsListening(true);
    recognitionRef.current.start();
  };

  const handleGetAnswer = () => {
    if (isListening) {
      // This will update the isListeningRef and prevent recognition from restarting in onend
      setIsListening(false);
      recognitionRef.current.stop();
    }

    // Generate mock answer
    const finalTranscript = question.trim();
    if (!finalTranscript) {
      setAnswer(""); // Clear answer if question is empty
      return;
    }
    const mockAnswer =
      "This is a sample AI-generated answer based on your question. Once backend is connected, a real AI response will appear here.";
    setAnswer(mockAnswer);

    // Add to conversation history with timestamp
    const newConversation = {
      id: Date.now(),
      question: finalTranscript,
      answer: mockAnswer,
      timestamp: new Date().toLocaleTimeString()
    };
    setConversations(prev => [newConversation, ...prev]);
  };

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear all conversation history?")) {
      setConversations([]);
    }
  };

    const handleLogoutClick = () => {
      // open feedback modal instead of immediate logout
      setShowProfileMenu(false);
      setShowFeedbackModal(true);
    };

    const submitFeedback = () => {
      setFeedbackLoading(true);
      // simulate saving feedback then logout
      setTimeout(() => {
        setFeedbackLoading(false);
        setShowFeedbackModal(false);
        // send feedback to backend (simulated) — include both ratings and comments
        console.log('Feedback submitted', {
          ratingInterview,
          ratingExperience,
          comments: feedbackText,
        });
        onLogout();
      }, 900);
    };

    const cancelFeedback = () => {
      setShowFeedbackModal(false);
    };

    // Display only 3 items or all based on showAllHistory
    const displayedConversations = showAllHistory ? conversations : conversations.slice(0, 3);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-6 py-10 text-slate-800">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">
            Speech Interview
          </h1>

          {/* Profile Menu */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:shadow-lg transition"
              title="User Profile"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden z-50">
                {/* Profile Section */}
                <div className="bg-gradient-to-r from-cyan-500/10 to-purple-600/10 p-4 border-b border-slate-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Logged in as</p>
                      <p className="text-sm font-semibold text-slate-800 break-all">{user?.email}</p>
                    </div>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogoutClick}
                  className="w-full px-4 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50 transition flex items-center gap-2 border-t border-slate-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign Out
                </button>
              </div>
            )}
          </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* LEFT: QUESTION / AUDIO TO TEXT */}
        <div className="bg-white/60 border border-white/50 shadow-lg rounded-2xl p-8 backdrop-blur-md">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Ask Your Question
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Click the mic and speak your interview question
          </p>

          {/* Mic Button */}
          <button
            onClick={startListening}
            disabled={isListening}
            className={`w-full py-4 rounded-xl font-medium transition ${
              isListening
                ? "bg-slate-400 text-white cursor-not-allowed"
                : "bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white transform hover:scale-105"
            }`}
          >
            {isListening ? "Listening..." : "🎤 Start Recording"}
          </button>

          {/* Question Box */}
          <div className="mt-6 border border-slate-200 bg-slate-50 rounded-lg p-4 min-h-[200px] text-sm">
            {question ? (
              question
            ) : (
              <span className="text-slate-400">
                Your spoken question will appear here...
              </span>
            )}
          </div>

          {/* Get Answer Button */}
          <button
            onClick={handleGetAnswer}
            disabled={!isListening && !question}
            className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105 active:scale-95 disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed"
          >
            ✓ Get Answer
          </button>
        </div>

        {/* RIGHT: AI ANSWER */}
        <div className="bg-white/60 border border-white/50 shadow-lg rounded-2xl p-8 backdrop-blur-md">
          <h2 className="text-2xl font-bold mb-4">
            AI Answer
          </h2>

          <div className="border border-slate-200 bg-slate-50 rounded-lg p-4 min-h-[200px] text-sm text-slate-700">
            {answer ? (
              answer
            ) : (
              <span className="text-slate-400">
                AI-generated answer will appear here...
              </span>
            )}
          </div>
        </div>

      </div>

      {/* BOTTOM: CONVERSATION HISTORY (FULL WIDTH) */}
      <div className="max-w-7xl mx-auto mt-8 bg-white/60 border border-white/50 shadow-lg rounded-2xl p-8 backdrop-blur-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">
            Conversation History
          </h2>
            <div className="flex gap-3">
              {conversations.length > 3 && (
                <button
                  onClick={() => setShowAllHistory(!showAllHistory)}
                  className="text-sm bg-purple-500/20 hover:bg-purple-500/30 text-purple-600 px-4 py-2 rounded-lg transition font-medium"
                >
                  {showAllHistory ? 'Show Less' : 'Show All'}
                </button>
              )}
            <button
              onClick={clearHistory}
              className="text-sm bg-red-500/20 hover:bg-red-500/30 text-red-600 px-4 py-2 rounded-lg transition font-medium"
            >
              Clear All
            </button>
            </div>
        </div>

        {/* History Grid */}
        {conversations.length === 0 ? (
          <p className="text-center text-slate-400 py-12">
            No conversations yet. Start recording to build history!
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayedConversations.map((conv, index) => (
                <div
                  key={conv.id}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3 hover:border-purple-300 transition"
                >
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-slate-700">
                      Question {conversations.length - index}
                    </h3>
                    <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
                      {conv.timestamp}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs font-semibold text-slate-700 mb-1">Your Question:</p>
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {conv.question}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-700 mb-1">AI Answer:</p>
                      <p className="text-sm text-slate-500 line-clamp-3">
                        {conv.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {displayedConversations.length > 0 && !showAllHistory && conversations.length > 3 && (
              <p className="text-center text-xs text-slate-400 mt-4">
                Showing {displayedConversations.length} of {conversations.length} conversations
              </p>
            )}
          </>
        )}
      </div>
      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">We value your feedback</h3>
            <p className="text-sm text-slate-600 mb-4">Quickly tell us how your interview went before signing out.</p>

            <div className="mb-4 grid grid-cols-1 gap-4">
              <div>
                <label className="text-xs text-slate-600">How did the interview go? (1 = Poor, 5 = Excellent)</label>
                <div className="flex items-center gap-2 mt-2">
                  {[1,2,3,4,5].map((n) => (
                    <button
                      key={`i-${n}`}
                      onClick={() => setRatingInterview(n)}
                      aria-label={`Rate interview ${n} star`}
                      className="p-1"
                    >
                      <svg
                        className={`w-7 h-7 transition ${ratingInterview >= n ? 'text-yellow-400' : 'text-slate-300 hover:text-yellow-300'}`}
                        viewBox="0 0 24 24"
                        fill={ratingInterview >= n ? 'currentColor' : 'none'}
                        stroke="currentColor"
                      >
                        <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847 1.417 8.266L12 19.771 4.583 23.861 6 15.595 0 9.748l8.332-1.73L12 .587z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600">How was your experience using this website ? (1 = Poor, 5 = Excellent)</label>
                <div className="flex items-center gap-2 mt-2">
                  {[1,2,3,4,5].map((n) => (
                    <button
                      key={`e-${n}`}
                      onClick={() => setRatingExperience(n)}
                      aria-label={`Rate experience ${n} star`}
                      className="p-1"
                    >
                      <svg
                        className={`w-7 h-7 transition ${ratingExperience >= n ? 'text-yellow-400' : 'text-slate-300 hover:text-yellow-300'}`}
                        viewBox="0 0 24 24"
                        fill={ratingExperience >= n ? 'currentColor' : 'none'}
                        stroke="currentColor"
                      >
                        <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847 1.417 8.266L12 19.771 4.583 23.861 6 15.595 0 9.748l8.332-1.73L12 .587z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs text-slate-600">Comments (optional)</label>
              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                className="w-full mt-2 p-3 border border-slate-200 rounded-lg min-h-[100px] focus:outline-none focus:ring-2 focus:ring-purple-200"
                placeholder="Any notes about the interview or product..."
              />
            </div>

            <div className="flex justify-end gap-3">
              <button onClick={cancelFeedback} className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700">Cancel</button>
              <button
                onClick={submitFeedback}
                disabled={feedbackLoading}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white disabled:opacity-60"
              >
                {feedbackLoading ? 'Submitting...' : 'Submit & Sign out'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
