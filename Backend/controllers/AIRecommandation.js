const mongoose = require("mongoose");
const User = require("../models/user.model");
const Attempt = require("../models/attempt.model");
const Topic = require("../models/topic.model");
const Section = require("../models/section.model");

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

const getTodayStartUTC = () => {
  const ist = new Date(Date.now() + IST_OFFSET_MS);
  return new Date(
    Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), 0, 0, 0, 0) -
      IST_OFFSET_MS
  );
};

exports.getUserInsight = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const todayStartUTC = getTodayStartUTC();

    const [user, topicStats, todayCount, sections, topics] = await Promise.all([
      User.findById(userId).select("dailyGoal").lean(),
      Attempt.aggregate([
        { $match: { userId } },
        { $sort: { createdAt: -1 } },
        {
          $group: {
            _id: "$topicId",
            attempts: { $sum: 1 },
            correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
            lastPracticed: { $first: "$createdAt" },
          },
        },
        {
          $addFields: {
            accuracy: {
              $cond: [
                { $eq: ["$attempts", 0] },
                0,
                { $multiply: [{ $divide: ["$correct", "$attempts"] }, 100] },
              ],
            },
          },
        },
      ]),
      Attempt.countDocuments({ userId, createdAt: { $gte: todayStartUTC } }),
      Section.find().select("_id name order").sort({ order: 1 }).lean(),
      Topic.find().select("_id name sectionId order").sort({ order: 1 }).lean(),
    ]);

    const dailyGoal = user?.dailyGoal || 20;
    const sectionMap = new Map(sections.map((s) => [s._id.toString(), s]));
    const topicMap = new Map(topics.map((t) => [t._id.toString(), t]));

    let totalAttempts = 0;
    let totalCorrect = 0;
    const practicedTopicIds = new Set();

    const enrichedTopics = topicStats
      .map((ts) => {
        totalAttempts += ts.attempts;
        totalCorrect += ts.correct;
        const tid = ts._id.toString();
        practicedTopicIds.add(tid);
        const topicDoc = topicMap.get(tid);
        if (!topicDoc) return null;
        const secDoc = sectionMap.get(topicDoc.sectionId?.toString());
        const daysSince = Math.floor(
          (Date.now() - new Date(ts.lastPracticed).getTime()) / 86400000
        );
        return {
          topicId: tid,
          sectionId: topicDoc.sectionId?.toString(),
          topicName: topicDoc.name,
          sectionName: secDoc?.name || "Aptitude",
          attempts: ts.attempts,
          accuracy: Math.round(ts.accuracy),
          daysSince,
        };
      })
      .filter(Boolean);

    const orderedStarter = (() => {
      for (const sec of sections) {
        const match = topics.find(
          (t) => t.sectionId?.toString() === sec._id.toString()
        );
        if (match) {
          return {
            topicId: match._id.toString(),
            sectionId: sec._id.toString(),
            topicName: match.name,
            sectionName: sec.name,
          };
        }
      }
      const fallback = topics[0];
      return fallback
        ? {
            topicId: fallback._id.toString(),
            sectionId: fallback.sectionId?.toString(),
            topicName: fallback.name,
            sectionName: "Aptitude",
          }
        : null;
    })();

    const nextUnstartedTopic = (() => {
      for (const sec of sections) {
        const match = topics.find(
          (t) =>
            t.sectionId?.toString() === sec._id.toString() &&
            !practicedTopicIds.has(t._id.toString())
        );
        if (match) {
          return {
            topicId: match._id.toString(),
            sectionId: sec._id.toString(),
            topicName: match.name,
            sectionName: sec.name,
          };
        }
      }
      return null;
    })();

    const recommendations = [];

    if (totalAttempts < 5) {
      const starterRoute = orderedStarter
        ? `/practice/${orderedStarter.sectionId}/${orderedStarter.topicId}`
        : "/practice";
      const starterName = orderedStarter?.topicName || "Number System";

      recommendations.push({
        type: "beginner",
        title: "Start With Core Fundamentals",
        message: `Begin with a 10-question practice set in ${starterName} to establish your baseline accuracy and unlock topic insights.`,
        actionLabel: `Practice ${starterName}`,
        route: starterRoute,
      });
      recommendations.push({
        type: "consistency",
        title: "Build a Daily Habit",
        message: `Your daily learning goal is set to ${dailyGoal} questions. Solving one short practice set today puts you halfway there.`,
        actionLabel: "Open Practice Hub",
        route: "/practice",
      });
    } else {
      // 1. Low-accuracy topic recommendation
      const weakCandidate = enrichedTopics
        .filter((t) => t.attempts >= 5 && t.accuracy < 60)
        .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts)[0];

      if (weakCandidate) {
        recommendations.push({
          type: "weak-topic",
          title: `Improve ${weakCandidate.topicName}`,
          message: `Your accuracy in ${weakCandidate.topicName} is ${weakCandidate.accuracy}% across ${weakCandidate.attempts} attempts. Revisit fundamentals and attempt another focused set.`,
          actionLabel: "Practice Topic",
          route: `/practice/${weakCandidate.sectionId}/${weakCandidate.topicId}`,
        });
      }

      // 2. Revision recommendation (stale topic >= 4 days OR mid-range accuracy 60–74%)
      const revisionCandidate = enrichedTopics
        .filter(
          (t) =>
            (!weakCandidate || t.topicId !== weakCandidate.topicId) &&
            (t.daysSince >= 4 || (t.accuracy >= 60 && t.accuracy < 75))
        )
        .sort((a, b) => b.daysSince - a.daysSince || a.accuracy - b.accuracy)[0];

      if (revisionCandidate) {
        const timingNote =
          revisionCandidate.daysSince >= 4
            ? `last practiced ${revisionCandidate.daysSince} days ago`
            : `currently at ${revisionCandidate.accuracy}% accuracy`;
        recommendations.push({
          type: "revision",
          title: `Revise ${revisionCandidate.topicName}`,
          message: `${revisionCandidate.topicName} (${timingNote}) would benefit from a quick 10-question revision session to lock in speed and accuracy.`,
          actionLabel: "Revise Now",
          route: `/practice/${revisionCandidate.sectionId}/${revisionCandidate.topicId}`,
        });
      }

      // 3. Daily consistency recommendation
      if (todayCount < dailyGoal) {
        const remaining = dailyGoal - todayCount;
        recommendations.push({
          type: "consistency",
          title: "Stay Consistent Today",
          message:
            todayCount === 0
              ? `No questions logged today yet. Solve ${Math.min(10, remaining)} questions now to stay on track for your ${dailyGoal}-question daily goal.`
              : `You have solved ${todayCount} of ${dailyGoal} questions today — complete ${remaining} more to hit today's target.`,
          actionLabel: "Continue Practice",
          route: orderedStarter
            ? `/practice/${enrichedTopics[0]?.sectionId || orderedStarter.sectionId}/${enrichedTopics[0]?.topicId || orderedStarter.topicId}`
            : "/practice",
        });
      } else {
        recommendations.push({
          type: "consistency",
          title: "Daily Goal Achieved",
          message: `You completed ${todayCount} questions today and reached your ${dailyGoal}-question target. Keep this daily streak active!`,
          actionLabel: "Explore Mock Tests",
          route: "/mock/home",
        });
      }

      // 4. Next topic progression based on learning progress
      if (recommendations.length < 3 && nextUnstartedTopic) {
        const avgAcc = Math.round((totalCorrect / totalAttempts) * 100);
        recommendations.push({
          type: "next-topic",
          title: `Unlock ${nextUnstartedTopic.topicName}`,
          message: `With ${avgAcc}% overall accuracy across ${totalAttempts} attempts, expand your syllabus coverage into ${nextUnstartedTopic.topicName} (${nextUnstartedTopic.sectionName}).`,
          actionLabel: "Start Next Topic",
          route: `/practice/${nextUnstartedTopic.sectionId}/${nextUnstartedTopic.topicId}`,
        });
      }
    }

    const topRecommendations = recommendations.slice(0, 3);
    const primaryInsight = topRecommendations[0]?.message ||
      "Practice a short topic set daily to steadily build placement readiness.";

    await User.findByIdAndUpdate(userId, {
      insight: {
        text: primaryInsight,
        lastGeneratedAt: new Date(),
        attemptsAtGeneration: totalAttempts,
      },
    });

    return res.json({
      insight: primaryInsight,
      recommendations: topRecommendations,
      basedOnAttempts: totalAttempts,
      cached: false,
    });
  } catch (err) {
    console.error("Insight Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
