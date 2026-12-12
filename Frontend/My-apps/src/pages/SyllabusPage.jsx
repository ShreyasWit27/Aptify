import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ChevronDown, BookOpenCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import Background3D from "../components/Background3D";
import Loader from "./Loader";
import {
  SYLLABUS_CATEGORIES,
  TOTAL_SYLLABUS_TOPICS,
  getCategoryById,
} from "../data/syllabusData";
import {
  getSyllabusProgress,
  toggleSyllabusTopic,
} from "../api/syllabus.api";
import {
  SyllabusCategoryCard,
  SyllabusProgressSummary,
  SyllabusTopicItem,
} from "../components/SyllabusComponents";

const SyllabusPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const explorerRef = useRef(null);

  const initialCategory = getCategoryById(categoryId)?.id || SYLLABUS_CATEGORIES[0].id;
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategory);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState(
    () => new Set(SYLLABUS_CATEGORIES.map((c) => c.id))
  );
  const [expandedTopics, setExpandedTopics] = useState(() => new Set());
  const [completedSlugs, setCompletedSlugs] = useState([]);
  const [savingSlugs, setSavingSlugs] = useState(() => new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (categoryId && getCategoryById(categoryId)) {
      setActiveCategoryId(categoryId);
      setShowAllCategories(false);
    }
  }, [categoryId]);

  useEffect(() => {
    let mounted = true;
    const loadProgress = async () => {
      try {
        const res = await getSyllabusProgress();
        if (mounted && Array.isArray(res?.completedTopicSlugs)) {
          setCompletedSlugs(res.completedTopicSlugs);
        }
      } catch (err) {
        console.error("Failed to fetch syllabus progress:", err);
        if (mounted) setError("Could not sync saved progress. Changes may not persist.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    loadProgress();
    return () => {
      mounted = false;
    };
  }, []);

  const completedSet = useMemo(() => new Set(completedSlugs), [completedSlugs]);

  const handleSelectCategory = (id) => {
    setActiveCategoryId(id);
    setShowAllCategories(false);
    setExpandedCategories((prev) => new Set([...prev, id]));
    navigate(`/syllabus/${id}`, { replace: true });
    setTimeout(() => {
      explorerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const handleToggleCategoryAccordion = (id) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleTopicExpand = (slug) => {
    setExpandedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const handleToggleComplete = async (slug) => {
    if (savingSlugs.has(slug)) return;
    const prevList = completedSlugs;
    const currentlyCompleted = completedSet.has(slug);
    const optimistic = currentlyCompleted
      ? prevList.filter((s) => s !== slug)
      : [...prevList, slug];

    setCompletedSlugs(optimistic);
    setError(null);
    setSavingSlugs((prev) => new Set([...prev, slug]));

    try {
      const res = await toggleSyllabusTopic(slug, !currentlyCompleted);
      if (Array.isArray(res?.completedTopicSlugs)) {
        setCompletedSlugs(res.completedTopicSlugs);
      }
    } catch (err) {
      console.error("Toggle syllabus topic failed:", err);
      setCompletedSlugs(prevList);
      setError("Failed to save progress. Please try again.");
    } finally {
      setSavingSlugs((prev) => {
        const next = new Set(prev);
        next.delete(slug);
        return next;
      });
    }
  };

  const visibleCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const base = showAllCategories || query
      ? SYLLABUS_CATEGORIES
      : SYLLABUS_CATEGORIES.filter((c) => c.id === activeCategoryId);

    if (!query) return base;

    return base
      .map((cat) => ({
        ...cat,
        topics: cat.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(query) ||
            t.shortSummary.toLowerCase().includes(query) ||
            t.subtopics.some((s) => s.name.toLowerCase().includes(query))
        ),
      }))
      .filter((cat) => cat.topics.length > 0);
  }, [activeCategoryId, showAllCategories, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden">
      <Background3D />
      <Navbar />

      <motion.main
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-20 space-y-10"
      >
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-card-title">
              <BookOpenCheck size={14} />
              <span>Complete Aptitude Curriculum</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-black tracking-tighter text-foreground">
              Aptitude Syllabus
            </h1>
            <p className="text-sm text-secondary-text max-w-2xl">
              Explore all four aptitude domains, study structured topic guides with formulas and solved examples, and track your completion progress.
            </p>
          </div>
        </header>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-surface px-4 py-3 text-xs font-semibold text-rose-400">
            {error}
          </div>
        )}

        {/* Overall & Category Progress */}
        <section>
          <SyllabusProgressSummary
            completedCount={completedSlugs.length}
            totalCount={TOTAL_SYLLABUS_TOPICS}
            categories={SYLLABUS_CATEGORIES}
            completedSet={completedSet}
            onSelectCategory={handleSelectCategory}
          />
        </section>

        {/* 4 Category Cards */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-card-title rounded-full" />
            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-secondary-text">
              Syllabus Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SYLLABUS_CATEGORIES.map((category) => {
              const catCompleted = category.topics.filter((t) =>
                completedSet.has(t.slug)
              ).length;

              return (
                <SyllabusCategoryCard
                  key={category.id}
                  category={category}
                  completedCount={catCompleted}
                  isActive={!showAllCategories && activeCategoryId === category.id}
                  onExplore={handleSelectCategory}
                />
              );
            })}
          </div>
        </section>

        {/* Expandable Topic Explorer */}
        <section ref={explorerRef} className="space-y-6 pt-2 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {SYLLABUS_CATEGORIES.map((cat) => {
                const selected = !showAllCategories && activeCategoryId === cat.id && !searchQuery;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      selected
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-surface text-secondary-text border-border hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {cat.name} ({cat.topics.length})
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setShowAllCategories(true);
                  setExpandedCategories(new Set(SYLLABUS_CATEGORIES.map((c) => c.id)));
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  showAllCategories && !searchQuery
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-surface text-secondary-text border-border hover:border-primary/50 hover:text-foreground"
                }`}
              >
                All Categories ({TOTAL_SYLLABUS_TOPICS})
              </button>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-module-label pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics or subtopics..."
                className="w-full !pl-10 !pr-4 !py-2.5 !rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-module-label"
              />
            </div>
          </div>

          {visibleCategories.length === 0 ? (
            <div className="glass-card p-10 text-center border border-border shadow-none space-y-2">
              <p className="text-sm font-semibold text-foreground">
                No syllabus topics matched "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs font-bold text-card-title hover:underline cursor-pointer"
              >
                Clear search filter
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {visibleCategories.map((cat) => {
                const isExpanded = expandedCategories.has(cat.id) || Boolean(searchQuery);
                const fullCategory = getCategoryById(cat.id);
                const catDone = fullCategory.topics.filter((t) =>
                  completedSet.has(t.slug)
                ).length;

                return (
                  <div
                    key={cat.id}
                    className="glass-card border border-border shadow-none overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleCategoryAccordion(cat.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 border-b border-border bg-surface hover:bg-background/30 transition-colors cursor-pointer text-left"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-primary/15 text-card-title border border-border">
                            {cat.shortCode}
                          </span>
                          <h3 className="text-xl font-heading font-bold text-foreground">
                            {cat.name}
                          </h3>
                        </div>
                        <p className="text-xs text-module-label">
                          {catDone} of {fullCategory.topics.length} completed
                        </p>
                      </div>

                      <ChevronDown
                        size={18}
                        className={`text-secondary-text transition-transform duration-200 shrink-0 ${
                          isExpanded ? "rotate-180 text-card-title" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="p-4 sm:p-6 space-y-3 bg-background/30">
                        {cat.topics.map((topic) => {
                          const originalIndex = fullCategory.topics.findIndex(
                            (t) => t.slug === topic.slug
                          );
                          return (
                            <SyllabusTopicItem
                              key={topic.slug}
                              category={cat}
                              topic={topic}
                              index={originalIndex}
                              isCompleted={completedSet.has(topic.slug)}
                              isExpanded={expandedTopics.has(topic.slug)}
                              isSaving={savingSlugs.has(topic.slug)}
                              onToggleExpand={handleToggleTopicExpand}
                              onToggleComplete={handleToggleComplete}
                            />
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </motion.main>
    </div>
  );
};

export default SyllabusPage;
