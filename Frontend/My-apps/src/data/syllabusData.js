import { QUANT_TOPICS } from "./syllabusQuant";
import { LOGICAL_TOPICS } from "./syllabusLogical";
import { VERBAL_TOPICS } from "./syllabusVerbal";
import { DI_TOPICS } from "./syllabusDI";

export const SYLLABUS_CATEGORIES = [
  {
    id: "quantitative-aptitude",
    name: "Quantitative Aptitude",
    shortCode: "A",
    description:
      "Build numerical fluency from Number System and Percentages to Algebra, Probability, and Mensuration.",
    topics: QUANT_TOPICS,
  },
  {
    id: "logical-reasoning",
    name: "Logical Reasoning",
    shortCode: "B",
    description:
      "Master deductive logic, sequences, puzzles, arrangements, syllogisms, clocks, and calendars.",
    topics: LOGICAL_TOPICS,
  },
  {
    id: "verbal-ability",
    name: "Verbal Ability",
    shortCode: "C",
    description:
      "Strengthen grammar accuracy, vocabulary, sentence correction, para jumbles, and reading comprehension.",
    topics: VERBAL_TOPICS,
  },
  {
    id: "data-interpretation",
    name: "Data Interpretation",
    shortCode: "D",
    description:
      "Analyze tables, bar graphs, pie charts, line graphs, caselets, mixed visuals, and data comparisons.",
    topics: DI_TOPICS,
  },
];

export const TOTAL_SYLLABUS_TOPICS = SYLLABUS_CATEGORIES.reduce(
  (sum, cat) => sum + cat.topics.length,
  0
);

export const getCategoryById = (categoryId) =>
  SYLLABUS_CATEGORIES.find((c) => c.id === categoryId) || null;

export const getTopicBySlug = (categoryId, topicSlug) => {
  const category = getCategoryById(categoryId);
  if (!category) return { category: null, topic: null, index: -1 };
  const index = category.topics.findIndex((t) => t.slug === topicSlug);
  return {
    category,
    topic: index >= 0 ? category.topics[index] : null,
    index,
  };
};
