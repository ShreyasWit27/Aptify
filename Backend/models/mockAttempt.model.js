const mongoose = require("mongoose");

const mockAttemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    mockConfigId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MockConfig",
      default: null,
    },
    testName: {
      type: String,
      default: "Placement Mock Test",
    },
    categorySlug: {
      type: String,
      default: "full-mock",
    },
    difficulty: {
      type: String,
      default: "Medium",
    },
    maxMarks: {
      type: Number,
      default: null,
    },
    negativeMarking: {
      type: Number,
      default: 0,
    },
    frozenQuestions: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Question",
          required: true,
        },
        sectionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Section",
          required: true,
        },
      },
    ],
    duration: {
      type: Number,
      required: true, // seconds — copied from MockConfig at generation time
    },
    status: {
      type: String,
      enum: ["generated", "submitted"],
      default: "generated",
    },
    startedAt: {
      type: Date,
      default: null,
    },
    submittedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

mockAttemptSchema.index({ userId: 1 });
mockAttemptSchema.index({ userId: 1, companyId: 1 });
mockAttemptSchema.index({ userId: 1, status: 1 });

module.exports = mongoose.model("MockAttempt", mockAttemptSchema);
