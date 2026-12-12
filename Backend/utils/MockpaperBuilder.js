const mongoose = require("mongoose");
const Question = require("../models/question.model");

/**
 * buildMockPaper
 *
 * Reads MockConfig sections and picks questions randomly from DB.
 * Returns frozen array of { questionId, sectionId } — this is the "paper".
 *
 * Design decisions:
 * - Questions are distributed EVENLY across all topics within a section.
 *   e.g. 15 Quant questions across 5 topics → 3 per topic (not 15 from one topic).
 * - Base allocation = floor(count / numTopics). Remainder is distributed one-by-one
 *   to topics that have spare questions, prioritising topics with more available stock.
 * - If a topic has fewer questions than its allocation, it contributes what it has and
 *   the shortfall is redistributed to other topics (graceful degradation).
 * - $sample is used per-topic so randomness is preserved within each topic pool.
 * - No user-specific logic — same config, different random draw per user.
 * - Zero changes to the return shape: [{ questionId, sectionId }]
 *   → mock controller and frontend are completely unaffected.
 *
 * @param {Array} sections - from MockConfig.sections
 * @returns {Array} frozenQuestions — [{ questionId, sectionId }]
 */
async function buildMockPaper(sections) {
  const frozenQuestions = [];
  const usedQuestionIds = new Set();

  for (const section of sections) {
    const { sectionId, questionCount, difficultyMix } = section;
    const sectionObjId = new mongoose.Types.ObjectId(sectionId);
    let sectionPickedCount = 0;

    for (const [difficulty, count] of Object.entries(difficultyMix || {})) {
      if (!count || count === 0) continue;

      const topicPool = await Question.aggregate([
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
          $match: {
            "topic.sectionId": sectionObjId,
            difficulty,
          },
        },
        {
          $group: {
            _id: "$topic._id",
            available: { $sum: 1 },
          },
        },
        { $sort: { available: -1 } },
      ]);

      if (topicPool.length === 0) {
        continue;
      }

      const numTopics = topicPool.length;
      const basePerTopic = Math.floor(count / numTopics);
      let remainder = count % numTopics;

      const allocations = topicPool.map((t) => {
        const desired = basePerTopic + (remainder > 0 ? 1 : 0);
        if (remainder > 0) remainder--;
        return {
          topicId: t._id,
          available: t.available,
          allocated: Math.min(desired, t.available),
        };
      });

      const totalAllocated = allocations.reduce((s, a) => s + a.allocated, 0);
      let shortfall = count - totalAllocated;

      if (shortfall > 0) {
        for (const a of allocations) {
          if (shortfall <= 0) break;
          const spare = a.available - a.allocated;
          if (spare > 0) {
            const extra = Math.min(spare, shortfall);
            a.allocated += extra;
            shortfall -= extra;
          }
        }
      }

      for (const a of allocations) {
        if (a.allocated === 0) continue;

        const picked = await Question.aggregate([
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
            $match: {
              "topic.sectionId": sectionObjId,
              "topic._id": new mongoose.Types.ObjectId(a.topicId),
              difficulty,
            },
          },
          { $sample: { size: a.allocated } },
          { $project: { _id: 1 } },
        ]);

        for (const q of picked) {
          const idStr = q._id.toString();
          if (usedQuestionIds.has(idStr)) continue;
          usedQuestionIds.add(idStr);
          sectionPickedCount++;
          frozenQuestions.push({
            questionId: q._id,
            sectionId: sectionObjId,
          });
        }
      }
    }

    // Fallback: if exact difficulty counts left a shortfall in this section, top up from remaining questions in the section
    const targetCount = questionCount || 0;
    if (sectionPickedCount < targetCount) {
      const needed = targetCount - sectionPickedCount;
      const excludeIds = Array.from(usedQuestionIds).map(
        (id) => new mongoose.Types.ObjectId(id)
      );
      const fallback = await Question.aggregate([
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
          $match: {
            "topic.sectionId": sectionObjId,
            _id: { $nin: excludeIds },
          },
        },
        { $sample: { size: needed } },
        { $project: { _id: 1 } },
      ]);

      for (const q of fallback) {
        const idStr = q._id.toString();
        if (usedQuestionIds.has(idStr)) continue;
        usedQuestionIds.add(idStr);
        frozenQuestions.push({
          questionId: q._id,
          sectionId: sectionObjId,
        });
      }
    }
  }

  return frozenQuestions;
}

module.exports = { buildMockPaper };