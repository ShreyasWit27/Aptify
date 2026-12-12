import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { startPracticeSession, submitPracticeSession } from "../api/practice.api";
import { 
  TopMinimalBar, 
  QuestionBlock, 
  OptionList, 
  BottomNav,
  SessionResultCard
} from "../components/PracticeComponent";
import Loader from "./Loader";
import { preventCopyProps } from "../utils/copyProtection";

const PracticeEnginePage = () => {
  const { sectionId, topicId, level } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selections, setSelections] = useState({});
  const [bookmarks, setBookmarks] = useState({});
  const [result, setResult] = useState(null);
  const [timeSpent, setTimeSpent] = useState({});
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());

  useEffect(() => {
    const startSession = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await startPracticeSession(topicId, Number(level));
        setSession(response);
      } catch (err) {
        console.error("Session fail", err);
        setError(err.message || "Unable to load practice questions.");
      } finally {
        setLoading(false);
      }
    };
    startSession();
  }, [topicId, level]);

  useEffect(() => {
    setQuestionStartTime(Date.now());
  }, [currentIndex]);

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><Loader/></div>;
  if (error || !session?.questions?.length) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center gap-4">
        <p className="text-lg font-heading font-bold text-foreground">
          {error || "No questions available for this level yet."}
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/practice/${sectionId}/${topicId}`)}
            className="px-5 py-2.5 rounded-xl border border-border/50 text-sm font-bold text-foreground/70 hover:text-foreground"
          >
            Back to Roadmap
          </button>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary !px-5 !py-2.5 !rounded-xl !text-sm font-bold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }
  if (result) return (
  <SessionResultCard 
    result={result} 
    sessionId={result.sessionId} 
  />
);

  const currentQuestion = session?.questions[currentIndex];
  const totalQuestions = session?.totalQuestions || 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const handleSelect = (optionId) => {
    setSelections(prev => ({ ...prev, [currentIndex]: optionId }));
  };

  const handleBookmark = () => {
    setBookmarks(prev => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

const handleSubmit = async () => {
  try {
    const answers = session.questions.map((q, i) => ({
      questionId: q._id,
      selectedOption: selections[i],
      isGuess: false,
      timeTaken: timeSpent[i] || 0
    }));

    const response = await submitPracticeSession(topicId, Number(level), answers);

    // ✅ IMPORTANT: ensure sessionId exists
    setResult({
      ...response,
      sessionId: response.sessionId   // 👈 must come from backend
    });

  } catch (err) {
    console.error(err);
  }
};

  const handleNext = () => {
    const timeTaken = Math.floor((Date.now() - questionStartTime) / 1000);
    setTimeSpent(prev => ({ ...prev, [currentIndex]: (prev[currentIndex] || 0) + timeTaken }));
    
    if (isLastQuestion) handleSubmit();
    else {
      setCurrentIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-700">
      <TopMinimalBar 
        topicName={session?.topicName || "Practice"} 
        level={level} 
        current={currentIndex + 1} 
        total={totalQuestions}
        isBookmarked={bookmarks[currentIndex]}
        onBookmark={handleBookmark}
      />

      <main className="max-w-3xl mx-auto px-6 no-copy" {...preventCopyProps}>
        <QuestionBlock text={currentQuestion?.text || ""} index={currentIndex + 1} />
        <OptionList 
          options={currentQuestion?.options || []} 
          selectedId={selections[currentIndex]} 
          onSelect={handleSelect} 
        />
      </main>

      {/* Navigation follows strict symmetry and height guidelines */}
      <BottomNav 
        onPrev={handlePrev}
        onNext={handleNext} 
        canNext={selections[currentIndex] !== undefined}
        canPrev={currentIndex > 0}
        isLast={isLastQuestion}
      />
    </div>
  );
};

export default PracticeEnginePage;