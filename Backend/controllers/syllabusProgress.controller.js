const mongoose = require("mongoose");
const SyllabusProgress = require("../models/syllabusProgress.model");

/**
 * Get the authenticated user's completed syllabus topic slugs.
 */
exports.getSyllabusProgress = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const doc = await SyllabusProgress.findOne({ userId }).lean();

    return res.status(200).json({
      completedTopicSlugs: doc?.completedTopicSlugs || [],
    });
  } catch (err) {
    console.error("GetSyllabusProgress Error:", err);
    return res.status(500).json({ message: "Failed to load syllabus progress" });
  }
};

/**
 * Toggle or explicitly set completion status for a syllabus topic slug.
 */
exports.toggleSyllabusTopic = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const { topicSlug, completed } = req.body;

    if (!topicSlug || typeof topicSlug !== "string" || !topicSlug.trim()) {
      return res.status(400).json({ message: "Valid topicSlug is required" });
    }

    const cleanSlug = topicSlug.trim();
    const existing = await SyllabusProgress.findOne({ userId }).lean();
    const currentlyCompleted = existing?.completedTopicSlugs?.includes(cleanSlug) || false;
    const nextCompleted = typeof completed === "boolean" ? completed : !currentlyCompleted;

    const update = nextCompleted
      ? { $addToSet: { completedTopicSlugs: cleanSlug } }
      : { $pull: { completedTopicSlugs: cleanSlug } };

    const updated = await SyllabusProgress.findOneAndUpdate(
      { userId },
      update,
      { upsert: true, returnDocument: "after" }
    ).lean();

    return res.status(200).json({
      topicSlug: cleanSlug,
      completed: nextCompleted,
      completedTopicSlugs: updated?.completedTopicSlugs || [],
    });
  } catch (err) {
    console.error("ToggleSyllabusTopic Error:", err);
    return res.status(500).json({ message: "Failed to update syllabus progress" });
  }
};
