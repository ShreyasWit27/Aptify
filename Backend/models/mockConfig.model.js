const mongoose = require("mongoose");

// MockConfig defines each test category structure for a company (e.g., Quant, Logical, Verbal, Technical, Full Mock)
const mockConfigSchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    categorySlug: {
      type: String,
      required: true,
      default: "full-mock",
      trim: true,
    },
    categoryCode: {
      type: String,
      default: "E",
      trim: true,
    },
    testName: {
      type: String,
      required: true,
      default: "Full Placement Mock Test",
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    duration: {
      type: Number,
      required: true,
      min: 1, // in minutes — converted to seconds in controller
    },
    maxMarks: {
      type: Number,
      default: null,
      min: 1,
    },
    negativeMarking: {
      type: Number,
      default: 0, // marks deducted per wrong answer (0 = no negative marking)
      min: 0,
    },
    instructions: {
      type: [String],
      default: [],
    },
    sections: [
      {
        sectionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Section",
          required: true,
        },
        questionCount: {
          type: Number,
          required: true,
          min: 1,
        },
        difficultyMix: {
          easy: { type: Number, default: 0 },
          medium: { type: Number, default: 0 },
          hard: { type: Number, default: 0 },
        },
      },
    ],
  },
  { timestamps: true }
);

mockConfigSchema.index({ companyId: 1, categorySlug: 1 }, { unique: true });

module.exports = mongoose.model("MockConfig", mockConfigSchema);
