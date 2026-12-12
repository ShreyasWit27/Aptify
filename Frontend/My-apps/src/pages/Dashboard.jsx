import React, { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import useAuth from "../utils/useAuth";
import {
  getDashboardOverview,
  getRecentTopics,
  getWeakTopics,
  getInsight,
  getUserRank,
  updateDailyGoal,
} from "../api/analytics";
import { mapDashboardData } from "../utils/dashboardMapper";
import {
  MetricCard,
  ConsistencyMiniChart,
  DailyLearningGoalCard,
  ContinueLearningCard,
  WeeklyPerformanceCard,
  PilotInsightCard,
  CompactRecentTopicCard,
  WeakTopicCard,
} from "../components/DashboardComponents";
import Navbar from "../components/Navbar";
import Loader from "./Loader";

const SectionHeader = ({ title, action }) => (
  <div className="flex items-center justify-between gap-3 mb-4">
    <div className="flex items-center gap-2.5">
      <div className="w-1 h-4 bg-card-title rounded-full" />
      <h2 className="text-xs font-black uppercase tracking-[0.22em] text-card-title">
        {title}
      </h2>
    </div>
    {action}
  </div>
);

const getReadinessLabel = (val, totalAttempts) => {
  if (!totalAttempts) return "Start practicing to score";
  if (val < 40) return "Foundation Phase";
  if (val < 70) return "Steady Progress";
  if (val < 85) return "Near Readiness";
  return "Placement Ready";
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [state, setState] = useState({
    overview: mapDashboardData(null),
    recent: [],
    weak: [],
    rankInfo: null,
    insightHeadline: "",
    recommendations: [],
    loading: true,
  });

  useEffect(() => {
    let active = true;

    const loadPrimary = async () => {
      try {
        const [overviewRaw, recentRaw, weakRaw] = await Promise.all([
          getDashboardOverview(),
          getRecentTopics(),
          getWeakTopics(),
        ]);

        if (!active) return;

        const mappedOverview = mapDashboardData(overviewRaw);
        const normalizeTopic = (t) => ({
          id: t.topicId,
          topicId: t.topicId,
          sectionId: t.sectionId,
          sectionName: t.sectionName || "Aptitude",
          title: t.topicName,
          topicName: t.topicName,
          lastPracticed: t.lastPracticed,
          overall: t.overall ?? 0,
          attempts: t.attempts ?? 0,
        });

        setState((prev) => ({
          ...prev,
          overview: mappedOverview,
          recent: Array.isArray(recentRaw) ? recentRaw.map(normalizeTopic) : [],
          weak: Array.isArray(weakRaw) ? weakRaw.map(normalizeTopic) : [],
          loading: false,
        }));
      } catch (err) {
        console.error("Dashboard Sync Error:", err);
        if (active) {
          setState((prev) => ({ ...prev, loading: false }));
        }
      }
    };

    const loadSecondary = async () => {
      try {
        const [insightData, rankData] = await Promise.allSettled([
          getInsight(),
          getUserRank(),
        ]);

        if (!active) return;

        setState((prev) => ({
          ...prev,
          insightHeadline:
            insightData.status === "fulfilled"
              ? insightData.value?.insight || ""
              : prev.insightHeadline,
          recommendations:
            insightData.status === "fulfilled" &&
            Array.isArray(insightData.value?.recommendations)
              ? insightData.value.recommendations
              : prev.recommendations,
          rankInfo:
            rankData.status === "fulfilled" ? rankData.value : prev.rankInfo,
        }));
      } catch (err) {
        console.error("Dashboard Secondary Fetch Error:", err);
      }
    };

    loadPrimary();
    loadSecondary();

    return () => {
      active = false;
    };
  }, []);

  const handleSaveDailyGoal = async (newTarget) => {
    const res = await updateDailyGoal(newTarget);
    if (res?.dailyGoal) {
      setState((prev) => ({
        ...prev,
        overview: {
          ...prev.overview,
          dailyGoal: res.dailyGoal,
        },
      }));
    }
  };

  const handleNavigateTopic = (sectionId, topicId) => {
    if (sectionId && topicId) {
      navigate(`/practice/${sectionId}/${topicId}`);
      return;
    }
    navigate("/practice");
  };

  if (state.loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const {
    metrics,
    weeklyAttempts,
    weeklyActivity,
    weeklySummary,
    dailyGoal,
    continueLearning,
    recommendedStartTopic,
  } = state.overview;

  // Rank calculation from live DB response (never fake Rank 1)
  const effectiveRank =
    state.rankInfo !== null ? state.rankInfo.rank : metrics.rank;
  const effectiveRanked =
    state.rankInfo !== null ? Boolean(state.rankInfo.ranked) : metrics.ranked;
  const effectiveTotalRanked =
    state.rankInfo?.totalRankedUsers ?? metrics.totalRankedUsers;
  const effectivePercentile =
    state.rankInfo?.percentile ?? metrics.percentile;

  // Historical indicator strings
  const accuracyIndicator =
    metrics.accuracyDelta !== null && metrics.accuracyDelta !== undefined
      ? `${metrics.accuracyDelta > 0 ? "+" : ""}${metrics.accuracyDelta}% vs last week`
      : metrics.totalAttempts > 0
      ? `${metrics.totalAttempts} total attempts`
      : "No attempts yet";

  const accuracyTone =
    metrics.accuracyDelta > 0
      ? "success"
      : metrics.accuracyDelta < 0
      ? "warning"
      : "neutral";

  const solvedIndicator =
    metrics.solvedThisWeek > 0
      ? `+${metrics.solvedThisWeek} unique this week`
      : metrics.solved > 0
      ? "Across aptitude topics"
      : "Solve your first question";

  const solvedTone = metrics.solvedThisWeek > 0 ? "success" : "neutral";

  const readinessTone =
    metrics.readiness >= 70
      ? "success"
      : metrics.totalAttempts > 0
      ? "info"
      : "neutral";

  const rankDisplay =
    effectiveRanked && effectiveRank !== null
      ? `#${effectiveRank}`
      : "Not Ranked Yet";

  const rankIndicator =
    effectiveRanked && effectiveRank !== null
      ? effectivePercentile !== null
        ? `Top ${Math.max(1, 100 - effectivePercentile)}% (${effectiveTotalRanked} learners)`
        : `Out of ${effectiveTotalRanked} active learners`
      : "Solve a practice set to rank";

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden">
      <Navbar />

      <main className="pt-8 pb-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto space-y-8 md:space-y-10">
          {/* ── Header (Untouched Welcome Section) ── */}
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div className="space-y-1">
              <Motion.h1
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-4xl lg:text-5xl font-heading font-black tracking-tighter leading-tight"
              >
                Welcome back,{" "}
                <span className="text-primary italic">{user?.name}</span>
              </Motion.h1>
              <Motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-foreground/40 text-sm font-medium"
              >
                {metrics.readiness > 70
                  ? "You're in the elite zone. Keep the momentum for the next mock."
                  : "Focus on your weak areas today to boost your readiness index."}
              </Motion.p>
            </div>

            {/* Quick action chips */}
            <Motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="flex items-center gap-2 shrink-0"
            >

            </Motion.div>
          </header>

          {/* 2. Statistics Cards */}
          <section aria-label="Performance Statistics">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                idKey="accuracy"
                label="Accuracy"
                value={`${metrics.accuracy}%`}
                indicator={accuracyIndicator}
                indicatorTone={accuracyTone}
                valueClassName="text-3xl text-foreground"
              />
              <MetricCard
                idKey="solved"
                label="Questions Solved"
                value={metrics.solved}
                indicator={solvedIndicator}
                indicatorTone={solvedTone}
                valueClassName="text-3xl text-foreground"
              />
              <MetricCard
                idKey="readiness"
                label="Readiness Score"
                value={`${metrics.readiness}%`}
                indicator={getReadinessLabel(
                  metrics.readiness,
                  metrics.totalAttempts
                )}
                indicatorTone={readinessTone}
                valueClassName="text-3xl text-card-title"
              />
              <MetricCard
                idKey="rank"
                label="Rank"
                value={rankDisplay}
                indicator={rankIndicator}
                indicatorTone={effectiveRanked ? "info" : "neutral"}
                valueClassName={
                  effectiveRanked
                    ? "text-3xl text-foreground"
                    : "text-xl sm:text-2xl text-secondary-text"
                }
              />
            </div>
          </section>

          {/* 3. Continue Learning + Daily Learning Goal */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-6">
              <ContinueLearningCard
                continueLearning={continueLearning}
                recommendedStartTopic={recommendedStartTopic}
                onNavigateTopic={handleNavigateTopic}
              />
            </div>
            <div className="lg:col-span-6">
              <DailyLearningGoalCard
                dailyGoal={dailyGoal}
                onSaveTarget={handleSaveDailyGoal}
              />
            </div>
          </section>

          {/* 4. Practice Momentum + Weekly Performance */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7">
              <ConsistencyMiniChart
                dailyCounts={weeklyAttempts}
                weeklyActivity={weeklyActivity}
                weeklySummary={weeklySummary}
              />
            </div>
            <div className="lg:col-span-5">
              <WeeklyPerformanceCard weeklySummary={weeklySummary} />
            </div>
          </section>

          {/* 5. Pilot Insight */}
          <section>
            <PilotInsightCard
              headline={state.insightHeadline}
              recommendations={state.recommendations}
              onAction={(route) => navigate(route)}
            />
          </section>

          {/* 6. Recently Practiced */}
          <section>
            <SectionHeader
              title="Recently Practiced"
              action={
                <Link
                  to="/practice"
                  className="text-xs font-semibold text-card-title hover:underline inline-flex items-center gap-1"
                >
                  <span>Browse All Topics</span>
                  <ArrowRight size={13} />
                </Link>
              }
            />

            {state.recent.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.recent.map((topic) => (
                  <CompactRecentTopicCard
                    key={topic.id}
                    topic={topic}
                    onContinue={handleNavigateTopic}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-card p-8 border border-dashed border-border rounded-2xl shadow-none text-center space-y-3">
                <p className="text-sm text-secondary-text">
                  No recent practice activity yet. Solve a topic set to track
                  your recent progress here.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/practice")}
                  className="btn-primary !px-5 !py-2.5 !rounded-xl text-xs font-semibold inline-flex items-center gap-2 mx-auto cursor-pointer"
                >
                  <span>Start Practicing</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </section>

          {/* 7. Weak Topics */}
          <section>
            <SectionHeader title="Weak Topics" />

            {state.weak.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.weak.map((topic) => (
                  <WeakTopicCard
                    key={topic.id}
                    topic={topic}
                    onPracticeAgain={handleNavigateTopic}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-card p-6 border border-border rounded-2xl shadow-none flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-[#22C55E] shrink-0">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      No weak topics detected — great work!
                    </p>
                    <p className="text-xs text-module-label">
                      Topics with lower accuracy after 10+ attempts will be
                      highlighted here for focused revision.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/syllabus")}
                  className="px-4 py-2 rounded-xl bg-background border border-border text-xs font-semibold text-card-title hover:border-primary/50 transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  Review Syllabus
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
