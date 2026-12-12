export const mapDashboardData = (data) => {
  const defaultWeekDays = [
    { day: "Mon", label: "Monday", date: "", attempts: 0, correct: 0 },
    { day: "Tue", label: "Tuesday", date: "", attempts: 0, correct: 0 },
    { day: "Wed", label: "Wednesday", date: "", attempts: 0, correct: 0 },
    { day: "Thu", label: "Thursday", date: "", attempts: 0, correct: 0 },
    { day: "Fri", label: "Friday", date: "", attempts: 0, correct: 0 },
    { day: "Sat", label: "Saturday", date: "", attempts: 0, correct: 0 },
    { day: "Sun", label: "Sunday", date: "", attempts: 0, correct: 0 },
  ];

  if (!data || typeof data !== "object") {
    return {
      metrics: {
        accuracy: 0,
        solved: 0,
        totalAttempts: 0,
        readiness: 0,
        rank: null,
        totalRankedUsers: 0,
        percentile: null,
        ranked: false,
        accuracyDelta: null,
        solvedThisWeek: 0,
      },
      sections: [],
      weeklyAttempts: [0, 0, 0, 0, 0, 0, 0],
      weeklyActivity: defaultWeekDays,
      weeklySummary: {
        totalQuestions: 0,
        uniqueSolvedThisWeek: 0,
        dailyAverage: 0,
        mostProductiveDay: null,
        averageAccuracy: 0,
        totalPracticeTimeSeconds: 0,
        previousWeek: {
          totalQuestions: 0,
          averageAccuracy: 0,
          totalPracticeTimeSeconds: 0,
        },
        improvement: {
          hasPreviousWeekData: false,
          questionsDelta: null,
          accuracyDelta: null,
        },
      },
      dailyGoal: {
        target: 20,
        completedToday: 0,
        remaining: 20,
        progressPercent: 0,
      },
      continueLearning: null,
      recommendedStartTopic: null,
      streak: 0,
    };
  }

  return {
    metrics: {
      accuracy: Number(data?.metrics?.accuracy ?? 0),
      solved: Number(data?.metrics?.solved ?? 0),
      totalAttempts: Number(data?.metrics?.totalAttempts ?? 0),
      readiness: Number(data?.metrics?.readiness ?? 0),
      rank: data?.metrics?.rank ?? null,
      totalRankedUsers: Number(data?.metrics?.totalRankedUsers ?? 0),
      percentile: data?.metrics?.percentile ?? null,
      ranked: Boolean(data?.metrics?.ranked),
      accuracyDelta: data?.metrics?.accuracyDelta ?? null,
      solvedThisWeek: Number(data?.metrics?.solvedThisWeek ?? 0),
    },
    sections: Array.isArray(data?.sections)
      ? data.sections.map((sec, idx) => ({
          id: sec?.id ?? idx,
          title: sec?.title ?? "Aptitude Section",
          status: sec?.status ?? "Not Started",
          easy: Number(sec?.easy ?? 0),
          med: Number(sec?.med ?? 0),
          hard: Number(sec?.hard ?? 0),
          overall: Number(sec?.overall ?? 0),
          attempts: Number(sec?.attempts ?? 0),
        }))
      : [],
    weeklyAttempts:
      Array.isArray(data?.weeklyAttempts) && data.weeklyAttempts.length === 7
        ? data.weeklyAttempts.map((n) => Number(n ?? 0))
        : [0, 0, 0, 0, 0, 0, 0],
    weeklyActivity:
      Array.isArray(data?.weeklyActivity) && data.weeklyActivity.length === 7
        ? data.weeklyActivity
        : defaultWeekDays,
    weeklySummary: {
      totalQuestions: Number(data?.weeklySummary?.totalQuestions ?? 0),
      uniqueSolvedThisWeek: Number(data?.weeklySummary?.uniqueSolvedThisWeek ?? 0),
      dailyAverage: Number(data?.weeklySummary?.dailyAverage ?? 0),
      mostProductiveDay: data?.weeklySummary?.mostProductiveDay ?? null,
      averageAccuracy: Number(data?.weeklySummary?.averageAccuracy ?? 0),
      totalPracticeTimeSeconds: Number(
        data?.weeklySummary?.totalPracticeTimeSeconds ?? 0
      ),
      previousWeek: {
        totalQuestions: Number(
          data?.weeklySummary?.previousWeek?.totalQuestions ?? 0
        ),
        averageAccuracy: Number(
          data?.weeklySummary?.previousWeek?.averageAccuracy ?? 0
        ),
        totalPracticeTimeSeconds: Number(
          data?.weeklySummary?.previousWeek?.totalPracticeTimeSeconds ?? 0
        ),
      },
      improvement: {
        hasPreviousWeekData: Boolean(
          data?.weeklySummary?.improvement?.hasPreviousWeekData
        ),
        questionsDelta: data?.weeklySummary?.improvement?.questionsDelta ?? null,
        accuracyDelta: data?.weeklySummary?.improvement?.accuracyDelta ?? null,
      },
    },
    dailyGoal: {
      target: Number(data?.dailyGoal?.target ?? 20),
      completedToday: Number(data?.dailyGoal?.completedToday ?? 0),
      remaining: Number(data?.dailyGoal?.remaining ?? 20),
      progressPercent: Number(data?.dailyGoal?.progressPercent ?? 0),
    },
    continueLearning: data?.continueLearning || null,
    recommendedStartTopic: data?.recommendedStartTopic || null,
    streak: Number(data?.streak ?? 0),
  };
};
