"use strict";

require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const mongoose = require("mongoose");
const Section = require("../models/section.model");
const Topic = require("../models/topic.model");

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not set in Backend/.env");
  process.exit(1);
}

const CATEGORIES = [
  {
    name: "Quantitative Aptitude",
    order: 1,
    topics: [
      "Percentages",
      "Profit & Loss",
      "Ratio & Proportion",
      "Averages",
      "Simple & Compound Interest",
      "Time, Speed & Distance",
      "Time & Work",
      "Number System",
    ],
  },
  {
    name: "Logical Reasoning",
    order: 2,
    topics: [
      "Number & Letter Series",
      "Coding & Decoding",
      "Blood Relations",
      "Direction Sense",
      "Syllogisms",
      "Seating Arrangement",
      "Analogies & Classification",
    ],
  },
  {
    name: "Verbal Ability",
    order: 3,
    topics: [
      "Reading Comprehension",
      "Sentence Correction & Error Detection",
      "Fill in the Blanks",
      "Synonyms & Antonyms",
      "Para Jumbles",
      "Active & Passive Voice",
      "Direct & Indirect Speech",
    ],
  },
  {
    name: "Data Interpretation",
    order: 4,
    topics: [
      "Tabular Data & Percentages",
      "Bar & Line Charts (Averages & Trends)",
      "Pie Charts & Ratio Breakdown",
      "Profit & Revenue Caselets",
      "Data Sufficiency",
    ],
  },
  {
    name: "Probability, P&C & Puzzles",
    order: 5,
    topics: [
      "Permutations & Combinations",
      "Probability",
      "Mixtures & Alligations",
      "Pipes & Cisterns",
      "Problems on Ages",
      "Calendars",
      "Clocks",
    ],
  },
];

async function seedCategories() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("🟢 MongoDB connected");

    for (const cat of CATEGORIES) {
      const section = await Section.findOneAndUpdate(
        { name: cat.name },
        { $set: { order: cat.order }, $setOnInsert: { name: cat.name } },
        { upsert: true, returnDocument: "after" }
      );
      console.log(`📁 Section: ${section.name} (${section._id})`);

      for (let i = 0; i < cat.topics.length; i++) {
        const topicName = cat.topics[i];
        await Topic.updateOne(
          { sectionId: section._id, name: topicName },
          {
            $set: { order: i + 1 },
            $setOnInsert: {
              sectionId: section._id,
              name: topicName,
              totalQuestions: 0,
            },
          },
          { upsert: true }
        );
        console.log(`   ✔ Topic ${i + 1}: ${topicName}`);
      }
    }

    const sectionCount = await Section.countDocuments();
    const topicCount = await Topic.countDocuments();
    console.log(`\n🎉 Seeded ${sectionCount} sections and ${topicCount} topics.`);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedCategories();
