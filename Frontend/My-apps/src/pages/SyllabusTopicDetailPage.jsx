import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Calculator,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Background3D from "../components/Background3D";
import Loader from "./Loader";
import { SyllabusBreadcrumb } from "../components/SyllabusComponents";
import { getTopicBySlug } from "../data/syllabusData";
import {
  getSyllabusProgress,
  toggleSyllabusTopic,
} from "../api/syllabus.api";

const DetailCard = ({ icon: IconComponent, title, children }) => (
  <section className="glass-card p-6 md:p-7 border border-border shadow-none space-y-4">
    <div className="flex items-center gap-2.5 border-b border-border pb-3">
      <div className="w-8 h-8 rounded-lg bg-primary/15 border border-border flex items-center justify-center text-card-title shrink-0">
        <IconComponent size={16} />
      </div>
      <h2 className="text-lg font-heading font-bold text-card-title tracking-tight">
        {title}
      </h2>
    </div>
    {children}
  </section>
);

const BulletList = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-2.5 text-sm text-secondary-text leading-relaxed">
        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-card-title shrink-0" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const SyllabusTopicDetailPage = () => {
  const { categoryId, topicSlug } = useParams();
  const navigate = useNavigate();

  const { category, topic, index } = getTopicBySlug(categoryId, topicSlug);

  const [completedSlugs, setCompletedSlugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryId, topicSlug]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await getSyllabusProgress();
        if (mounted && Array.isArray(res?.completedTopicSlugs)) {
          setCompletedSlugs(res.completedTopicSlugs);
        }
      } catch (err) {
        console.error("Failed to load syllabus progress:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!category || !topic) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 py-20 text-center space-y-5">
          <h1 className="text-2xl font-heading font-black text-foreground">
            Syllabus Topic Not Found
          </h1>
          <p className="text-sm text-secondary-text">
            The topic you requested could not be found in the syllabus.
          </p>
          <button
            type="button"
            onClick={() => navigate("/syllabus")}
            className="btn-primary !px-5 !py-2.5 !rounded-xl !text-sm inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Back to Syllabus
          </button>
        </main>
      </div>
    );
  }

  const isCompleted = completedSlugs.includes(topic.slug);
  const prevTopic = index > 0 ? category.topics[index - 1] : null;
  const nextTopic =
    index < category.topics.length - 1 ? category.topics[index + 1] : null;

  const handleToggleComplete = async () => {
    if (saving) return;
    const prev = completedSlugs;
    const optimistic = isCompleted
      ? prev.filter((s) => s !== topic.slug)
      : [...prev, topic.slug];

    setCompletedSlugs(optimistic);
    setSaving(true);
    try {
      const res = await toggleSyllabusTopic(topic.slug, !isCompleted);
      if (Array.isArray(res?.completedTopicSlugs)) {
        setCompletedSlugs(res.completedTopicSlugs);
      }
    } catch (err) {
      console.error("Failed to update completion:", err);
      setCompletedSlugs(prev);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden">
      <Background3D />
      <Navbar />

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 space-y-8"
      >
        {/* Top Bar & Header */}
        <header className="space-y-5 border-b border-border pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SyllabusBreadcrumb category={category} topicTitle={topic.title} />
            <Link
              to={`/syllabus/${category.id}`}
              className="text-xs font-bold text-card-title hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft size={14} /> Back to {category.name}
            </Link>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-surface border border-border text-module-label">
                  {category.name} · Topic {index + 1} of {category.topics.length}
                </span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-primary/15 text-card-title border border-primary/30">
                    <CheckCircle2 size={12} /> Completed
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-5xl font-heading font-black tracking-tighter text-foreground">
                {topic.title}
              </h1>
              <p className="text-sm text-secondary-text max-w-2xl">
                {topic.shortSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                disabled={saving}
                onClick={handleToggleComplete}
                className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer border ${
                  isCompleted
                    ? "bg-surface text-card-title border-primary hover:border-card-title"
                    : "btn-primary"
                } ${saving ? "opacity-60 cursor-wait" : ""}`}
              >
                <Check size={16} strokeWidth={2.5} />
                <span>{isCompleted ? "Completed (Undo)" : "Mark as Completed"}</span>
              </button>

              <Link
                to="/practice"
                className="px-4 py-3 rounded-xl text-sm font-bold border border-border bg-surface text-secondary-text hover:text-foreground hover:border-primary/50 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Practice Questions</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </header>

        {/* Subtopics Breakdown */}
        <DetailCard icon={BookOpen} title="Subtopics Covered">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {topic.subtopics.map((sub, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border bg-background/60 p-4 space-y-1"
              >
                <h3 className="text-sm font-bold text-foreground">
                  {idx + 1}. {sub.name}
                </h3>
                <p className="text-xs text-secondary-text leading-relaxed">
                  {sub.explanation}
                </p>
              </div>
            ))}
          </div>
        </DetailCard>

        {/* 1. Introduction & 2. Definition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DetailCard icon={Sparkles} title="1. Topic Introduction">
            <p className="text-sm text-secondary-text leading-relaxed">
              {topic.introduction}
            </p>
          </DetailCard>

          <DetailCard icon={BookOpen} title="2. Definition">
            <p className="text-sm text-secondary-text leading-relaxed">
              {topic.definition}
            </p>
          </DetailCard>
        </div>

        {/* 3. Important Concepts */}
        <DetailCard icon={GraduationCap} title="3. Important Concepts">
          <BulletList items={topic.importantConcepts} />
        </DetailCard>

        {/* 4. Important Formulas */}
        <DetailCard icon={Calculator} title="4. Important Formulas & Key Rules">
          {topic.formulas && topic.formulas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topic.formulas.map((f, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-background/60 p-4 space-y-2"
                >
                  <p className="text-xs font-black uppercase tracking-wider text-module-label">
                    {f.name}
                  </p>
                  <p className="text-sm font-mono font-semibold text-foreground break-words">
                    {f.formula}
                  </p>
                  {f.note && (
                    <p className="text-xs text-secondary-text">{f.note}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-secondary-text">
              This topic relies on conceptual and pattern-based rules covered in the sections below.
            </p>
          )}
        </DetailCard>

        {/* 5. Solved Examples */}
        <DetailCard icon={CheckCircle2} title="5. Solved Examples">
          <div className="space-y-4">
            {topic.solvedExamples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-background/60 p-5 space-y-3"
              >
                <p className="text-sm font-bold text-foreground leading-relaxed">
                  Example {idx + 1}: {ex.problem}
                </p>
                <ol className="space-y-1.5 pl-4 list-decimal text-sm text-secondary-text">
                  {ex.steps.map((step, stepIdx) => (
                    <li key={stepIdx} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-primary/15 border border-primary/30 text-card-title">
                    Answer: {ex.answer}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </DetailCard>

        {/* 6, 7, 8: Beginner, Intermediate, Advanced Concepts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <DetailCard icon={BookOpen} title="6. Beginner-Level Concepts">
            <BulletList items={topic.beginnerConcepts} />
          </DetailCard>

          <DetailCard icon={GraduationCap} title="7. Intermediate-Level Concepts">
            <BulletList items={topic.intermediateConcepts} />
          </DetailCard>

          <DetailCard icon={Sparkles} title="8. Advanced-Level Concepts">
            <BulletList items={topic.advancedConcepts} />
          </DetailCard>
        </div>

        {/* 9. Common Mistakes & 10. Placement Exam Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DetailCard icon={AlertTriangle} title="9. Common Mistakes">
            <BulletList items={topic.commonMistakes} />
          </DetailCard>

          <DetailCard icon={Lightbulb} title="10. Placement Exam Tips">
            <BulletList items={topic.examTips} />
          </DetailCard>
        </div>

        {/* Bottom Prev / Next Topic Navigation */}
        <footer className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-border">
          {prevTopic ? (
            <Link
              to={`/syllabus/${category.id}/${prevTopic.slug}`}
              className="glass-card px-5 py-4 border border-border hover:border-primary/50 shadow-none flex items-center gap-3 transition-colors"
            >
              <ArrowLeft size={16} className="text-card-title shrink-0" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                  Previous Topic
                </p>
                <p className="text-sm font-bold text-foreground">
                  {prevTopic.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextTopic ? (
            <Link
              to={`/syllabus/${category.id}/${nextTopic.slug}`}
              className="glass-card px-5 py-4 border border-border hover:border-primary/50 shadow-none flex items-center justify-end gap-3 text-right transition-colors"
            >
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                  Next Topic
                </p>
                <p className="text-sm font-bold text-card-title">
                  {nextTopic.title}
                </p>
              </div>
              <ArrowRight size={16} className="text-card-title shrink-0" />
            </Link>
          ) : (
            <Link
              to="/practice"
              className="btn-primary !px-6 !py-3.5 !rounded-2xl !text-sm inline-flex items-center justify-center gap-2"
            >
              <span>Practice {category.name}</span>
              <ArrowRight size={16} />
            </Link>
          )}
        </footer>
      </motion.main>
    </div>
  );
};

export default SyllabusTopicDetailPage;
