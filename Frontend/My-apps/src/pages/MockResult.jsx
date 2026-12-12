import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Background3D from "../components/Background3D";
import Loader from "./Loader";
import { preventCopyProps } from "../utils/copyProtection";
import { getMockResult } from "../api/mock.api";
import {
  Trophy,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  BarChart3,
  TrendingUp,
  Target,
  Eye,
} from "lucide-react";
import "katex/dist/katex.min.css";
import { InlineMath } from "react-katex";

const renderMath = (text) => {
  if (!text || !text.includes("$")) return text;
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, i) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={i} math={part.slice(1, -1)} />;
    }
    return <span key={i}>{part}</span>;
  });
};

const formatDuration = (seconds) => {
  if (!seconds && seconds !== 0) return "0s";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
};

const MockResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const reviewRef = useRef(null);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReview, setShowReview] = useState(true);
  const [reviewFilter, setReviewFilter] = useState("all");

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const data = await getMockResult(id);
        setResult(data);
      } catch (error) {
        console.error("Error fetching result:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
          <h1 className="text-2xl font-heading font-bold">Result Not Found</h1>
          <button
            type="button"
            onClick={() => navigate("/mock/home")}
            className="btn-primary !px-6 !py-2.5 !rounded-xl !text-sm"
          >
            Back to Mock Tests
          </button>
        </div>
      </div>
    );
  }

  const { overall } = result;
  const incorrectCount =
    overall.incorrect ?? Math.max(0, overall.attempted - overall.correct);
  const unattemptedCount =
    overall.unattempted ??
    Math.max(0, overall.totalQuestions - overall.attempted);

  const filteredReview = (result.review || []).filter((item) => {
    if (reviewFilter === "correct") return item.isCorrect;
    if (reviewFilter === "incorrect")
      return item.selectedAnswer !== null && !item.isCorrect;
    if (reviewFilter === "unattempted") return item.selectedAnswer === null;
    return true;
  });

  const handleReviewScroll = () => {
    setShowReview(true);
    setTimeout(() => {
      reviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20 transition-colors duration-500 overflow-x-hidden">
      <Background3D />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Scorecard Header */}
        <section className="glass-card p-6 md:p-10 border border-border shadow-none space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-border flex items-center justify-center text-card-title shrink-0">
                <Trophy size={28} />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-card-title">
                  {result.company?.name || "Mock Assessment"} ·{" "}
                  {new Date(result.submittedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
                <h1 className="text-2xl md:text-4xl font-heading font-black text-foreground tracking-tight">
                  {result.testName || "Mock Test Result"}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReviewScroll}
              className="btn-primary !px-5 !py-3 !rounded-xl !text-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Eye size={16} />
              <span>Review Answers</span>
            </button>
          </div>

          {/* 6 Core Result Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                Total Score
              </p>
              <p className="text-2xl font-heading font-black text-card-title">
                {overall.marksScored ?? overall.correct}/
                {overall.maxMarks ?? overall.totalQuestions}
              </p>
              <p className="text-[11px] text-module-label">
                {overall.score} raw
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                Correct Answers
              </p>
              <p className="text-2xl font-heading font-black text-emerald-400">
                {overall.correct}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                Incorrect Answers
              </p>
              <p className="text-2xl font-heading font-black text-rose-400">
                {incorrectCount}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                Unattempted
              </p>
              <p className="text-2xl font-heading font-black text-secondary-text">
                {unattemptedCount}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                Accuracy
              </p>
              <p className="text-2xl font-heading font-black text-foreground">
                {overall.accuracy}%
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                Time Taken
              </p>
              <p className="text-2xl font-heading font-black text-foreground">
                {formatDuration(result.durationTaken)}
              </p>
            </div>
          </div>
        </section>

        {/* Strong Areas & Areas to Improve */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 border border-border shadow-none space-y-4">
            <h2 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-card-title">
              <TrendingUp size={15} /> Strong Areas
            </h2>
            {result.strongAreas && result.strongAreas.length > 0 ? (
              <div className="space-y-2.5">
                {result.strongAreas.map((area) => (
                  <div
                    key={area.name}
                    className="rounded-xl border border-border bg-background/50 px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {area.name}
                      </p>
                      <p className="text-[11px] text-module-label">
                        {area.sectionName}
                      </p>
                    </div>
                    <span className="text-xs font-black text-emerald-400">
                      {area.accuracy}% ({area.score})
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-secondary-text">
                Score 70%+ accuracy in attempted topics to unlock strong area badges.
              </p>
            )}
          </div>

          <div className="glass-card p-6 border border-border shadow-none space-y-4">
            <h2 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-card-title">
              <Target size={15} /> Areas to Improve
            </h2>
            {result.areasToImprove && result.areasToImprove.length > 0 ? (
              <div className="space-y-2.5">
                {result.areasToImprove.map((area) => (
                  <div
                    key={area.name}
                    className="rounded-xl border border-border bg-background/50 px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {area.name}
                      </p>
                      <p className="text-[11px] text-module-label">
                        {area.sectionName}
                      </p>
                    </div>
                    <span className="text-xs font-black text-rose-400">
                      {area.accuracy}% ({area.score})
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-secondary-text">
                {overall.attempted === 0
                  ? "Attempt questions in your next mock to generate topic recommendations."
                  : "Great job! No weak topics below 70% accuracy in attempted topics."}
              </p>
            )}
          </div>
        </div>

        {/* Sectional & Topic-wise Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6 space-y-5 border border-border shadow-none">
            <h3 className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-card-title">
              <BarChart3 size={14} /> Section-wise Performance
            </h3>
            <div className="space-y-4">
              {result.sectionStats.map((section) => (
                <div key={section.sectionId} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-foreground">{section.sectionName}</span>
                    <span className="text-card-title">
                      {section.score} · {section.accuracy}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-progress-track rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${section.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 space-y-5 border border-border shadow-none">
            <h3 className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-card-title">
              <BarChart3 size={14} /> Topic-wise Performance
            </h3>
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1 scrollbar-hide">
              {(result.topicStats || []).map((topic) => (
                <div key={topic.topicId} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold gap-2">
                    <span className="text-foreground truncate">
                      {topic.topicName}
                    </span>
                    <span className="text-secondary-text shrink-0">
                      {topic.score} ({topic.accuracy}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-progress-track rounded-full overflow-hidden">
                    <div
                      className="h-full bg-card-title rounded-full"
                      style={{ width: `${topic.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Answer Review */}
        {showReview && (
          <section
            ref={reviewRef}
            className="space-y-5 pt-2 scroll-mt-24 no-copy"
            {...preventCopyProps}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-xs font-black uppercase tracking-[0.25em] text-secondary-text">
                Detailed Answer Review ({filteredReview.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All" },
                  { id: "correct", label: "Correct" },
                  { id: "incorrect", label: "Incorrect" },
                  { id: "unattempted", label: "Unattempted" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      reviewFilter === tab.id
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-surface text-secondary-text border-border hover:border-primary/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredReview.map((item, idx) => (
                <div
                  key={item.questionId}
                  className="glass-card border border-border rounded-2xl p-6 shadow-none flex flex-col md:flex-row gap-5"
                >
                  <div className="shrink-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm border ${
                        item.selectedAnswer === null
                          ? "bg-background border-border text-module-label"
                          : item.isCorrect
                          ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                          : "bg-rose-500/15 border-rose-500/40 text-rose-400"
                      }`}
                    >
                      {idx + 1}
                    </div>
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-background border border-border text-secondary-text rounded-md text-[10px] font-bold uppercase tracking-wider">
                        {item.sectionName}
                      </span>
                      {item.topicName && (
                        <span className="px-2.5 py-0.5 bg-background border border-border text-card-title rounded-md text-[10px] font-bold uppercase tracking-wider">
                          {item.topicName}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 bg-background border border-border text-module-label rounded-md text-[10px] font-bold uppercase tracking-wider">
                        {item.difficulty}
                      </span>
                    </div>

                    <p className="font-semibold text-foreground leading-relaxed text-base">
                      {renderMath(item.question)}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {item.options.map((opt, optIdx) => {
                        const isCorrect = optIdx === item.correctAnswer;
                        const isSelected = optIdx === item.selectedAnswer;

                        let borderStyle =
                          "border-border bg-background/40 text-secondary-text";
                        if (isCorrect) {
                          borderStyle =
                            "border-emerald-500/60 bg-emerald-500/10 text-emerald-300 font-bold";
                        } else if (isSelected) {
                          borderStyle =
                            "border-rose-500/60 bg-rose-500/10 text-rose-300 font-bold";
                        }

                        return (
                          <div
                            key={optIdx}
                            className={`p-3.5 rounded-xl border text-sm flex items-center gap-3 ${borderStyle}`}
                          >
                            <span className="text-[11px] font-black text-module-label">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className="flex-1">{renderMath(opt)}</span>
                            {isCorrect && (
                              <CheckCircle2
                                size={16}
                                className="text-emerald-400 shrink-0"
                              />
                            )}
                            {isSelected && !isCorrect && (
                              <XCircle
                                size={16}
                                className="text-rose-400 shrink-0"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {item.selectedAnswer === null && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-lg text-[11px] font-bold text-module-label">
                        <AlertCircle size={14} className="text-card-title" />
                        <span>Question Unattempted</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="flex justify-center pt-6">
          <button
            type="button"
            onClick={() => navigate("/mock/home")}
            className="btn-primary !px-10 !py-3.5 gap-2 !rounded-xl cursor-pointer"
          >
            <span>Back to Mock Tests</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default MockResult;
