import React, { useState } from "react";
import {
  Target,
  CheckCircle2,
  TrendingUp,
  Trophy,
  Flame,
  Clock,
  ArrowRight,
  Calendar,
  AlertTriangle,
  Pencil,
  Check,
  X,
  BookOpen,
  Sparkles,
  BarChart3,
} from "lucide-react";

const formatDuration = (seconds = 0) => {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  if (s === 0) return "0m";
  if (s < 60) return `${s}s`;
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
};

const formatPracticeDate = (dateInput) => {
  if (!dateInput) return "Recently";
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "Recently";

  const now = new Date();
  const istOpts = { timeZone: "Asia/Kolkata" };
  const dateKey = d.toLocaleDateString("en-CA", istOpts);
  const todayKey = now.toLocaleDateString("en-CA", istOpts);
  const yesterdayKey = new Date(now.getTime() - 86400000).toLocaleDateString(
    "en-CA",
    istOpts
  );

  if (dateKey === todayKey) return "Today";
  if (dateKey === yesterdayKey) return "Yesterday";

  return d.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// --- WELCOME STRIP (kept compatible) ---
export const WelcomeStrip = ({ userName, subtitle, onContinue, continueLabel = "Continue Learning" }) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
    <div className="space-y-1.5">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-foreground tracking-tight">
        Welcome back, <span className="text-card-title">{userName || "Learner"}!</span>
      </h1>
      <p className="text-sm text-secondary-text">
        {subtitle ||
          "Your placement preparation journey continues. Let's make today productive."}
      </p>
    </div>
    {onContinue && (
      <button
        type="button"
        onClick={onContinue}
        className="btn-primary !px-5 !py-2.5 !rounded-xl text-sm font-semibold inline-flex items-center gap-2 shrink-0 self-start md:self-auto cursor-pointer"
      >
        <span>{continueLabel}</span>
        <ArrowRight size={16} />
      </button>
    )}
  </div>
);

// --- METRIC CARD ---
const ICON_MAP = {
  accuracy: Target,
  solved: CheckCircle2,
  readiness: TrendingUp,
  rank: Trophy,
};

export const MetricCard = ({
  idKey,
  label,
  value,
  meta,
  indicator,
  indicatorTone = "neutral", // "success" | "warning" | "info" | "neutral"
  valueClassName = "text-foreground",
}) => {
  const Icon = ICON_MAP[idKey] || BarChart3;

  const toneClass =
    indicatorTone === "success"
      ? "text-[#22C55E]"
      : indicatorTone === "warning"
      ? "text-[#F59E0B]"
      : indicatorTone === "info"
      ? "text-card-title"
      : "text-module-label";

  return (
    <div className="glass-card p-5 flex flex-col justify-between min-h-[144px] border border-border hover:border-primary/50 rounded-2xl shadow-none transition-colors">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-module-label">
          {label}
        </span>
        <div className="w-9 h-9 rounded-xl bg-background border border-border flex items-center justify-center text-card-title shrink-0">
          <Icon size={17} />
        </div>
      </div>

      <div className="my-2">
        <div className={`font-heading font-bold tracking-tight leading-tight ${valueClassName}`}>
          {value}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 text-xs">
        <span className={`font-semibold truncate ${indicator ? toneClass : "text-module-label"}`}>
          {indicator || meta || "Updated live"}
        </span>
      </div>
    </div>
  );
};

// --- PRACTICE MOMENTUM (MONDAY TO SUNDAY) ---
export const ConsistencyMiniChart = ({ dailyCounts, weeklyActivity, weeklySummary }) => {
  const daysMeta = [
    { day: "Mon", label: "Monday" },
    { day: "Tue", label: "Tuesday" },
    { day: "Wed", label: "Wednesday" },
    { day: "Thu", label: "Thursday" },
    { day: "Fri", label: "Friday" },
    { day: "Sat", label: "Saturday" },
    { day: "Sun", label: "Sunday" },
  ];

  const items =
    Array.isArray(weeklyActivity) && weeklyActivity.length === 7
      ? weeklyActivity
      : (Array.isArray(dailyCounts) && dailyCounts.length === 7
          ? dailyCounts
          : [0, 0, 0, 0, 0, 0, 0]
        ).map((count, i) => ({
          day: daysMeta[i].day,
          label: daysMeta[i].label,
          attempts: Number(count || 0),
        }));

  const totalWeekly =
    weeklySummary?.totalQuestions ??
    items.reduce((sum, item) => sum + (item.attempts || 0), 0);
  const dailyAvg =
    weeklySummary?.dailyAverage ?? Number((totalWeekly / 7).toFixed(1));
  const mostProductive =
    weeklySummary?.mostProductiveDay ||
    (() => {
      let best = null;
      for (const item of items) {
        if (item.attempts > 0 && (!best || item.attempts > best.attempts)) {
          best = { day: item.label, shortDay: item.day, attempts: item.attempts };
        }
      }
      return best;
    })();

  const maxVal = Math.max(...items.map((item) => item.attempts || 0), 5);
  const [activeBar, setActiveBar] = useState(null);

  return (
    <div
      className="glass-card p-5 sm:p-6 border border-border rounded-2xl shadow-none h-full flex flex-col justify-between gap-4"
      onClick={() => setActiveBar(null)}
    >
      {/* Compact Header & Weekly Summary Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-heading font-bold text-card-title">
            Practice Momentum
          </h3>
          <p className="text-xs text-module-label">
            Monday to Sunday question activity
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="px-2.5 py-1 rounded-lg bg-background border border-border">
            <span className="text-module-label">Total: </span>
            <span className="font-bold text-foreground">{totalWeekly}</span>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-background border border-border">
            <span className="text-module-label">Daily Avg: </span>
            <span className="font-bold text-card-title">{dailyAvg}</span>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-background border border-border">
            <span className="text-module-label">Peak: </span>
            <span className="font-bold text-[#22C55E]">
              {mostProductive ? `${mostProductive.shortDay} (${mostProductive.attempts})` : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Chart Area or Empty State */}
      {totalWeekly === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 rounded-xl bg-background/60 border border-dashed border-border min-h-[168px]">
          <BarChart3 size={22} className="text-card-title mb-2.5" />
          <p className="text-sm font-medium text-secondary-text max-w-sm">
            Start practising to see your weekly learning activity here.
          </p>
          <div className="flex items-center gap-3 mt-4 text-[11px] font-semibold text-module-label">
            {items.map((d) => (
              <span key={d.day}>{d.day}</span>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-end">
          <div className="flex items-end justify-between h-40 gap-2 sm:gap-3 pt-5 pb-1">
            {items.map((item, i) => {
              const count = item.attempts || 0;
              const ratio = count / maxVal;
              const barHeight = count === 0 ? "6px" : `${Math.max(12, Math.round(ratio * 100))}%`;
              const isPeak = mostProductive && mostProductive.shortDay === item.day;
              const isActive = activeBar === i;

              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveBar(isActive ? null : i);
                  }}
                  className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer focus:outline-none"
                  title={`${item.label}: ${count} questions attempted`}
                >
                  <span
                    className={`text-[11px] font-bold tabular-nums mb-1.5 transition-colors ${
                      count > 0 ? "text-secondary-text" : "text-module-label/50"
                    }`}
                  >
                    {count}
                  </span>

                  <div className="w-full flex items-end justify-center flex-1">
                    <div
                      style={{ height: barHeight }}
                      className={`w-full max-w-[34px] rounded-t-lg transition-colors duration-200 ${
                        count === 0
                          ? "bg-progress-track"
                          : isActive
                          ? "bg-primary"
                          : isPeak
                          ? "bg-card-title"
                          : "bg-primary/75 group-hover:bg-primary"
                      }`}
                    />
                  </div>

                  <span
                    className={`mt-2 text-[11px] font-bold uppercase tracking-wide transition-colors ${
                      isActive || isPeak ? "text-card-title" : "text-module-label"
                    }`}
                  >
                    {item.day}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 mt-2 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-module-label">
              {activeBar !== null
                ? `${items[activeBar].label}: ${items[activeBar].attempts} questions attempted`
                : mostProductive
                ? `Most productive day: ${mostProductive.day} (${mostProductive.attempts} questions)`
                : "Monday – Sunday overview"}
            </span>
            <span className="text-secondary-text font-semibold">
              {totalWeekly} questions this week
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

// --- DAILY LEARNING GOAL CARD ---
export const DailyLearningGoalCard = ({ dailyGoal, onSaveTarget }) => {
  const target = dailyGoal?.target || 20;
  const completed = dailyGoal?.completedToday || 0;
  const remaining = dailyGoal?.remaining ?? Math.max(0, target - completed);
  const progress = dailyGoal?.progressPercent ?? 0;

  const [editing, setEditing] = useState(false);
  const [draftTarget, setDraftTarget] = useState(String(target));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleOpenEdit = () => {
    setDraftTarget(String(target));
    setError("");
    setEditing(true);
  };

  const handleSave = async () => {
    const parsed = Number(draftTarget);
    if (!Number.isInteger(parsed) || parsed < 5 || parsed > 200) {
      setError("Enter a whole number between 5 and 200.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSaveTarget(parsed);
      setEditing(false);
    } catch (err) {
      setError(err?.message || "Failed to save target");
    } finally {
      setSaving(false);
    }
  };

  const goalAchieved = completed >= target;

  return (
    <div className="glass-card p-5 sm:p-6 border border-border rounded-2xl shadow-none h-full flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-card-title shrink-0">
            <Flame size={19} />
          </div>
          <div>
            <h3 className="text-base font-heading font-bold text-card-title">
              Daily Learning Goal
            </h3>
            <p className="text-xs text-module-label">
              {goalAchieved
                ? "Daily target reached — great consistency today!"
                : `${remaining} question${remaining === 1 ? "" : "s"} remaining for today`}
            </p>
          </div>
        </div>

        {!editing && (
          <button
            type="button"
            onClick={handleOpenEdit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background border border-border text-xs font-semibold text-secondary-text hover:text-foreground hover:border-primary/50 transition-colors cursor-pointer shrink-0"
          >
            <Pencil size={13} />
            <span>Edit Goal</span>
          </button>
        )}
      </div>

      {editing ? (
        <div className="p-4 rounded-xl bg-background border border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-semibold text-secondary-text">
              Daily Question Target (5–200)
            </label>
            <div className="flex items-center gap-1.5">
              {[10, 20, 30, 50].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setDraftTarget(String(preset))}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
                    Number(draftTarget) === preset
                      ? "bg-primary text-foreground border-primary"
                      : "bg-surface text-secondary-text border-border hover:border-primary/50"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="number"
              min={5}
              max={200}
              value={draftTarget}
              onChange={(e) => setDraftTarget(e.target.value)}
              className="w-28 bg-surface border border-border rounded-lg px-3 py-2 text-sm font-bold text-foreground caret-foreground focus:border-primary"
              aria-label="Daily target input"
            />
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="btn-primary !py-2 !px-3.5 !rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <Check size={14} />
              <span>{saving ? "Saving..." : "Save"}</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                setEditing(false);
                setError("");
              }}
              className="px-3 py-2 rounded-lg bg-surface border border-border text-xs font-semibold text-secondary-text hover:text-foreground inline-flex items-center gap-1 cursor-pointer"
            >
              <X size={14} />
              <span>Cancel</span>
            </button>
          </div>
          {error && <p className="text-xs text-[#F59E0B] font-medium">{error}</p>}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-background border border-border">
            <span className="text-[11px] font-semibold text-module-label block">
              Target
            </span>
            <span className="text-lg font-heading font-bold text-foreground">
              {target}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-background border border-border">
            <span className="text-[11px] font-semibold text-module-label block">
              Completed
            </span>
            <span className="text-lg font-heading font-bold text-[#22C55E]">
              {completed}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-background border border-border">
            <span className="text-[11px] font-semibold text-module-label block">
              Remaining
            </span>
            <span className="text-lg font-heading font-bold text-card-title">
              {remaining}
            </span>
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-module-label font-medium">Today&apos;s Progress</span>
          <span
            className={`font-bold tabular-nums ${
              goalAchieved ? "text-[#22C55E]" : "text-foreground"
            }`}
          >
            {progress}%
          </span>
        </div>
        <div className="h-2.5 w-full bg-progress-track rounded-full overflow-hidden">
          <div
            style={{ width: `${progress}%` }}
            className={`h-full rounded-full transition-all duration-300 ${
              goalAchieved ? "bg-[#22C55E]" : "bg-primary"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

// --- CONTINUE LEARNING CARD ---
export const ContinueLearningCard = ({
  continueLearning,
  recommendedStartTopic,
  onNavigateTopic,
}) => {
  const hasHistory = Boolean(continueLearning);
  const topic = continueLearning || recommendedStartTopic;

  return (
    <div className="glass-card p-5 sm:p-6 border border-border rounded-2xl shadow-none h-full flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-card-title shrink-0">
            <BookOpen size={19} />
          </div>
          <div>
            <h3 className="text-base font-heading font-bold text-card-title">
              Continue Learning
            </h3>
            <p className="text-xs text-module-label">
              {hasHistory
                ? "Pick up right where you left off"
                : "Recommended starter topic"}
            </p>
          </div>
        </div>

        {hasHistory && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-background border border-border text-secondary-text shrink-0">
            {formatPracticeDate(continueLearning.lastPracticed)}
          </span>
        )}
      </div>

      {topic ? (
        <>
          <div className="p-4 rounded-xl bg-background border border-border space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-module-label">
                  {topic.sectionName || "Aptitude"}
                </span>
                <h4 className="text-lg font-heading font-bold text-foreground mt-0.5">
                  {topic.topicName}
                </h4>
              </div>
              {hasHistory && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-surface border border-border text-card-title shrink-0">
                  {continueLearning.accuracy}% Acc
                </span>
              )}
            </div>

            {hasHistory ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-secondary-text">
                  <span>
                    {continueLearning.solvedQuestions} /{" "}
                    {continueLearning.totalTopicQuestions || continueLearning.attempts} questions covered
                  </span>
                  <span className="font-bold text-foreground">
                    {continueLearning.progressPercent}%
                  </span>
                </div>
                <div className="h-2 w-full bg-progress-track rounded-full overflow-hidden">
                  <div
                    style={{ width: `${continueLearning.progressPercent}%` }}
                    className="h-full bg-primary rounded-full transition-all duration-300"
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-secondary-text leading-relaxed">
                New to Aptify? Start with {topic.topicName} to build core fundamentals
                and begin tracking your accuracy and daily progress.
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-module-label">
              {hasHistory
                ? `${continueLearning.attempts} total attempts recorded`
                : `${topic.totalTopicQuestions || 10}+ practice questions ready`}
            </span>
            <button
              type="button"
              onClick={() => onNavigateTopic(topic.sectionId, topic.topicId)}
              className="btn-primary !px-4 !py-2 !rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <span>{hasHistory ? "Continue" : "Start Topic"}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </>
      ) : (
        <div className="flex-1 flex flex-col justify-between p-4 rounded-xl bg-background border border-border gap-3">
          <p className="text-sm text-secondary-text">
            Choose an aptitude category to begin your placement preparation.
          </p>
          <button
            type="button"
            onClick={() => onNavigateTopic(null, null)}
            className="btn-primary !px-4 !py-2 !rounded-xl text-xs font-semibold self-start cursor-pointer"
          >
            Explore Practice
          </button>
        </div>
      )}
    </div>
  );
};

// --- WEEKLY PERFORMANCE CARD ---
export const WeeklyPerformanceCard = ({ weeklySummary }) => {
  const summary = weeklySummary || {};
  const totalSolved = summary.totalQuestions || 0;
  const avgAcc = summary.averageAccuracy || 0;
  const totalTime = summary.totalPracticeTimeSeconds || 0;
  const imp = summary.improvement || {};

  let improvementText = "No prior week data";
  let improvementTone = "text-module-label";

  if (imp.hasPreviousWeekData) {
    if (imp.accuracyDelta !== null && totalSolved > 0) {
      const sign = imp.accuracyDelta > 0 ? "+" : "";
      improvementText = `${sign}${imp.accuracyDelta}% accuracy vs last week`;
      improvementTone =
        imp.accuracyDelta > 0
          ? "text-[#22C55E]"
          : imp.accuracyDelta < 0
          ? "text-[#F59E0B]"
          : "text-card-title";
    } else if (imp.questionsDelta !== null) {
      const sign = imp.questionsDelta > 0 ? "+" : "";
      improvementText = `${sign}${imp.questionsDelta} questions vs last week`;
      improvementTone =
        imp.questionsDelta >= 0 ? "text-[#22C55E]" : "text-[#F59E0B]";
    }
  } else if (totalSolved > 0) {
    improvementText = "Baseline week started";
    improvementTone = "text-card-title";
  }

  return (
    <div className="glass-card p-5 sm:p-6 border border-border rounded-2xl shadow-none h-full flex flex-col justify-between gap-4">
      <div>
        <h3 className="text-base font-heading font-bold text-card-title">
          Weekly Performance
        </h3>
        <p className="text-xs text-module-label">
          Metrics computed from this week&apos;s practice history
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-background border border-border space-y-1">
          <div className="flex items-center justify-between text-module-label">
            <span className="text-[11px] font-semibold">Solved This Week</span>
            <CheckCircle2 size={14} className="text-card-title" />
          </div>
          <p className="text-xl font-heading font-bold text-foreground">
            {totalSolved}
          </p>
          <span className="text-[11px] text-module-label block">
            Questions attempted
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-background border border-border space-y-1">
          <div className="flex items-center justify-between text-module-label">
            <span className="text-[11px] font-semibold">Avg Accuracy</span>
            <Target size={14} className="text-card-title" />
          </div>
          <p className="text-xl font-heading font-bold text-foreground">
            {avgAcc}%
          </p>
          <span className="text-[11px] text-module-label block">
            This week&apos;s score
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-background border border-border space-y-1">
          <div className="flex items-center justify-between text-module-label">
            <span className="text-[11px] font-semibold">Practice Time</span>
            <Clock size={14} className="text-card-title" />
          </div>
          <p className="text-xl font-heading font-bold text-foreground">
            {formatDuration(totalTime)}
          </p>
          <span className="text-[11px] text-module-label block">
            Logged focus time
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-background border border-border space-y-1">
          <div className="flex items-center justify-between text-module-label">
            <span className="text-[11px] font-semibold">Weekly Trend</span>
            <TrendingUp size={14} className="text-card-title" />
          </div>
          <p className={`text-sm font-bold leading-snug pt-0.5 ${improvementTone}`}>
            {improvementText}
          </p>
          <span className="text-[11px] text-module-label block">
            {imp.hasPreviousWeekData
              ? `Prev week: ${summary.previousWeek?.totalQuestions || 0} Qs`
              : "Compares week-over-week"}
          </span>
        </div>
      </div>
    </div>
  );
};

// --- PILOT INSIGHT SECTION ---
export const PilotInsightCard = ({ headline, recommendations = [], onAction }) => {
  return (
    <div className="glass-card p-5 sm:p-6 border border-border rounded-2xl shadow-none space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-card-title shrink-0">
            <Sparkles size={19} />
          </div>
          <div>
            <h3 className="text-base font-heading font-bold text-card-title">
              Pilot Insight
            </h3>
            <p className="text-xs text-module-label">
              Dynamic study recommendations based on your recent activity
            </p>
          </div>
        </div>
      </div>

      {recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {recommendations.map((rec, idx) => (
            <div
              key={`${rec.type}-${idx}`}
              className="p-4 rounded-xl bg-background border border-border flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-card-title block">
                  {rec.title}
                </span>
                <p className="text-xs text-secondary-text leading-relaxed">
                  {rec.message}
                </p>
              </div>
              {rec.route && (
                <button
                  type="button"
                  onClick={() => onAction(rec.route)}
                  className="text-xs font-semibold text-card-title hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
                >
                  <span>{rec.actionLabel || "Open"}</span>
                  <ArrowRight size={13} />
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-secondary-text leading-relaxed">
          {headline ||
            "Complete a short practice set to unlock tailored recommendations."}
        </p>
      )}
    </div>
  );
};

// --- COMPACT RECENTLY PRACTICED CARD ---
export const CompactRecentTopicCard = ({ topic, onContinue }) => {
  const accuracy = topic.overall ?? 0;
  const accuracyColor =
    accuracy >= 75
      ? "text-[#22C55E]"
      : accuracy >= 50
      ? "text-card-title"
      : "text-[#F59E0B]";

  return (
    <div className="glass-card p-5 border border-border hover:border-primary/50 rounded-2xl shadow-none flex flex-col justify-between gap-4 transition-colors">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold text-module-label block truncate">
              {topic.sectionName || "Aptitude"}
            </span>
            <h4 className="text-base font-heading font-bold text-card-title truncate mt-0.5">
              {topic.title || topic.topicName}
            </h4>
          </div>
          <span
            className={`text-sm font-bold tabular-nums shrink-0 ${accuracyColor}`}
          >
            {accuracy}%
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary-text">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={13} className="text-module-label" />
            {formatPracticeDate(topic.lastPracticed)}
          </span>
          <span>
            <strong className="text-foreground">{topic.attempts}</strong> attempted
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onContinue(topic.sectionId, topic.id || topic.topicId)}
        className="btn-primary !w-full !py-2 !px-3.5 !rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <span>Continue Practice</span>
        <ArrowRight size={13} />
      </button>
    </div>
  );
};

// --- WEAK TOPIC CARD ---
export const WeakTopicCard = ({ topic, onPracticeAgain }) => {
  const accuracy = topic.overall ?? 0;

  return (
    <div className="glass-card p-5 border border-border hover:border-[#F59E0B]/60 rounded-2xl shadow-none flex flex-col justify-between gap-4 transition-colors">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold text-module-label block truncate">
              {topic.sectionName || "Aptitude"}
            </span>
            <h4 className="text-base font-heading font-bold text-card-title truncate mt-0.5">
              {topic.title || topic.topicName}
            </h4>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/30 shrink-0">
            <AlertTriangle size={11} />
            {accuracy}%
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-secondary-text">
            <span>{topic.attempts} attempts</span>
            <span className="text-[#F59E0B] font-semibold">
              Needs revision
            </span>
          </div>
          <div className="h-2 w-full bg-progress-track rounded-full overflow-hidden">
            <div
              style={{ width: `${Math.max(4, accuracy)}%` }}
              className="h-full bg-[#F59E0B] rounded-full transition-all duration-300"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onPracticeAgain(topic.sectionId, topic.id || topic.topicId)}
        className="btn-primary !w-full !py-2 !px-3.5 !rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <span>Practice Again</span>
        <ArrowRight size={13} />
      </button>
    </div>
  );
};
