import React, { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { startMock, submitMock } from "../api/mock.api";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  Eraser,
  Menu,
  X,
  AlertTriangle,
} from "lucide-react";
import Loader from "./Loader";
import { preventCopyProps } from "../utils/copyProtection";
import "katex/dist/katex.min.css";
import { InlineMath } from "react-katex";

const renderMath = (text) => {
  if (!text || !text.includes("$")) return text;

  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, i) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      const math = part.slice(1, -1);
      return <InlineMath key={i} math={math} />;
    }
    return <span key={i}>{part}</span>;
  });
};

const MockExam = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [examData, setExamData] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState(() => new Set());
  const [visitedQuestions, setVisitedQuestions] = useState(() => new Set());
  const [questionTimes, setQuestionTimes] = useState({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const answersRef = useRef({});
  const timesRef = useRef({});
  const activeQStartRef = useRef(Date.now());
  const activeQIdRef = useRef(null);
  const hasSubmittedRef = useRef(false);

  useEffect(() => {
    answersRef.current = userAnswers;
  }, [userAnswers]);

  useEffect(() => {
    timesRef.current = questionTimes;
  }, [questionTimes]);

  useEffect(() => {
    let mounted = true;
    const initExam = async () => {
      try {
        const data = await startMock(id);
        if (!mounted) return;
        setExamData(data);
        setTimeLeft(data.remainingSeconds);
        const firstQ = data.sections?.[0]?.questions?.[0];
        if (firstQ?._id) {
          setVisitedQuestions(new Set([firstQ._id]));
          activeQIdRef.current = firstQ._id;
          activeQStartRef.current = Date.now();
        }
      } catch (err) {
        console.error("Failed to start mock:", err);
        if (mounted) navigate("/mock/home");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    initExam();
    return () => {
      mounted = false;
    };
  }, [id, navigate]);

  const recordActiveQuestionTime = useCallback(() => {
    const qId = activeQIdRef.current;
    if (!qId) return timesRef.current;
    const delta = Math.max(0, Math.floor((Date.now() - activeQStartRef.current) / 1000));
    activeQStartRef.current = Date.now();
    const updated = {
      ...timesRef.current,
      [qId]: (timesRef.current[qId] || 0) + delta,
    };
    timesRef.current = updated;
    setQuestionTimes(updated);
    return updated;
  }, []);

  const performSubmit = useCallback(async () => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const latestTimes = recordActiveQuestionTime();
      const latestAnswers = answersRef.current;
      const allQuestions = (examData?.sections || []).flatMap((s) => s.questions || []);

      const formattedAnswers = allQuestions.map((q) => ({
        questionId: q._id,
        selectedAnswer:
          typeof latestAnswers[q._id] === "number" ? latestAnswers[q._id] : null,
        timeTaken: latestTimes[q._id] || 0,
      }));

      await submitMock(id, formattedAnswers);
      navigate(`/mock/${id}/result`);
    } catch (err) {
      hasSubmittedRef.current = false;
      setSubmitting(false);
      setSubmitError(err.message || "Submission failed. Please try again.");
    }
  }, [examData, id, navigate, recordActiveQuestionTime]);

  // Stable countdown timer
  useEffect(() => {
    if (loading || !examData?.sections) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          performSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, examData, performSubmit]);

  const currentSection = examData?.sections?.[currentSectionIdx];
  const currentQuestion = currentSection?.questions?.[currentQuestionIdx];

  const navigateToQuestion = (secIdx, qIdx) => {
    recordActiveQuestionTime();
    const nextQ = examData?.sections?.[secIdx]?.questions?.[qIdx];
    setCurrentSectionIdx(secIdx);
    setCurrentQuestionIdx(qIdx);
    if (nextQ?._id) {
      activeQIdRef.current = nextQ._id;
      activeQStartRef.current = Date.now();
      setVisitedQuestions((prev) => {
        if (prev.has(nextQ._id)) return prev;
        const next = new Set(prev);
        next.add(nextQ._id);
        return next;
      });
    }
    setIsSidebarOpen(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswer = (questionId, index) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: index }));
  };

  const handleClearResponse = (questionId) => {
    setUserAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const toggleMark = (questionId) => {
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const handlePrev = () => {
    if (currentQuestionIdx > 0) {
      navigateToQuestion(currentSectionIdx, currentQuestionIdx - 1);
    } else if (currentSectionIdx > 0) {
      const prevSec = examData.sections[currentSectionIdx - 1];
      navigateToQuestion(currentSectionIdx - 1, prevSec.questions.length - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < currentSection.questions.length - 1) {
      navigateToQuestion(currentSectionIdx, currentQuestionIdx + 1);
    } else if (currentSectionIdx < examData.sections.length - 1) {
      navigateToQuestion(currentSectionIdx + 1, 0);
    }
  };

  if (loading || !examData?.sections || !currentQuestion) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <Loader />
      </div>
    );
  }

  // Compute global question number & status counts across entire exam
  const allQuestionsList = examData.sections.flatMap((s) => s.questions);
  const globalIndex =
    examData.sections
      .slice(0, currentSectionIdx)
      .reduce((sum, s) => sum + s.questions.length, 0) +
    currentQuestionIdx +
    1;

  const isFirstGlobal = currentSectionIdx === 0 && currentQuestionIdx === 0;
  const isLastGlobal =
    currentSectionIdx === examData.sections.length - 1 &&
    currentQuestionIdx === currentSection.questions.length - 1;

  const statusCounts = allQuestionsList.reduce(
    (acc, q) => {
      const isMarked = markedForReview.has(q._id);
      const isAnswered = userAnswers[q._id] !== undefined;
      const isVisited = visitedQuestions.has(q._id);
      if (isMarked) acc.marked++;
      else if (isAnswered) acc.answered++;
      else if (isVisited) acc.notAnswered++;
      else acc.notVisited++;
      return acc;
    },
    { answered: 0, notAnswered: 0, marked: 0, notVisited: 0 }
  );

  const getQuestionStatusClass = (q, idx) => {
    const isCurrent = currentQuestionIdx === idx;
    const isMarked = markedForReview.has(q._id);
    const isAnswered = userAnswers[q._id] !== undefined;
    const isVisited = visitedQuestions.has(q._id);

    if (isMarked) {
      return `bg-card-title text-background border-card-title ${
        isCurrent ? "ring-2 ring-foreground" : ""
      }`;
    }
    if (isAnswered) {
      return `bg-primary text-primary-foreground border-primary ${
        isCurrent ? "ring-2 ring-card-title" : ""
      }`;
    }
    if (isVisited) {
      return `bg-surface text-rose-400 border-rose-400/70 ${
        isCurrent ? "ring-2 ring-card-title" : ""
      }`;
    }
    return `bg-progress-track text-secondary-text border-border ${
      isCurrent ? "border-card-title text-card-title" : ""
    }`;
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden text-foreground">
      {/* Top Bar */}
      <nav className="h-16 border-b border-border bg-surface flex items-center justify-between px-4 sm:px-6 shrink-0 z-30 gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-sm font-heading font-bold text-card-title truncate">
            {examData.testName}
          </span>
        </div>

        <div
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono font-bold text-sm border shrink-0 ${
            timeLeft < 180
              ? "bg-rose-500/15 text-rose-400 border-rose-500/40"
              : "bg-background text-card-title border-border"
          }`}
        >
          <Clock size={15} />
          <span>{formatTime(timeLeft)}</span>
        </div>

        <button
          type="button"
          onClick={() => setShowSubmitModal(true)}
          className="btn-primary !py-2 !px-4 !text-xs !rounded-xl shrink-0 cursor-pointer"
        >
          Submit Test
        </button>
      </nav>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Main Question Area */}
        <main
          className="flex-1 flex flex-col min-w-0 bg-background no-copy"
          {...preventCopyProps}
        >
          {/* Section Switcher Row */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-border bg-surface/60">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              {examData.sections.map((sec, idx) => (
                <button
                  key={sec._id}
                  type="button"
                  onClick={() => navigateToQuestion(idx, 0)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors border shrink-0 cursor-pointer ${
                    currentSectionIdx === idx
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-surface text-secondary-text border-border hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {sec.name} ({sec.questions.length})
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open Question Palette"
              className="lg:hidden ml-3 p-2 bg-primary/15 text-card-title rounded-xl border border-border shrink-0 cursor-pointer"
            >
              <Menu size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 scrollbar-hide">
            <div className="max-w-4xl mx-auto space-y-5">
              {/* Question Card */}
              <div className="glass-card p-6 md:p-8 border border-border shadow-none space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-card-title">
                      Question {globalIndex} of {allQuestionsList.length}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-background border border-border text-module-label">
                      {currentQuestion.difficulty}
                    </span>
                  </div>

                  {markedForReview.has(currentQuestion._id) && (
                    <span className="inline-flex items-center gap-1.5 text-card-title font-bold text-[10px] uppercase tracking-wider bg-primary/15 border border-primary/30 px-2.5 py-1 rounded-full">
                      <Flag size={11} fill="currentColor" /> Marked for Review
                    </span>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-foreground leading-relaxed">
                  {renderMath(currentQuestion.text)}
                </p>

                <div className="grid grid-cols-1 gap-3">
                  {currentQuestion.options.map((opt, i) => {
                    const selected = userAnswers[currentQuestion._id] === i;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleAnswer(currentQuestion._id, i)}
                        className={`p-4 rounded-xl border text-left transition-colors flex items-center gap-4 cursor-pointer ${
                          selected
                            ? "border-primary bg-primary/15 text-foreground"
                            : "border-border bg-background/50 text-secondary-text hover:border-primary/50 hover:text-foreground"
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 border ${
                            selected
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-surface text-module-label border-border"
                          }`}
                        >
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="font-medium text-sm sm:text-base">
                          {renderMath(opt)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 py-1">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    disabled={isFirstGlobal}
                    onClick={handlePrev}
                    className="px-4 py-2.5 rounded-xl border border-border bg-surface text-xs font-bold text-secondary-text hover:text-foreground hover:border-primary/50 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>

                  <button
                    type="button"
                    disabled={userAnswers[currentQuestion._id] === undefined}
                    onClick={() => handleClearResponse(currentQuestion._id)}
                    className="px-4 py-2.5 rounded-xl border border-border bg-surface text-xs font-bold text-secondary-text hover:text-foreground hover:border-primary/50 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eraser size={14} /> Clear Response
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleMark(currentQuestion._id)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      markedForReview.has(currentQuestion._id)
                        ? "bg-card-title text-background border-card-title"
                        : "bg-surface border-border text-secondary-text hover:border-card-title hover:text-card-title"
                    }`}
                  >
                    <Flag size={14} />
                    {markedForReview.has(currentQuestion._id)
                      ? "Unmark Review"
                      : "Mark for Review"}
                  </button>

                  {!isLastGlobal ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-primary !py-2.5 !px-5 !text-xs !rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowSubmitModal(true)}
                      className="btn-primary !py-2.5 !px-5 !text-xs !rounded-xl cursor-pointer"
                    >
                      Review & Submit
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Right Question Navigation Palette */}
        <aside
          className={`fixed inset-y-0 right-0 z-50 w-76 bg-surface border-l border-border transition-transform duration-300 lg:relative lg:translate-x-0 ${
            isSidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-5 flex flex-col h-full">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-card-title">
                  Question Palette
                </h3>
                <p className="text-[11px] text-module-label mt-0.5">
                  {currentSection.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-1.5 hover:bg-background rounded-lg border border-border text-secondary-text"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2.5 overflow-y-auto pr-1 scrollbar-hide">
              {currentSection.questions.map((q, idx) => (
                <button
                  key={q._id}
                  type="button"
                  onClick={() => navigateToQuestion(currentSectionIdx, idx)}
                  className={`h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-colors border cursor-pointer ${getQuestionStatusClass(
                    q,
                    idx
                  )}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {/* Status Legend with live counts */}
            <div className="mt-auto pt-5 border-t border-border space-y-2.5">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                Overall Status ({allQuestionsList.length} Qs)
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-center gap-2 text-secondary-text">
                  <span className="w-3 h-3 rounded bg-primary shrink-0" />
                  <span>Answered ({statusCounts.answered})</span>
                </div>
                <div className="flex items-center gap-2 text-secondary-text">
                  <span className="w-3 h-3 rounded bg-card-title shrink-0" />
                  <span>Marked ({statusCounts.marked})</span>
                </div>
                <div className="flex items-center gap-2 text-secondary-text">
                  <span className="w-3 h-3 rounded bg-surface border-2 border-rose-400 shrink-0" />
                  <span>Not Answered ({statusCounts.notAnswered})</span>
                </div>
                <div className="flex items-center gap-2 text-secondary-text">
                  <span className="w-3 h-3 rounded bg-progress-track border border-border shrink-0" />
                  <span>Not Visited ({statusCounts.notVisited})</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="btn-primary w-full !py-2.5 !rounded-xl !text-xs mt-2 cursor-pointer"
              >
                Submit Test
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Confirmation Dialog Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-[300] bg-black/70 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-md p-6 border border-border shadow-none space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-border flex items-center justify-center text-card-title shrink-0">
                <AlertTriangle size={18} />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-heading font-bold text-foreground">
                  Confirm Test Submission
                </h3>
                <p className="text-xs text-secondary-text leading-relaxed">
                  Are you sure you want to submit? Once submitted, you cannot change your responses.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-border bg-background/60 p-3">
                <p className="text-module-label">Answered</p>
                <p className="text-base font-black text-card-title">
                  {statusCounts.answered}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-3">
                <p className="text-module-label">Marked for Review</p>
                <p className="text-base font-black text-foreground">
                  {statusCounts.marked}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-3">
                <p className="text-module-label">Not Answered</p>
                <p className="text-base font-black text-rose-400">
                  {statusCounts.notAnswered}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-3">
                <p className="text-module-label">Not Visited</p>
                <p className="text-base font-black text-secondary-text">
                  {statusCounts.notVisited}
                </p>
              </div>
            </div>

            {submitError && (
              <p className="text-xs font-semibold text-rose-400">{submitError}</p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-border">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2.5 rounded-xl border border-border text-xs font-bold text-secondary-text hover:text-foreground cursor-pointer"
              >
                Continue Test
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={performSubmit}
                className="btn-primary !px-5 !py-2.5 !rounded-xl !text-xs cursor-pointer"
              >
                {submitting ? "Submitting..." : "Confirm Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockExam;
