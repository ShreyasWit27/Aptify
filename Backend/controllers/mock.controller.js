const mongoose = require("mongoose");
const Company = require("../models/company.model");
const MockConfig = require("../models/mockConfig.model");
const MockAttempt = require("../models/mockAttempt.model");
const MockAttemptQuestion = require("../models/mockAttemptQuestion.model");
const Question = require("../models/question.model");
const Section = require("../models/section.model");
const { buildMockPaper } = require("../utils/MockpaperBuilder");
const { redisClient } = require("../middlewares/cache.middleware");

const CATEGORY_ORDER = { A: 1, B: 2, C: 3, D: 4, E: 5 };

const formatCompanyConfig = (c, sectionNameMap) => {
  const questionCount = c.sections.reduce((sum, s) => sum + s.questionCount, 0);
  const maxMarks = c.maxMarks || questionCount;
  return {
    mockConfigId: c._id,
    categorySlug: c.categorySlug || "full-mock",
    categoryCode: c.categoryCode || "E",
    testName: c.testName || "Full Placement Mock Test",
    difficulty: c.difficulty || "Medium",
    duration: c.duration,
    questionCount,
    maxMarks,
    negativeMarking: c.negativeMarking ?? 0,
    instructions: c.instructions || [],
    sections: c.sections.map((s) => ({
      sectionId: s.sectionId,
      sectionName: sectionNameMap.get(s.sectionId?.toString()) || "General",
      questionCount: s.questionCount,
      difficultyMix: s.difficultyMix,
    })),
  };
};

// ============================================================
// 1. GET ALL COMPANIES WITH CONFIGURED TEST CATEGORIES
// Public — no auth needed.
// ============================================================
exports.getCompanies = async (req, res) => {
  try {
    const [companiesList, configs, sectionsList] = await Promise.all([
      Company.find().sort({ createdAt: 1, name: 1 }).lean(),
      MockConfig.find().lean(),
      Section.find().select("_id name").lean(),
    ]);

    const sectionNameMap = new Map(
      sectionsList.map((s) => [s._id.toString(), s.name])
    );

    const configsByCompany = new Map();
    for (const c of configs) {
      const cid = c.companyId?.toString();
      if (!cid) continue;
      if (!configsByCompany.has(cid)) configsByCompany.set(cid, []);
      configsByCompany.get(cid).push(formatCompanyConfig(c, sectionNameMap));
    }

    const companies = companiesList
      .map((comp) => {
        const categories = (configsByCompany.get(comp._id.toString()) || []).sort(
          (a, b) =>
            (CATEGORY_ORDER[a.categoryCode] || 99) -
            (CATEGORY_ORDER[b.categoryCode] || 99)
        );
        const primary =
          categories.find((cat) => cat.categorySlug === "full-mock") ||
          categories[0];

        return {
          companyId: comp._id,
          name: comp.name,
          shortCode: comp.shortCode || comp.name.slice(0, 3).toUpperCase(),
          difficulty: comp.difficulty || "Medium",
          logoUrl: comp.logoUrl,
          description: comp.description,
          availableTests: categories.length,
          duration: primary?.duration || 60,
          totalQuestions: primary?.questionCount || 0,
          sections: primary?.sections?.length || 0,
          categories,
        };
      })
      .filter((c) => c.availableTests > 0);

    return res.json({ companies });
  } catch (err) {
    console.error("GetCompanies Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================================
// 1B. GET SINGLE COMPANY + ALL ITS TEST CATEGORIES
// Public — no auth needed.
// ============================================================
exports.getCompanyById = async (req, res) => {
  try {
    const { companyId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({ message: "Invalid companyId" });
    }

    const [company, configs, sectionsList] = await Promise.all([
      Company.findById(companyId).lean(),
      MockConfig.find({ companyId: new mongoose.Types.ObjectId(companyId) }).lean(),
      Section.find().select("_id name order").sort({ order: 1 }).lean(),
    ]);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    const sectionNameMap = new Map(
      sectionsList.map((s) => [s._id.toString(), s.name])
    );

    const categories = configs
      .map((c) => formatCompanyConfig(c, sectionNameMap))
      .sort(
        (a, b) =>
          (CATEGORY_ORDER[a.categoryCode] || 99) -
          (CATEGORY_ORDER[b.categoryCode] || 99)
      );

    return res.json({
      company: {
        companyId: company._id,
        name: company.name,
        shortCode: company.shortCode || company.name.slice(0, 3).toUpperCase(),
        difficulty: company.difficulty || "Medium",
        logoUrl: company.logoUrl,
        description: company.description,
      },
      categories,
    });
  } catch (err) {
    console.error("GetCompanyById Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================================
// 2. GENERATE MOCK
// Creates a MockAttempt with frozen questions for the chosen category.
// ============================================================
exports.generateMock = async (req, res) => {
  try {
    const userId = req.user.id;
    const { companyId, mockConfigId, categorySlug } = req.body;

    let config = null;

    if (mockConfigId && mongoose.Types.ObjectId.isValid(mockConfigId)) {
      config = await MockConfig.findById(mockConfigId).lean();
    } else if (companyId && mongoose.Types.ObjectId.isValid(companyId)) {
      const cid = new mongoose.Types.ObjectId(companyId);
      if (categorySlug) {
        config = await MockConfig.findOne({ companyId: cid, categorySlug }).lean();
      }
      if (!config) {
        config =
          (await MockConfig.findOne({ companyId: cid, categorySlug: "full-mock" }).lean()) ||
          (await MockConfig.findOne({ companyId: cid }).lean());
      }
    } else {
      return res.status(400).json({ message: "Invalid companyId or mockConfigId" });
    }

    if (!config) {
      return res.status(404).json({ message: "No mock config found for this test" });
    }

    const company = await Company.findById(config.companyId).select("name").lean();
    const frozenQuestions = await buildMockPaper(config.sections);

    if (frozenQuestions.length === 0) {
      return res.status(503).json({
        message: "Not enough questions in database to generate this mock. Please try again later.",
      });
    }

    const maxMarks = config.maxMarks || frozenQuestions.length;

    const mockAttempt = await MockAttempt.create({
      userId: new mongoose.Types.ObjectId(userId),
      companyId: config.companyId,
      mockConfigId: config._id,
      testName: company
        ? `${company.name} — ${config.testName}`
        : config.testName,
      categorySlug: config.categorySlug || "full-mock",
      difficulty: config.difficulty || "Medium",
      maxMarks,
      negativeMarking: config.negativeMarking ?? 0,
      frozenQuestions,
      duration: config.duration * 60,
      status: "generated",
      startedAt: null,
      submittedAt: null,
    });

    return res.status(201).json({
      mockAttemptId: mockAttempt._id,
      testName: mockAttempt.testName,
      totalQuestions: frozenQuestions.length,
      duration: config.duration,
    });
  } catch (err) {
    console.error("GenerateMock Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================================
// 3. START / RESUME MOCK
// ============================================================
exports.startMock = async (req, res) => {
  try {
    const userId = req.user.id;
    const { mockAttemptId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(mockAttemptId)) {
      return res.status(400).json({ message: "Invalid mockAttemptId" });
    }

    const attempt = await MockAttempt.findOne({
      _id: mockAttemptId,
      userId,
    })
      .populate("companyId", "name shortCode")
      .lean();

    if (!attempt) {
      return res.status(404).json({ message: "Mock attempt not found" });
    }

    if (attempt.status === "submitted") {
      return res.status(400).json({ message: "This mock has already been submitted" });
    }

    if (!attempt.startedAt) {
      const now = new Date();
      await MockAttempt.updateOne(
        { _id: attempt._id },
        { $set: { startedAt: now } }
      );
      attempt.startedAt = now;
    }

    const sectionIds = [
      ...new Set(attempt.frozenQuestions.map((fq) => fq.sectionId.toString())),
    ];

    const sectionsFromDB = await Section.find({ _id: { $in: sectionIds } })
      .select("_id name")
      .lean();

    const sectionMap = new Map(
      sectionsFromDB.map((s) => [s._id.toString(), s.name])
    );

    const elapsed = Math.floor(
      (Date.now() - new Date(attempt.startedAt).getTime()) / 1000
    );
    const remainingSeconds = Math.max(0, attempt.duration - elapsed);

    if (remainingSeconds === 0) {
      return res.status(400).json({
        message: "Time limit exceeded. Please submit your test.",
        expired: true,
      });
    }

    const questionIds = attempt.frozenQuestions.map((fq) => fq.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } })
      .select("_id text options difficulty topicId")
      .lean();

    const questionMap = new Map(
      questions.map((q) => [q._id.toString(), q])
    );

    const orderedQuestions = attempt.frozenQuestions
      .map((fq) => {
        const q = questionMap.get(fq.questionId.toString());
        if (!q) return null;
        return {
          ...q,
          sectionId: fq.sectionId,
        };
      })
      .filter(Boolean);

    const grouped = {};
    for (const q of orderedQuestions) {
      const sectionId = q.sectionId.toString();
      if (!grouped[sectionId]) {
        grouped[sectionId] = {
          _id: sectionId,
          name: sectionMap.get(sectionId) || "General",
          questions: [],
        };
      }
      grouped[sectionId].questions.push(q);
    }

    const sections = Object.values(grouped);

    return res.json({
      mockAttemptId: attempt._id,
      company: attempt.companyId,
      testName: attempt.testName || "Placement Mock Test",
      categorySlug: attempt.categorySlug,
      difficulty: attempt.difficulty,
      maxMarks: attempt.maxMarks || orderedQuestions.length,
      negativeMarking: attempt.negativeMarking ?? 0,
      startedAt: attempt.startedAt,
      remainingSeconds,
      duration: attempt.duration,
      totalQuestions: orderedQuestions.length,
      sections,
    });
  } catch (err) {
    console.error("StartMock Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================================
// 4. SUBMIT MOCK
// ============================================================
exports.submitMock = async (req, res) => {
  try {
    const userId = req.user.id;
    const { mockAttemptId } = req.params;
    const { answers } = req.body;

    if (!mongoose.Types.ObjectId.isValid(mockAttemptId)) {
      return res.status(400).json({ message: "Invalid mockAttemptId" });
    }

    if (!Array.isArray(answers)) {
      return res.status(400).json({ message: "answers must be an array" });
    }

    const attempt = await MockAttempt.findOne({
      _id: mockAttemptId,
      userId,
    }).lean();

    if (!attempt) {
      return res.status(404).json({ message: "Mock attempt not found" });
    }

    if (attempt.status === "submitted") {
      return res.status(400).json({ message: "Already submitted" });
    }

    if (!attempt.startedAt) {
      return res.status(400).json({ message: "Test was never started" });
    }

    const elapsed = Math.floor(
      (Date.now() - new Date(attempt.startedAt).getTime()) / 1000
    );
    const GRACE_PERIOD_SECONDS = 30;
    if (elapsed > attempt.duration + GRACE_PERIOD_SECONDS) {
      return res.status(400).json({
        message: "Submission rejected: time limit exceeded",
        elapsed,
        duration: attempt.duration,
      });
    }

    const answerMap = new Map();
    for (const ans of answers) {
      if (!ans.questionId || !mongoose.Types.ObjectId.isValid(ans.questionId)) continue;
      answerMap.set(ans.questionId.toString(), {
        selectedAnswer: typeof ans.selectedAnswer === "number" ? ans.selectedAnswer : null,
        timeTaken: typeof ans.timeTaken === "number" ? ans.timeTaken : 0,
      });
    }

    const questionIds = attempt.frozenQuestions.map((fq) => fq.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } })
      .select("_id correctAnswer options")
      .lean();

    const questionMap = new Map(questions.map((q) => [q._id.toString(), q]));

    const attemptQuestionDocs = [];
    for (const fq of attempt.frozenQuestions) {
      const qIdStr = fq.questionId.toString();
      const question = questionMap.get(qIdStr);
      if (!question) continue;

      const submitted = answerMap.get(qIdStr);
      const selectedAnswer = submitted?.selectedAnswer ?? null;
      const timeTaken = submitted?.timeTaken ?? 0;

      const isCorrect =
        selectedAnswer !== null &&
        selectedAnswer >= 0 &&
        selectedAnswer < question.options.length &&
        selectedAnswer === question.correctAnswer;

      attemptQuestionDocs.push({
        mockAttemptId: attempt._id,
        questionId: fq.questionId,
        sectionId: fq.sectionId,
        selectedAnswer,
        isCorrect,
        timeTaken,
      });
    }

    const submittedAt = new Date();
    await Promise.all([
      MockAttemptQuestion.insertMany(attemptQuestionDocs, { ordered: false }),
      MockAttempt.updateOne(
        { _id: attempt._id },
        { $set: { status: "submitted", submittedAt } }
      ),
    ]);

    const totalQuestions = attemptQuestionDocs.length;
    const correct = attemptQuestionDocs.filter((q) => q.isCorrect).length;
    const attempted = attemptQuestionDocs.filter((q) => q.selectedAnswer !== null).length;
    const incorrect = attempted - correct;
    const unattempted = totalQuestions - attempted;
    const negative = attempt.negativeMarking ?? 0;
    const marksPerQuestion =
      totalQuestions > 0 && attempt.maxMarks
        ? attempt.maxMarks / totalQuestions
        : 1;
    const marksScored = Number(
      (correct * marksPerQuestion - incorrect * negative).toFixed(2)
    );
    const accuracy =
      attempted > 0 ? Number(((correct / attempted) * 100).toFixed(2)) : 0;

    return res.status(200).json({
      mockAttemptId: attempt._id,
      totalQuestions,
      attempted,
      correct,
      incorrect,
      unattempted,
      marksScored,
      maxMarks: attempt.maxMarks || totalQuestions,
      accuracy,
      timeTaken: elapsed,
      submittedAt,
    });
  } catch (err) {
    console.error("SubmitMock Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================================
// 5. GET MOCK RESULT (WITH TOPIC-WISE ANALYTICS & STRONG/IMPROVE AREAS)
// ============================================================
exports.getMockResult = async (req, res) => {
  try {
    const userId = req.user.id;
    const { mockAttemptId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(mockAttemptId)) {
      return res.status(400).json({ message: "Invalid mockAttemptId" });
    }

    const attempt = await MockAttempt.findOne({
      _id: mockAttemptId,
      userId,
    })
      .populate("companyId", "name shortCode logoUrl")
      .lean();

    if (!attempt) {
      return res.status(404).json({ message: "Mock attempt not found" });
    }

    if (attempt.status !== "submitted") {
      return res.status(400).json({ message: "Mock not yet submitted" });
    }

    const attemptQuestions = await MockAttemptQuestion.find({
      mockAttemptId: attempt._id,
    })
      .populate({
        path: "questionId",
        select: "text options correctAnswer difficulty topicId",
        populate: {
          path: "topicId",
          select: "name",
        },
      })
      .populate("sectionId", "name")
      .lean();

    if (!attemptQuestions.length) {
      return res.status(404).json({ message: "No result data found" });
    }

    const totalQuestions = attemptQuestions.length;
    let totalCorrect = 0;
    let totalAttempted = 0;

    const sectionStatsMap = {};
    const topicStatsMap = {};

    for (const aq of attemptQuestions) {
      if (!aq.questionId || !aq.sectionId) continue;

      const sectionId = aq.sectionId._id.toString();
      const sectionName = aq.sectionId.name;
      const topicObj = aq.questionId.topicId;
      const topicId = topicObj?._id?.toString() || "general";
      const topicName = topicObj?.name || sectionName;

      if (!sectionStatsMap[sectionId]) {
        sectionStatsMap[sectionId] = {
          sectionId,
          sectionName,
          total: 0,
          correct: 0,
          incorrect: 0,
          attempted: 0,
          timeTaken: 0,
        };
      }
      if (!topicStatsMap[topicId]) {
        topicStatsMap[topicId] = {
          topicId,
          topicName,
          sectionName,
          total: 0,
          correct: 0,
          incorrect: 0,
          attempted: 0,
        };
      }

      sectionStatsMap[sectionId].total++;
      sectionStatsMap[sectionId].timeTaken += aq.timeTaken || 0;
      topicStatsMap[topicId].total++;

      if (aq.selectedAnswer !== null) {
        sectionStatsMap[sectionId].attempted++;
        topicStatsMap[topicId].attempted++;
        totalAttempted++;

        if (aq.isCorrect) {
          sectionStatsMap[sectionId].correct++;
          topicStatsMap[topicId].correct++;
          totalCorrect++;
        } else {
          sectionStatsMap[sectionId].incorrect++;
          topicStatsMap[topicId].incorrect++;
        }
      }
    }

    const totalIncorrect = totalAttempted - totalCorrect;
    const totalUnattempted = totalQuestions - totalAttempted;

    const sectionStats = Object.values(sectionStatsMap).map((s) => ({
      sectionId: s.sectionId,
      sectionName: s.sectionName,
      total: s.total,
      attempted: s.attempted,
      correct: s.correct,
      incorrect: s.incorrect,
      unattempted: s.total - s.attempted,
      accuracy:
        s.attempted > 0
          ? Number(((s.correct / s.attempted) * 100).toFixed(2))
          : 0,
      score: `${s.correct}/${s.total}`,
    }));

    const topicStats = Object.values(topicStatsMap)
      .map((t) => ({
        topicId: t.topicId,
        topicName: t.topicName,
        sectionName: t.sectionName,
        total: t.total,
        attempted: t.attempted,
        correct: t.correct,
        incorrect: t.incorrect,
        unattempted: t.total - t.attempted,
        accuracy:
          t.attempted > 0
            ? Number(((t.correct / t.attempted) * 100).toFixed(2))
            : 0,
        score: `${t.correct}/${t.total}`,
      }))
      .sort((a, b) => b.accuracy - a.accuracy);

    const attemptedTopics = topicStats.filter((t) => t.attempted > 0);
    const strongAreas = attemptedTopics
      .filter((t) => t.accuracy >= 70)
      .slice(0, 5)
      .map((t) => ({
        name: t.topicName,
        sectionName: t.sectionName,
        accuracy: t.accuracy,
        score: t.score,
      }));

    const areasToImprove = attemptedTopics
      .filter((t) => t.accuracy < 70)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 5)
      .map((t) => ({
        name: t.topicName,
        sectionName: t.sectionName,
        accuracy: t.accuracy,
        score: t.score,
      }));

    const overallAccuracy =
      totalAttempted > 0
        ? Number(((totalCorrect / totalAttempted) * 100).toFixed(2))
        : 0;

    const negative = attempt.negativeMarking ?? 0;
    const maxMarks = attempt.maxMarks || totalQuestions;
    const marksPerQuestion = totalQuestions > 0 ? maxMarks / totalQuestions : 1;
    const marksScored = Number(
      (totalCorrect * marksPerQuestion - totalIncorrect * negative).toFixed(2)
    );

    const review = attemptQuestions
      .filter((aq) => aq.questionId && aq.sectionId)
      .map((aq) => ({
        questionId: aq.questionId._id,
        question: aq.questionId.text,
        options: aq.questionId.options,
        correctAnswer: aq.questionId.correctAnswer,
        selectedAnswer: aq.selectedAnswer,
        isCorrect: aq.isCorrect,
        difficulty: aq.questionId.difficulty,
        sectionName: aq.sectionId.name,
        topicName: aq.questionId.topicId?.name || aq.sectionId.name,
        timeTaken: aq.timeTaken,
      }));

    const durationTaken =
      attempt.submittedAt && attempt.startedAt
        ? Math.floor(
            (new Date(attempt.submittedAt) - new Date(attempt.startedAt)) / 1000
          )
        : 0;

    return res.json({
      company: attempt.companyId,
      testName:
        attempt.testName ||
        (attempt.companyId?.name
          ? `${attempt.companyId.name} — Mock Test`
          : "Placement Mock Test"),
      categorySlug: attempt.categorySlug,
      difficulty: attempt.difficulty,
      submittedAt: attempt.submittedAt,
      durationAllowed: attempt.duration,
      durationTaken,
      overall: {
        totalQuestions,
        attempted: totalAttempted,
        correct: totalCorrect,
        incorrect: totalIncorrect,
        unattempted: totalUnattempted,
        marksScored,
        maxMarks,
        negativeMarking: negative,
        accuracy: overallAccuracy,
        score: `${totalCorrect}/${totalQuestions}`,
      },
      sectionStats,
      topicStats,
      strongAreas,
      areasToImprove,
      review,
    });
  } catch (err) {
    console.error("GetMockResult Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================================
// 6. GET USER MOCK HISTORY (SCOPED TO AUTHENTICATED USER)
// ============================================================
exports.getMockHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const attempts = await MockAttempt.find({
      userId,
      status: "submitted",
    })
      .populate("companyId", "name shortCode logoUrl")
      .sort({ submittedAt: -1 })
      .lean();

    if (!attempts.length) {
      return res.json({ history: [] });
    }

    const attemptIds = attempts.map((a) => a._id);

    const scoreAgg = await MockAttemptQuestion.aggregate([
      { $match: { mockAttemptId: { $in: attemptIds } } },
      {
        $group: {
          _id: "$mockAttemptId",
          total: { $sum: 1 },
          correct: { $sum: { $cond: ["$isCorrect", 1, 0] } },
          attempted: {
            $sum: {
              $cond: [{ $ne: ["$selectedAnswer", null] }, 1, 0],
            },
          },
        },
      },
    ]);

    const scoreMap = new Map(scoreAgg.map((s) => [s._id.toString(), s]));

    const history = attempts.map((a) => {
      const s = scoreMap.get(a._id.toString()) || {
        total: 0,
        correct: 0,
        attempted: 0,
      };
      const incorrect = Math.max(0, s.attempted - s.correct);
      const unattempted = Math.max(0, s.total - s.attempted);
      const accuracy =
        s.attempted > 0
          ? Number(((s.correct / s.attempted) * 100).toFixed(2))
          : 0;
      const durationTaken =
        a.submittedAt && a.startedAt
          ? Math.floor((new Date(a.submittedAt) - new Date(a.startedAt)) / 1000)
          : 0;
      const maxMarks = a.maxMarks || s.total;
      const negative = a.negativeMarking ?? 0;
      const marksPerQuestion = s.total > 0 ? maxMarks / s.total : 1;
      const marksScored = Number(
        (s.correct * marksPerQuestion - incorrect * negative).toFixed(2)
      );

      return {
        mockAttemptId: a._id,
        company: a.companyId,
        testName:
          a.testName ||
          (a.companyId?.name ? `${a.companyId.name} — Mock Test` : "Mock Test"),
        categorySlug: a.categorySlug || "full-mock",
        difficulty: a.difficulty || "Medium",
        submittedAt: a.submittedAt,
        durationAllowed: a.duration,
        durationTaken,
        totalQuestions: s.total,
        correct: s.correct,
        incorrect,
        unattempted,
        attempted: s.attempted,
        marksScored,
        maxMarks,
        score: `${s.correct}/${s.total}`,
        accuracy,
      };
    });

    return res.json({ history });
  } catch (err) {
    console.error("GetMockHistory Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ============================================================
// 7. ADMIN TEST STRUCTURE CONFIGURATION
// ============================================================
exports.getAdminSections = async (req, res) => {
  try {
    const sections = await Section.find().select("_id name order").sort({ order: 1 }).lean();
    return res.json({ sections });
  } catch (err) {
    console.error("GetAdminSections Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

const invalidateMockCompaniesCache = async () => {
  try {
    if (redisClient && redisClient.status === "ready") {
      await redisClient.del("cache:/api/mock/companies");
    }
  } catch {
    // Ignore cache invalidation error when Redis is offline
  }
};

exports.updateAdminMockConfig = async (req, res) => {
  try {
    const { mockConfigId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(mockConfigId)) {
      return res.status(400).json({ message: "Invalid mockConfigId" });
    }

    const { testName, difficulty, duration, maxMarks, negativeMarking, sections } = req.body;
    const updateFields = {};

    if (typeof testName === "string" && testName.trim()) {
      updateFields.testName = testName.trim();
    }
    if (["Easy", "Medium", "Hard"].includes(difficulty)) {
      updateFields.difficulty = difficulty;
    }
    if (typeof duration === "number" && duration >= 1) {
      updateFields.duration = duration;
    }
    if (typeof maxMarks === "number" && maxMarks >= 1) {
      updateFields.maxMarks = maxMarks;
    }
    if (typeof negativeMarking === "number" && negativeMarking >= 0) {
      updateFields.negativeMarking = negativeMarking;
    }
    if (Array.isArray(sections) && sections.length > 0) {
      updateFields.sections = sections.map((s) => {
        const easy = Number(s.difficultyMix?.easy || 0);
        const medium = Number(s.difficultyMix?.medium || 0);
        const hard = Number(s.difficultyMix?.hard || 0);
        const questionCount = Number(s.questionCount || easy + medium + hard || 1);
        return {
          sectionId: new mongoose.Types.ObjectId(s.sectionId),
          questionCount,
          difficultyMix: {
            easy,
            medium,
            hard,
          },
        };
      });
    }

    const updated = await MockConfig.findByIdAndUpdate(
      mockConfigId,
      { $set: updateFields },
      { returnDocument: "after" }
    ).lean();

    if (!updated) {
      return res.status(404).json({ message: "MockConfig not found" });
    }

    await invalidateMockCompaniesCache();
    return res.json({ config: updated });
  } catch (err) {
    console.error("UpdateAdminMockConfig Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.upsertAdminMockConfig = async (req, res) => {
  try {
    const {
      companyId,
      categorySlug,
      categoryCode,
      testName,
      difficulty,
      duration,
      maxMarks,
      negativeMarking,
      sections,
    } = req.body;

    if (!companyId || !mongoose.Types.ObjectId.isValid(companyId) || !categorySlug) {
      return res.status(400).json({ message: "companyId and categorySlug are required" });
    }

    const normalizedSections = (Array.isArray(sections) ? sections : []).map((s) => {
      const easy = Number(s.difficultyMix?.easy || 0);
      const medium = Number(s.difficultyMix?.medium || 0);
      const hard = Number(s.difficultyMix?.hard || 0);
      return {
        sectionId: new mongoose.Types.ObjectId(s.sectionId),
        questionCount: Number(s.questionCount || easy + medium + hard || 1),
        difficultyMix: { easy, medium, hard },
      };
    });

    if (normalizedSections.length === 0) {
      return res.status(400).json({ message: "At least one section is required" });
    }

    const updated = await MockConfig.findOneAndUpdate(
      { companyId: new mongoose.Types.ObjectId(companyId), categorySlug },
      {
        $set: {
          categoryCode: categoryCode || "E",
          testName: testName || "Custom Mock Test",
          difficulty: ["Easy", "Medium", "Hard"].includes(difficulty) ? difficulty : "Medium",
          duration: Number(duration) || 30,
          maxMarks: Number(maxMarks) || normalizedSections.reduce((a, b) => a + b.questionCount, 0),
          negativeMarking: Number(negativeMarking) || 0,
          sections: normalizedSections,
        },
      },
      { upsert: true, returnDocument: "after" }
    ).lean();

    await invalidateMockCompaniesCache();
    return res.status(200).json({ config: updated });
  } catch (err) {
    console.error("UpsertAdminMockConfig Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
