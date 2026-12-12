const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: false,
    },
    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },
    picture: {
      type: String,
    },
    authProvider: {
      type: String,
      default: "email",
      enum: ["email", "google"],
    },
    role: {
      type: String,
      default: "student",
      enum: ["student","admin"],
    },
    dailyGoal: {
      type: Number,
      default: 20,
      min: 5,
      max: 200,
    },
    insight: {
      text: String,
      lastGeneratedAt: Date,
      attemptsAtGeneration: {
        type: Number,
        default: 0,
      },
    },
  },
  { timestamps: true }
);

userSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model("User", userSchema);
