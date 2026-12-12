const mongoose = require("mongoose");
const Attempt = require("../models/attempt.model");
const Topic = require("../models/topic.model");
const Section = require("../models/section.model");
const Question = require("../models/question.model");
const User = require("../models/user.model");

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

const getISTDateString = (date) => {
  return new Date(date.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
};

const getISTBoundaries = (now = new Date()) => {
  const istShifted = new Date(now.getTime() + IST_OFFSET_MS);
  const year = istShifted.getUTCFullYear();
  const month = istShifted.getUTCMonth();
  const dayOfMonth = istShifted.getUTCDate();
  const dayOfWeek = istShifted.getUTCDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const diffFromMonday = (dayOfWeek + 6) % 7;

  const todayStartUTC = new Date(
    Date.UTC(year, month, dayOfMonth, 0, 0, 0, 0) - IST_OFFSET_MS
  );
  const todayEndUTC = new Date(todayStartUTC.getTime() + 86400000 - 1);

  const thisWeekMondayUTC = new Date(
    Date.UTC(year, month, dayOfMonth - diffFromMonday, 0, 0, 0, 0) - IST_OFFSET_MS
  );
  const thisWeekSundayEndUTC = new Date(
    thisWeekMondayUTC.getTime() + 7 * 86400000 - 1
  );
  const prevWeekMondayUTC = new Date(
    thisWeekMondayUTC.getTime() - 7 * 86400000
  );

  const WEEKDAY_META = [
    { short: "Mon", full: "Monday" },
    { short: "Tue", full: "Tuesday" },
    { short: "Wed", full: "Wednesday" },
    { short: "Thu", full: "Thursday" },
    { short: "Fri", full: "Friday" },
    { short: "Sat", full: "Saturday" },
    { short: "Sun", full: "Sunday" },
  ];

  const weekDays = WEEKDAY_META.map((meta, idx) => {
    const dayDateIST = new Date(
      thisWeekMondayUTC.getTime() + IST_OFFSET_MS + idx * 86400000
    )
      .toISOString()
      .slice(0, 10);
    return {
      day: meta.short,
      label: meta.full,
      date: dayDateIST,
    };
  });

  return {
    todayStartUTC,
    todayEndUTC,
    thisWeekMondayUTC,
    thisWeekSundayEndUTC,
    prevWeekMondayUTC,
    weekDays,
  };
};

const computeStreakFromDates = (dateStringsDesc = []) => {
  const dateSet = new Set(dateStringsDesc);
  if (dateSet.size === 0) return 0;

  let streak = 0;
  const current = new Date();
  const todayKey = getISTDateString(current);
  if (!dateSet.has(todayKey)) {
    current.setTime(current.getTime() - 86400000);
  }
  while (true) {
    const key = getISTDateString(current);
    if (dateSet.has(key)) {
      streak++;
      current.setTime(current.getTime() - 86400000);
    } else {
      break;
    }
  }
  return streak;
};

const computeUserRanking = async (userIdObj, myTotalAttempts, myReadiness) => {
  const leaderboardAgg = await Attempt.aggregate([
    {
      $group: {
        _id: { userId: "$userId", difficulty: "$difficulty" },
        total: { $sum: 1 },
        correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
      },
    },
    {
      $group: {
        _id: "$_id.userId",
        stats: {
          $push: {
            difficulty: "$_id.difficulty",
            total: "$total",
            correct: "$correct",
          },
        },
      },
    },
    {
      $addFields: {
        totalAttempts: { $sum: "$stats.total" },
        totalCorrect: { $sum: "$stats.correct" },
        hardStat: {
          $first: {
            $filter: {
              input: "$stats",
              cond: { $eq: ["$$this.difficulty", "hard"] },
            },
          },
        },
      },
    },
    { $match: { totalAttempts: { $gt: 0 } } },
    {
      $addFields: {
        accuracy: {
          $multiply: [{ $divide: ["$totalCorrect", "$totalAttempts"] }, 100],
        },
        hardMastery: {
          $cond: [
            { $gt: ["$hardStat.total", 0] },
            { $multiply: [{ $divide: ["$hardStat.correct", "$hardStat.total"] }, 100] },
            0,
          ],
        },
      },
    },
    {
      $addFields: {
        readiness: {
          $min: [
            100,
            {
              $round: [
                {
                  $add: [
                    { $multiply: ["$accuracy", 0.5] },
                    { $multiply: ["$hardMastery", 0.5] },
                  ],
                },
                0,
              ],
            },
          ],
        },
      },
    },
    {
      $project: {
        userId: "$_id",
        totalAttempts: 1,
        readiness: 1,
      },
    },
  ]);

  const totalRankedUsers = leaderboardAgg.length;
  if (myTotalAttempts === 0 || totalRankedUsers === 0) {
    return {
      rank: null,
      totalRankedUsers,
      readiness: 0,
      ranked: false,
      percentile: null,
    };
  }

  const higherCount = leaderboardAgg.filter(
    (entry) =>
      entry.userId.toString() !== userIdObj.toString() &&
      (entry.readiness > myReadiness ||
        (entry.readiness === myReadiness && entry.totalAttempts > myTotalAttempts))
  ).length;

  const rank = higherCount + 1;
  const percentile =
    totalRankedUsers > 1
      ? Math.max(1, Math.round(((totalRankedUsers - rank) / totalRankedUsers) * 100))
      : null;

  return {
    rank,
    totalRankedUsers,
    readiness: myReadiness,
    ranked: true,
    percentile,
  };
};

// ============================================
// 1. PROFILE DASHBOARD
// ============================================
exports.getProfileDashboard = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const attemptsAgg = await Attempt.aggregate([
      { $match: { userId } },
      {
        $facet: {
          globalStats: [
            {
              $group: {
                _id: null,
                totalAttempts: { $sum: 1 },
                totalCorrect: { $sum: { $cond: ["$isCorrect", 1, 0] } },
                uniqueQuestions: { $addToSet: "$questionId" },
              },
            },
            {
              $project: {
                totalAttempts: 1,
                totalCorrect: 1,
                totalUniqueSolved: { $size: "$uniqueQuestions" },
              },
            },
          ],

          sectionOverview: [
            {
              $lookup: {
                from: "topics",
                localField: "topicId",
                foreignField: "_id",
                as: "topic",
              },
            },
            { $unwind: "$topic" },
            {
              $lookup: {
                from: "sections",
                localField: "topic.sectionId",
                foreignField: "_id",
                as: "section",
              },
            },
            { $unwind: "$section" },
            {
              $group: {
                _id: "$section.name",
                uniqueQuestions: { $addToSet: "$questionId" },
                total: { $sum: 1 },
                correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
              },
            },
            {
              $project: {
                _id: 1,
                totalSolved: { $size: "$uniqueQuestions" },
                total: 1,
                correct: 1,
              },
            },
          ],

          difficultyProgress: [
            {
              $group: {
                _id: "$difficulty",
                total: { $sum: 1 },
                correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
                uniqueSolved: { $addToSet: "$questionId" },
              },
            },
            {
              $project: {
                difficulty: "$_id",
                solved: { $size: "$uniqueSolved" },
                mastery: {
                  $cond: [
                    { $eq: ["$total", 0] },
                    0,
                    { $multiply: [{ $divide: ["$correct", "$total"] }, 100] },
                  ],
                },
              },
            },
          ],

          heatmap: [
            {
              $match: {
                createdAt: {
                  $gte: new Date(new Date().setDate(new Date().getDate() - 365)),
                },
              },
            },
            {
              $group: {
                _id: {
                  $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "Asia/Kolkata" },
                },
                count: { $sum: 1 },
              },
            },
            { $sort: { _id: 1 } },
          ],

          streakData: [
            {
              $group: {
                _id: {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: "$createdAt",
                    timezone: "Asia/Kolkata",
                  },
                },
              },
            },
            { $sort: { _id: 1 } },
          ],
        },
      },
    ]);

    const topicAgg = await Topic.aggregate([
      {
        $lookup: {
          from: "questions",
          localField: "_id",
          foreignField: "topicId",
          as: "questions",
        },
      },
      {
        $lookup: {
          from: "attempts",
          let: { topicId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$topicId", "$$topicId"] },
                    { $eq: ["$userId", userId] },
                  ],
                },
              },
            },
            {
              $group: { _id: "$questionId" },
            },
          ],
          as: "uniqueAttempts",
        },
      },
      {
        $addFields: {
          totalQuestions: { $size: "$questions" },
          solved: { $size: "$uniqueAttempts" },
        },
      },
      {
        $project: {
          topicName: "$name",
          totalQuestions: 1,
          solved: 1,
          progressPercent: {
            $cond: [
              { $eq: ["$totalQuestions", 0] },
              0,
              { $multiply: [{ $divide: ["$solved", "$totalQuestions"] }, 100] },
            ],
          },
        },
      },
    ]);

    const data = attemptsAgg[0] || {};

    const totalAttempts = data.globalStats?.[0]?.totalAttempts || 0;
    const totalCorrect = data.globalStats?.[0]?.totalCorrect || 0;
    const totalUniqueSolved = data.globalStats?.[0]?.totalUniqueSolved || 0;

    const globalAccuracy = totalAttempts
      ? Number(((totalCorrect / totalAttempts) * 100).toFixed(2))
      : 0;

    const sectionOverview = (data.sectionOverview || []).map((s) => ({
      section: s._id,
      totalSolved: s.totalSolved,
      accuracy: s.total
        ? Number(((s.correct / s.total) * 100).toFixed(2))
        : 0,
    }));

    const difficultyProgress = (data.difficultyProgress || []).map((d) => ({
      difficulty: d.difficulty,
      solved: d.solved || 0,
      mastery: Number(d.mastery.toFixed(2)),
    }));

    ["easy", "medium", "hard"].forEach((level) => {
      if (!difficultyProgress.find((d) => d.difficulty === level)) {
        difficultyProgress.push({ difficulty: level, solved: 0, mastery: 0 });
      }
    });

    // Build a convenient lookup: { easy: N, medium: N, hard: N }
    const solvedByDifficulty = {};
    difficultyProgress.forEach((d) => {
      solvedByDifficulty[d.difficulty] = d.solved;
    });

    const heatmap = (data.heatmap || []).map((d) => ({
      date: d._id,
      solved: d.count,
    }));

    const topicProgress = topicAgg.map((t) => ({
      topicName: t.topicName,
      solved: t.solved,
      totalQuestions: t.totalQuestions,
      progressPercent: Number(t.progressPercent.toFixed(2)),
    }));

    let streak = 0;
    const dateSet = new Set((data.streakData || []).map((d) => d._id));
    const todayStr = getISTDateString(new Date());

    let currentDate = new Date();
    if (!dateSet.has(todayStr)) currentDate.setDate(currentDate.getDate() - 1);

    while (true) {
      const dateStr = getISTDateString(currentDate);
      if (dateSet.has(dateStr)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else break;
    }

    return res.json({
      totalAttempts,
      totalUniqueSolved,
      globalAccuracy,
      sectionOverview,
      topicProgress,
      difficultyProgress,
      solvedByDifficulty,
      heatmap,
      streak,
    });
  } catch (error) {
    console.error("Profile Dashboard Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
// ============================================
// 2. DASHBOARD OVERVIEW (CONSISTENT & ENRICHED)
// ============================================
exports.getDashboardOverview = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const {
      todayStartUTC,
      todayEndUTC,
      thisWeekMondayUTC,
      thisWeekSundayEndUTC,
      prevWeekMondayUTC,
      weekDays,
    } = getISTBoundaries();

    const [userDoc, dashboardFacet, allSections, sectionAgg] = await Promise.all([
      User.findById(userId).select("dailyGoal name").lean(),

      Attempt.aggregate([
        { $match: { userId } },
        {
          $facet: {
            globalStats: [
              {
                $group: {
                  _id: null,
                  totalAttempts: { $sum: 1 },
                  totalCorrect: { $sum: { $cond: ["$isCorrect", 1, 0] } },
                  uniqueQuestions: { $addToSet: "$questionId" },
                },
              },
              {
                $project: {
                  totalAttempts: 1,
                  totalCorrect: 1,
                  totalUniqueSolved: { $size: "$uniqueQuestions" },
                },
              },
            ],
            difficultyStats: [
              {
                $group: {
                  _id: "$difficulty",
                  total: { $sum: 1 },
                  correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
                },
              },
            ],
            todayStats: [
              {
                $match: {
                  createdAt: { $gte: todayStartUTC, $lte: todayEndUTC },
                },
              },
              { $count: "count" },
            ],
            thisWeekDaily: [
              {
                $match: {
                  createdAt: {
                    $gte: thisWeekMondayUTC,
                    $lte: thisWeekSundayEndUTC,
                  },
                },
              },
              {
                $group: {
                  _id: {
                    $dateToString: {
                      format: "%Y-%m-%d",
                      date: "$createdAt",
                      timezone: "Asia/Kolkata",
                    },
                  },
                  attempts: { $sum: 1 },
                  correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
                  timeTaken: { $sum: { $ifNull: ["$timeTaken", 0] } },
                  uniqueQuestions: { $addToSet: "$questionId" },
                },
              },
            ],
            prevWeekStats: [
              {
                $match: {
                  createdAt: {
                    $gte: prevWeekMondayUTC,
                    $lt: thisWeekMondayUTC,
                  },
                },
              },
              {
                $group: {
                  _id: null,
                  attempts: { $sum: 1 },
                  correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
                  timeTaken: { $sum: { $ifNull: ["$timeTaken", 0] } },
                  uniqueQuestions: { $addToSet: "$questionId" },
                },
              },
            ],
            lastPracticedTopic: [
              { $sort: { createdAt: -1 } },
              {
                $group: {
                  _id: "$topicId",
                  lastPracticed: { $first: "$createdAt" },
                  attempts: { $sum: 1 },
                  correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
                  uniqueQuestions: { $addToSet: "$questionId" },
                },
              },
              { $sort: { lastPracticed: -1 } },
              { $limit: 1 },
            ],
            streakDates: [
              {
                $group: {
                  _id: {
                    $dateToString: {
                      format: "%Y-%m-%d",
                      date: "$createdAt",
                      timezone: "Asia/Kolkata",
                    },
                  },
                },
              },
            ],
          },
        },
      ]),

      Section.find().select("_id name order").sort({ order: 1 }).lean(),

      Attempt.aggregate([
        { $match: { userId } },
        {
          $lookup: {
            from: "topics",
            localField: "topicId",
            foreignField: "_id",
            as: "topic",
          },
        },
        { $unwind: "$topic" },
        {
          $lookup: {
            from: "sections",
            localField: "topic.sectionId",
            foreignField: "_id",
            as: "section",
          },
        },
        { $unwind: "$section" },
        {
          $group: {
            _id: {
              section: "$section.name",
              difficulty: "$difficulty",
            },
            total: { $sum: 1 },
            correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
          },
        },
      ]),
    ]);

    const facet = dashboardFacet[0] || {};
    const gStats = facet.globalStats?.[0] || {};
    const totalAttempts = gStats.totalAttempts || 0;
    const totalCorrect = gStats.totalCorrect || 0;
    const totalUniqueSolved = gStats.totalUniqueSolved || 0;

    const accuracy = totalAttempts
      ? Number(((totalCorrect / totalAttempts) * 100).toFixed(1))
      : 0;

    const diffMap = {};
    (facet.difficultyStats || []).forEach((d) => {
      diffMap[d._id] = d.total ? (d.correct / d.total) * 100 : 0;
    });
    const hardMastery = diffMap.hard || 0;
    const readiness = totalAttempts
      ? Math.min(100, Math.round(accuracy * 0.5 + hardMastery * 0.5))
      : 0;

    // Ranking (real DB comparison; null when user has no attempts)
    const ranking = await computeUserRanking(userId, totalAttempts, readiness);

    // Section analytics
    const sectionMap = {};
    allSections.forEach((s) => {
      sectionMap[s.name] = {
        title: s.name,
        easy: 0,
        medium: 0,
        hard: 0,
        attempts: 0,
        correct: 0,
      };
    });

    sectionAgg.forEach((row) => {
      const name = row._id.section;
      const diff = row._id.difficulty;
      if (!sectionMap[name]) return;
      const mastery = row.total ? (row.correct / row.total) * 100 : 0;
      sectionMap[name][diff] = Number(mastery.toFixed(0));
      sectionMap[name].attempts += row.total;
      sectionMap[name].correct += row.correct;
    });

    const sectionCards = Object.values(sectionMap).map((sec) => {
      const overall = sec.attempts
        ? Number(((sec.correct / sec.attempts) * 100).toFixed(0))
        : 0;
      let status = "Not Started";
      if (overall >= 80) status = "Mastered";
      else if (overall > 0) status = "In Progress";

      return {
        title: sec.title,
        status,
        easy: sec.easy,
        med: sec.medium,
        hard: sec.hard,
        overall,
        attempts: sec.attempts,
      };
    });

    // Weekly Mon -> Sun Activity
    const dailyLookup = new Map(
      (facet.thisWeekDaily || []).map((d) => [d._id, d])
    );

    let weekAttempts = 0;
    let weekCorrect = 0;
    let weekTimeSeconds = 0;
    const weekUniqueSet = new Set();

    const weeklyActivity = weekDays.map((wd) => {
      const rec = dailyLookup.get(wd.date);
      const count = rec?.attempts || 0;
      const correct = rec?.correct || 0;
      weekAttempts += count;
      weekCorrect += correct;
      weekTimeSeconds += rec?.timeTaken || 0;
      (rec?.uniqueQuestions || []).forEach((qid) =>
        weekUniqueSet.add(qid.toString())
      );

      return {
        day: wd.day,
        label: wd.label,
        date: wd.date,
        attempts: count,
        correct,
      };
    });

    const weeklyAttempts = weeklyActivity.map((d) => d.attempts);
    const weeklyDailyAverage = Number((weekAttempts / 7).toFixed(1));
    const thisWeekAccuracy = weekAttempts
      ? Number(((weekCorrect / weekAttempts) * 100).toFixed(1))
      : 0;

    let mostProductiveDay = null;
    for (const item of weeklyActivity) {
      if (
        item.attempts > 0 &&
        (!mostProductiveDay || item.attempts > mostProductiveDay.attempts)
      ) {
        mostProductiveDay = {
          day: item.label,
          shortDay: item.day,
          attempts: item.attempts,
        };
      }
    }

    const prevStat = facet.prevWeekStats?.[0] || null;
    const prevAttempts = prevStat?.attempts || 0;
    const prevCorrect = prevStat?.correct || 0;
    const prevTimeSeconds = prevStat?.timeTaken || 0;
    const prevAccuracy = prevAttempts
      ? Number(((prevCorrect / prevAttempts) * 100).toFixed(1))
      : 0;

    const hasPreviousWeekData = prevAttempts > 0;
    const questionsDelta = hasPreviousWeekData
      ? weekAttempts - prevAttempts
      : null;
    const accuracyDelta =
      hasPreviousWeekData && weekAttempts > 0
        ? Number((thisWeekAccuracy - prevAccuracy).toFixed(1))
        : null;

    // Daily Learning Goal
    const target = userDoc?.dailyGoal || 20;
    const completedToday = facet.todayStats?.[0]?.count || 0;
    const remaining = Math.max(0, target - completedToday);
    const progressPercent = target
      ? Math.min(100, Math.round((completedToday / target) * 100))
      : 0;

    // Continue Learning / Starter Topic
    let continueLearning = null;
    let recommendedStartTopic = null;

    const lastTopicEntry = facet.lastPracticedTopic?.[0];
    if (lastTopicEntry) {
      const topicDoc = await Topic.findById(lastTopicEntry._id).lean();
      if (topicDoc) {
        const [secDoc, totalTopicQuestions] = await Promise.all([
          Section.findById(topicDoc.sectionId).select("name").lean(),
          Question.countDocuments({ topicId: topicDoc._id }),
        ]);
        const solvedQuestions = lastTopicEntry.uniqueQuestions?.length || 0;
        const topicProgressPct = totalTopicQuestions
          ? Math.min(
              100,
              Math.round((solvedQuestions / totalTopicQuestions) * 100)
            )
          : 0;
        const topicAccuracy = lastTopicEntry.attempts
          ? Math.round((lastTopicEntry.correct / lastTopicEntry.attempts) * 100)
          : 0;

        continueLearning = {
          topicId: topicDoc._id,
          sectionId: topicDoc.sectionId,
          topicName: topicDoc.name,
          sectionName: secDoc?.name || "Aptitude",
          lastPracticed: lastTopicEntry.lastPracticed,
          attempts: lastTopicEntry.attempts,
          solvedQuestions,
          totalTopicQuestions,
          progressPercent: topicProgressPct,
          accuracy: topicAccuracy,
        };
      }
    }

    if (!continueLearning) {
      const firstSection = allSections[0];
      const firstTopic = firstSection
        ? await Topic.findOne({ sectionId: firstSection._id })
            .sort({ order: 1 })
            .lean()
        : await Topic.findOne().sort({ order: 1 }).lean();

      if (firstTopic) {
        const secDoc =
          firstSection ||
          (await Section.findById(firstTopic.sectionId).select("name").lean());
        const totalTopicQuestions = await Question.countDocuments({
          topicId: firstTopic._id,
        });
        recommendedStartTopic = {
          topicId: firstTopic._id,
          sectionId: firstTopic.sectionId,
          topicName: firstTopic.name,
          sectionName: secDoc?.name || "Quantitative Aptitude",
          totalTopicQuestions,
        };
      }
    }

    const streak = computeStreakFromDates(
      (facet.streakDates || []).map((d) => d._id)
    );

    return res.json({
      metrics: {
        accuracy,
        solved: totalUniqueSolved,
        totalAttempts,
        readiness,
        rank: ranking.rank,
        totalRankedUsers: ranking.totalRankedUsers,
        percentile: ranking.percentile,
        ranked: ranking.ranked,
        accuracyDelta,
        solvedThisWeek: weekUniqueSet.size,
      },
      sections: sectionCards,
      weeklyAttempts,
      weeklyActivity,
      weeklySummary: {
        totalQuestions: weekAttempts,
        uniqueSolvedThisWeek: weekUniqueSet.size,
        dailyAverage: weeklyDailyAverage,
        mostProductiveDay,
        averageAccuracy: thisWeekAccuracy,
        totalPracticeTimeSeconds: weekTimeSeconds,
        previousWeek: {
          totalQuestions: prevAttempts,
          averageAccuracy: prevAccuracy,
          totalPracticeTimeSeconds: prevTimeSeconds,
        },
        improvement: {
          hasPreviousWeekData,
          questionsDelta,
          accuracyDelta,
        },
      },
      dailyGoal: {
        target,
        completedToday,
        remaining,
        progressPercent,
      },
      continueLearning,
      recommendedStartTopic,
      streak,
    });
  } catch (err) {
    console.error("Dashboard Overview Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================
// 2B. UPDATE DAILY LEARNING GOAL
// ============================================
exports.updateDailyGoal = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const parsedTarget = Number(req.body?.target);

    if (!Number.isInteger(parsedTarget) || parsedTarget < 5 || parsedTarget > 200) {
      return res.status(400).json({
        message: "Daily goal target must be an integer between 5 and 200.",
      });
    }

    const { todayStartUTC, todayEndUTC } = getISTBoundaries();

    const [updatedUser, completedToday] = await Promise.all([
      User.findByIdAndUpdate(
        userId,
        { dailyGoal: parsedTarget },
        { returnDocument: "after", select: "dailyGoal" }
      ).lean(),
      Attempt.countDocuments({
        userId,
        createdAt: { $gte: todayStartUTC, $lte: todayEndUTC },
      }),
    ]);

    const target = updatedUser?.dailyGoal || parsedTarget;
    const remaining = Math.max(0, target - completedToday);
    const progressPercent = target
      ? Math.min(100, Math.round((completedToday / target) * 100))
      : 0;

    return res.json({
      dailyGoal: {
        target,
        completedToday,
        remaining,
        progressPercent,
      },
    });
  } catch (err) {
    console.error("UpdateDailyGoal Error:", err);
    return res.status(500).json({ message: "Failed to update daily goal" });
  }
};


// ============================================
// 3. RECENT TOPICS
// ============================================
exports.getRecentTopics = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const recent = await Attempt.aggregate([
      { $match: { userId } },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id:          "$topicId",
          lastPracticed: { $first: "$createdAt" },
          attempts:     { $sum: 1 },
          correct:      { $sum: { $cond: ["$isCorrect", 1, 0] } },
          easyTotal:    { $sum: { $cond: [{ $eq: ["$difficulty", "easy"]   }, 1, 0] } },
          easyCorrect:  { $sum: { $cond: [{ $and: [{ $eq: ["$difficulty", "easy"]   }, "$isCorrect"] }, 1, 0] } },
          medTotal:     { $sum: { $cond: [{ $eq: ["$difficulty", "medium"] }, 1, 0] } },
          medCorrect:   { $sum: { $cond: [{ $and: [{ $eq: ["$difficulty", "medium"] }, "$isCorrect"] }, 1, 0] } },
          hardTotal:    { $sum: { $cond: [{ $eq: ["$difficulty", "hard"]   }, 1, 0] } },
          hardCorrect:  { $sum: { $cond: [{ $and: [{ $eq: ["$difficulty", "hard"]   }, "$isCorrect"] }, 1, 0] } },
        },
      },
      {
        $addFields: {
          accuracy: { $cond: [{ $eq: ["$attempts", 0] }, 0, { $multiply: [{ $divide: ["$correct",      "$attempts"]  }, 100] }] },
          easyPct:  { $cond: [{ $eq: ["$easyTotal", 0] }, 0, { $multiply: [{ $divide: ["$easyCorrect", "$easyTotal"] }, 100] }] },
          medPct:   { $cond: [{ $eq: ["$medTotal",  0] }, 0, { $multiply: [{ $divide: ["$medCorrect",  "$medTotal"]  }, 100] }] },
          hardPct:  { $cond: [{ $eq: ["$hardTotal", 0] }, 0, { $multiply: [{ $divide: ["$hardCorrect", "$hardTotal"] }, 100] }] },
        },
      },
      {
        $lookup: {
          from: "topics", localField: "_id", foreignField: "_id", as: "topic",
        },
      },
      { $unwind: "$topic" },
      {
        $lookup: {
          from: "sections", localField: "topic.sectionId", foreignField: "_id", as: "section",
        },
      },
      { $unwind: { path: "$section", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id:          0,
          topicId:      "$_id",
          sectionId:    "$topic.sectionId",
          sectionName:  { $ifNull: ["$section.name", "Aptitude"] },
          topicName:    "$topic.name",
          attempts:     1,
          correct:      1,
          lastPracticed: 1,
          overall:      { $round: ["$accuracy", 0] },
          easy:         { $round: ["$easyPct",  0] },
          med:          { $round: ["$medPct",   0] },
          hard:         { $round: ["$hardPct",  0] },
        },
      },
      { $sort:  { lastPracticed: -1 } },
      { $limit: 6 },
    ]);

    return res.json(recent);
  } catch (err) {
    console.error("Recent Topics Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================
// 4. WEAK TOPICS
// ============================================
exports.getWeakTopics = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const weak = await Attempt.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id:         "$topicId",
          attempts:    { $sum: 1 },
          correct:     { $sum: { $cond: ["$isCorrect", 1, 0] } },
          easyTotal:   { $sum: { $cond: [{ $eq: ["$difficulty", "easy"]   }, 1, 0] } },
          easyCorrect: { $sum: { $cond: [{ $and: [{ $eq: ["$difficulty", "easy"]   }, "$isCorrect"] }, 1, 0] } },
          medTotal:    { $sum: { $cond: [{ $eq: ["$difficulty", "medium"] }, 1, 0] } },
          medCorrect:  { $sum: { $cond: [{ $and: [{ $eq: ["$difficulty", "medium"] }, "$isCorrect"] }, 1, 0] } },
          hardTotal:   { $sum: { $cond: [{ $eq: ["$difficulty", "hard"]   }, 1, 0] } },
          hardCorrect: { $sum: { $cond: [{ $and: [{ $eq: ["$difficulty", "hard"]   }, "$isCorrect"] }, 1, 0] } },
        },
      },
      {
        $addFields: {
          progressPercent: { $cond: [{ $eq: ["$attempts",  0] }, 0, { $multiply: [{ $divide: ["$correct",      "$attempts"]  }, 100] }] },
          easyPct:         { $cond: [{ $eq: ["$easyTotal", 0] }, 0, { $multiply: [{ $divide: ["$easyCorrect", "$easyTotal"] }, 100] }] },
          medPct:          { $cond: [{ $eq: ["$medTotal",  0] }, 0, { $multiply: [{ $divide: ["$medCorrect",  "$medTotal"]  }, 100] }] },
          hardPct:         { $cond: [{ $eq: ["$hardTotal", 0] }, 0, { $multiply: [{ $divide: ["$hardCorrect", "$hardTotal"] }, 100] }] },
        },
      },
      { $match: { attempts: { $gte: 10 }, progressPercent: { $lt: 60 } } },
      { $sort:  { progressPercent: 1, attempts: -1 } },
      { $limit: 6 },
      {
        $lookup: {
          from: "topics", localField: "_id", foreignField: "_id", as: "topic",
        },
      },
      { $unwind: "$topic" },
      {
        $lookup: {
          from: "sections", localField: "topic.sectionId", foreignField: "_id", as: "section",
        },
      },
      { $unwind: { path: "$section", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id:       0,
          topicId:   "$_id",
          sectionId: "$topic.sectionId",
          sectionName: { $ifNull: ["$section.name", "Aptitude"] },
          topicName: "$topic.name",
          attempts:  1,
          overall:   { $round: ["$progressPercent", 0] },
          easy:      { $round: ["$easyPct",         0] },
          med:       { $round: ["$medPct",          0] },
          hard:      { $round: ["$hardPct",         0] },
        },
      },
    ]);

    return res.json(weak);
  } catch (err) {
    console.error("Weak Topics Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================
// 5. PRACTICE HOME
// ============================================
exports.getPracticeHome = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const sections = await Section.aggregate([
      {
        $lookup: {
          from: "topics", localField: "_id", foreignField: "sectionId", as: "topics",
        },
      },
      {
        $addFields: {
          topicIds:   "$topics._id",
          topicCount: { $size: "$topics" },
        },
      },
      {
        $lookup: {
          from: "attempts",
          let:  { topicIds: "$topicIds" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$userId",   userId] },
                    { $in: ["$topicId", "$$topicIds"] },
                  ],
                },
              },
            },
            {
              $group: {
                _id:     "$difficulty",
                attempts: { $sum: 1 },
                correct:  { $sum: { $cond: ["$isCorrect", 1, 0] } },
              },
            },
          ],
          as: "difficultyStats",
        },
      },
      {
        $addFields: {
          easy: {
            $ifNull: [{ $let: { vars: { item: { $first: { $filter: { input: "$difficultyStats", cond: { $eq: ["$$this._id", "easy"]   } } } } }, in: "$$item.attempts" } }, 0],
          },
          medium: {
            $ifNull: [{ $let: { vars: { item: { $first: { $filter: { input: "$difficultyStats", cond: { $eq: ["$$this._id", "medium"] } } } } }, in: "$$item.attempts" } }, 0],
          },
          hard: {
            $ifNull: [{ $let: { vars: { item: { $first: { $filter: { input: "$difficultyStats", cond: { $eq: ["$$this._id", "hard"]   } } } } }, in: "$$item.attempts" } }, 0],
          },
          attempts: { $sum: "$difficultyStats.attempts" },
          correct:  { $sum: "$difficultyStats.correct"  },
        },
      },
      {
        $addFields: {
          overall: {
            $cond: [
              { $eq: ["$attempts", 0] },
              0,
              { $round: [{ $multiply: [{ $divide: ["$correct", "$attempts"] }, 100] }, 0] },
            ],
          },
        },
      },
      {
        $project: {
          _id:         0,
          sectionId:   "$_id",
          sectionName: "$name",
          topicCount:  1,
          attempts:    1,
          easy:        1,
          medium:      1,
          hard:        1,
          overall:     1,
        },
      },
      { $sort: { sectionName: 1 } },
    ]);

    res.json({ sections });
  } catch (err) {
    console.error("Practice Home Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ============================================
// 6. SECTION TOPICS
// ============================================
exports.getSectionTopics = async (req, res) => {
  try {
    const userId    = new mongoose.Types.ObjectId(req.user.id);
    const sectionId = new mongoose.Types.ObjectId(req.params.sectionId);
    const sectionDoc = await Section.findById(sectionId).lean();

    if (!sectionDoc) {
      return res.status(404).json({ message: "Section not found" });
    }

    const topics = await Topic.aggregate([
      { $match: { sectionId } },
      {
        $lookup: {
          from: "attempts",
          let:  { topicId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$topicId", "$$topicId"] },
                    { $eq: ["$userId",  userId] },
                  ],
                },
              },
            },
          ],
          as: "attempts",
        },
      },
      {
        $addFields: {
          totalAttempts: { $size: "$attempts" },
          uniqueQuestionIds: {
            $reduce: {
              input:        "$attempts",
              initialValue: [],
              in: {
                $cond: [
                  { $in: ["$$this.questionId", "$$value"] },
                  "$$value",
                  { $concatArrays: ["$$value", ["$$this.questionId"]] },
                ],
              },
            },
          },
          correct: {
            $size: { $filter: { input: "$attempts", as: "a", cond: "$$a.isCorrect" } },
          },
          easyAttempts: {
            $filter: { input: "$attempts", as: "a", cond: { $eq: ["$$a.difficulty", "easy"]   } },
          },
          medAttempts: {
            $filter: { input: "$attempts", as: "a", cond: { $eq: ["$$a.difficulty", "medium"] } },
          },
          hardAttempts: {
            $filter: { input: "$attempts", as: "a", cond: { $eq: ["$$a.difficulty", "hard"]   } },
          },
        },
      },
      {
        $addFields: {
          solved: { $size: "$uniqueQuestionIds" },
          easy: {
            $multiply: [
              { $divide: [{ $size: { $filter: { input: "$easyAttempts", as: "e", cond: "$$e.isCorrect" } } }, { $max: [{ $size: "$easyAttempts" }, 1] }] },
              100,
            ],
          },
          med: {
            $multiply: [
              { $divide: [{ $size: { $filter: { input: "$medAttempts",  as: "m", cond: "$$m.isCorrect" } } }, { $max: [{ $size: "$medAttempts"  }, 1] }] },
              100,
            ],
          },
          hard: {
            $multiply: [
              { $divide: [{ $size: { $filter: { input: "$hardAttempts", as: "h", cond: "$$h.isCorrect" } } }, { $max: [{ $size: "$hardAttempts" }, 1] }] },
              100,
            ],
          },
        },
      },
      {
        $addFields: {
          overall: {
            $cond: [
              { $eq: ["$totalAttempts", 0] },
              0,
              { $multiply: [{ $divide: ["$correct", "$totalAttempts"] }, 100] },
            ],
          },
        },
      },
      {
        $project: {
          topicId:  "$_id",
          topicName: "$name",
          order:    1,
          attempts: "$totalAttempts",
          solved:   1,
          easy:     { $round: ["$easy",    0] },
          med:      { $round: ["$med",     0] },
          hard:     { $round: ["$hard",    0] },
          overall:  { $round: ["$overall", 0] },
        },
      },
      { $sort: { order: 1 } },
    ]);

    res.json({
      sectionName: sectionDoc.name,
      topics,
    });
  } catch (err) {
    console.error("Section Topics Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ============================================
// 7. USER RANK (NO FAKE RANK FOR UNRANKED USERS)
// ============================================
exports.getUserRank = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const userStats = await Attempt.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: "$difficulty",
          total: { $sum: 1 },
          correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
        },
      },
    ]);

    let total = 0;
    let correct = 0;
    let hardTotal = 0;
    let hardCorrect = 0;

    userStats.forEach((s) => {
      total += s.total;
      correct += s.correct;
      if (s._id === "hard") {
        hardTotal = s.total;
        hardCorrect = s.correct;
      }
    });

    const accuracy = total ? (correct / total) * 100 : 0;
    const hardMastery = hardTotal ? (hardCorrect / hardTotal) * 100 : 0;
    const myReadiness = total
      ? Math.min(100, Math.round(accuracy * 0.5 + hardMastery * 0.5))
      : 0;

    const ranking = await computeUserRanking(userId, total, myReadiness);
    return res.json(ranking);
  } catch (error) {
    console.error("User Rank Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};