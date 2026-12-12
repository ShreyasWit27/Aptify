import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Circle,
  Layers,
} from "lucide-react";

export const SyllabusBreadcrumb = ({ category, topicTitle }) => (
  <nav className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-module-label">
    <Link to="/syllabus" className="hover:text-card-title transition-colors">
      Syllabus
    </Link>
    {category && (
      <>
        <span className="scale-75">/</span>
        {topicTitle ? (
          <Link
            to={`/syllabus/${category.id}`}
            className="hover:text-card-title transition-colors"
          >
            {category.name}
          </Link>
        ) : (
          <span className="text-secondary-text">{category.name}</span>
        )}
      </>
    )}
    {topicTitle && (
      <>
        <span className="scale-75">/</span>
        <span className="text-secondary-text">{topicTitle}</span>
      </>
    )}
  </nav>
);

export const SyllabusProgressSummary = ({
  completedCount,
  totalCount,
  categories,
  completedSet,
  onSelectCategory,
}) => {
  const remainingCount = Math.max(0, totalCount - completedCount);
  const overallPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="glass-card p-6 md:p-7 border border-border shadow-none space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-module-label">
            Overall Syllabus Progress
          </p>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl md:text-4xl font-heading font-black text-foreground">
              {overallPercent}%
            </span>
            <span className="text-sm font-medium text-secondary-text">
              {completedCount} of {totalCount} topics completed
            </span>
          </div>
          <div className="h-2.5 w-full bg-progress-track rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${overallPercent}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="h-full bg-primary rounded-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
          <div className="rounded-2xl border border-border bg-background/60 px-4 py-3 text-center">
            <p className="text-[9px] font-black uppercase tracking-widest text-module-label mb-1">
              Total
            </p>
            <p className="text-xl font-heading font-black text-foreground">
              {totalCount}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background/60 px-4 py-3 text-center">
            <p className="text-[9px] font-black uppercase tracking-widest text-module-label mb-1">
              Completed
            </p>
            <p className="text-xl font-heading font-black text-card-title">
              {completedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background/60 px-4 py-3 text-center">
            <p className="text-[9px] font-black uppercase tracking-widest text-module-label mb-1">
              Remaining
            </p>
            <p className="text-xl font-heading font-black text-secondary-text">
              {remainingCount}
            </p>
          </div>
        </div>
      </div>

      {/* Category-wise mini breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-border">
        {categories.map((cat) => {
          const catCompleted = cat.topics.filter((t) =>
            completedSet.has(t.slug)
          ).length;
          const catTotal = cat.topics.length;
          const catPct =
            catTotal > 0 ? Math.round((catCompleted / catTotal) * 100) : 0;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="text-left rounded-xl border border-border bg-background/50 hover:border-primary/50 px-4 py-3 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-bold text-secondary-text truncate">
                  {cat.name}
                </span>
                <span className="text-[11px] font-black text-card-title shrink-0">
                  {catPct}%
                </span>
              </div>
              <div className="h-1.5 bg-progress-track rounded-full overflow-hidden mb-1">
                <div
                  className="h-full bg-card-title rounded-full transition-all duration-300"
                  style={{ width: `${catPct}%` }}
                />
              </div>
              <p className="text-[10px] text-module-label">
                {catCompleted}/{catTotal} completed
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const SyllabusCategoryCard = ({
  category,
  completedCount,
  isActive,
  onExplore,
}) => {
  const totalTopics = category.topics.length;
  const percent =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`glass-card h-full flex flex-col justify-between p-6 md:p-7 border transition-colors shadow-none ${
        isActive
          ? "border-primary"
          : "border-border hover:border-primary/60"
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-border flex items-center justify-center text-card-title shrink-0">
              <Layers size={18} />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-module-label">
                Section {category.shortCode}
              </span>
              <h2 className="text-xl font-heading font-bold text-card-title tracking-tight leading-snug">
                {category.name}
              </h2>
            </div>
          </div>

          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-background/70 border border-border text-module-label shrink-0">
            {totalTopics} Topics
          </span>
        </div>

        <p className="text-sm text-secondary-text leading-relaxed">
          {category.description}
        </p>
      </div>

      <div className="pt-6 mt-6 border-t border-border space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-module-label">
              {completedCount} of {totalTopics} completed
            </span>
            <span className="font-heading font-black text-foreground">
              {percent}%
            </span>
          </div>
          <div className="h-2 w-full bg-progress-track rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="h-full bg-primary rounded-full"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => onExplore(category.id)}
          className="btn-primary w-full !py-3 !rounded-xl !text-sm flex items-center justify-center gap-2"
        >
          <span>{isActive ? "Viewing Syllabus" : "Explore Syllabus"}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export const SyllabusTopicItem = ({
  category,
  topic,
  index,
  isCompleted,
  isExpanded,
  isSaving,
  onToggleExpand,
  onToggleComplete,
}) => {
  return (
    <div
      className={`rounded-2xl border transition-colors bg-surface ${
        isCompleted ? "border-primary/50" : "border-border hover:border-primary/40"
      }`}
    >
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          {/* Completion checkbox button */}
          <button
            type="button"
            disabled={isSaving}
            onClick={() => onToggleComplete(topic.slug)}
            aria-label={
              isCompleted
                ? `Mark ${topic.title} as incomplete`
                : `Mark ${topic.title} as completed`
            }
            className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              isCompleted
                ? "bg-primary border-primary text-primary-foreground"
                : "bg-background border-border text-transparent hover:border-card-title"
            } ${isSaving ? "opacity-60 cursor-wait" : ""}`}
          >
            <Check size={14} strokeWidth={3} />
          </button>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-module-label">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Link
                to={`/syllabus/${category.id}/${topic.slug}`}
                className="text-base sm:text-lg font-heading font-bold text-card-title hover:text-foreground transition-colors"
              >
                {topic.title}
              </Link>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/15 text-card-title border border-primary/30">
                  <CheckCircle2 size={11} /> Completed
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
              {topic.shortSummary}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 pl-9 sm:pl-0">
          <button
            type="button"
            onClick={() => onToggleExpand(topic.slug)}
            aria-expanded={isExpanded}
            className="px-3 py-2 rounded-xl border border-border bg-background/70 hover:border-primary/50 text-xs font-bold text-secondary-text hover:text-foreground flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>{topic.subtopics.length} Subtopics</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                isExpanded ? "rotate-180 text-card-title" : ""
              }`}
            />
          </button>

          <Link
            to={`/syllabus/${category.id}/${topic.slug}`}
            className="btn-primary !px-4 !py-2 !rounded-xl !text-xs flex items-center gap-1.5"
          >
            <BookOpen size={14} />
            <span>Study</span>
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-border bg-background/40 space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-module-label">
                Subtopics & Key Ideas
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topic.subtopics.map((sub, subIdx) => (
                  <div
                    key={subIdx}
                    className="rounded-xl border border-border bg-surface p-3.5 space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <Circle size={8} className="text-card-title fill-current shrink-0" />
                      <h4 className="text-xs font-bold text-foreground">
                        {sub.name}
                      </h4>
                    </div>
                    <p className="text-xs text-secondary-text leading-relaxed pl-4">
                      {sub.explanation}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-1 flex justify-end">
                <Link
                  to={`/syllabus/${category.id}/${topic.slug}`}
                  className="text-xs font-bold text-card-title hover:text-foreground inline-flex items-center gap-1 transition-colors"
                >
                  Open full notes, formulas & solved examples
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
