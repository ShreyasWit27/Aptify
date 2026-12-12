import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  FileText,
  Award,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Background3D from "../components/Background3D";
import CompanyBadge from "../components/CompanyBadge";
import Loader from "./Loader";
import { generateMock, getCompanyDetails } from "../api/mock.api";

const MockInstructionsPage = () => {
  const { companyId, mockConfigId } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [testConfig, setTestConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const data = await getCompanyDetails(companyId);
        if (!mounted) return;
        setCompany(data.company);
        const found = (data.categories || []).find(
          (c) => c.mockConfigId === mockConfigId
        );
        setTestConfig(found || null);
      } catch (err) {
        console.error("Failed to load test instructions:", err);
        if (mounted) setError("Could not load test instructions.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [companyId, mockConfigId]);

  const handleStartTest = async () => {
    if (starting || !company || !testConfig) return;
    setStarting(true);
    setError(null);
    try {
      const res = await generateMock(
        company.companyId,
        testConfig.mockConfigId,
        testConfig.categorySlug
      );
      navigate(`/mock/${res.mockAttemptId}`);
    } catch (err) {
      setError(err.message || "Failed to generate mock test. Please try again.");
      setStarting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!company || !testConfig) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
          <h1 className="text-2xl font-heading font-bold">
            Test Configuration Not Found
          </h1>
          <button
            type="button"
            onClick={() => navigate("/mock/home")}
            className="btn-primary !px-5 !py-2.5 !rounded-xl !text-sm inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Back to Mock Tests
          </button>
        </main>
      </div>
    );
  }

  const instructionsList =
    testConfig.instructions && testConfig.instructions.length > 0
      ? testConfig.instructions
      : [
          "This is an unofficial placement practice simulation designed to build speed and accuracy.",
          "Each question has four multiple-choice options with one correct answer.",
          "You can mark questions for review, clear responses, and jump directly using the Question Palette.",
          "The countdown timer is synchronized with the server and auto-submits when time runs out.",
        ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden">
      <Background3D />
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-20 space-y-8">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-module-label">
            <Link to="/mock/home" className="hover:text-card-title">
              Mock Tests
            </Link>
            <span>/</span>
            <Link
              to={`/mock/company/${company.companyId}`}
              className="hover:text-card-title"
            >
              {company.name}
            </Link>
            <span>/</span>
            <span className="text-secondary-text">Instructions</span>
          </nav>

          <Link
            to={`/mock/company/${company.companyId}`}
            className="text-xs font-bold text-card-title hover:text-foreground inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={14} /> Back to {company.name}
          </Link>
        </div>

        {/* Main Instructions Card */}
        <section className="glass-card p-6 md:p-9 border border-border shadow-none space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
            <div className="flex items-center gap-4">
              <CompanyBadge
                name={company.name}
                shortCode={company.shortCode}
                logoUrl={company.logoUrl}
                size="lg"
              />
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-card-title">
                  {company.name} · Category {testConfig.categoryCode}
                </p>
                <h1 className="text-2xl md:text-3xl font-heading font-black text-foreground tracking-tight">
                  {testConfig.testName}
                </h1>
              </div>
            </div>

            <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full bg-primary/15 text-card-title border border-primary/30 w-fit">
              {testConfig.difficulty} Level
            </span>
          </div>

          {/* Key Exam Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label flex items-center gap-1.5">
                <FileText size={13} className="text-card-title" />
                Total Questions
              </p>
              <p className="text-2xl font-heading font-black text-foreground">
                {testConfig.questionCount}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label flex items-center gap-1.5">
                <Clock size={13} className="text-card-title" />
                Total Duration
              </p>
              <p className="text-2xl font-heading font-black text-foreground">
                {testConfig.duration} mins
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label flex items-center gap-1.5">
                <Award size={13} className="text-card-title" />
                Maximum Marks
              </p>
              <p className="text-2xl font-heading font-black text-foreground">
                {testConfig.maxMarks}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label flex items-center gap-1.5">
                <AlertCircle size={13} className="text-card-title" />
                Negative Marking
              </p>
              <p className="text-lg font-heading font-black text-card-title pt-0.5">
                {testConfig.negativeMarking > 0
                  ? `-${testConfig.negativeMarking} / wrong`
                  : "None (0)"}
              </p>
            </div>
          </div>

          {/* Section Breakdown */}
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-module-label">
              Test Structure
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {testConfig.sections.map((sec) => (
                <div
                  key={sec.sectionId}
                  className="rounded-xl border border-border bg-background/50 px-4 py-3 flex items-center justify-between"
                >
                  <span className="text-sm font-bold text-foreground">
                    {sec.sectionName}
                  </span>
                  <span className="text-xs font-bold text-card-title">
                    {sec.questionCount} Questions
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Rules & General Instructions */}
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-module-label">
              Test Instructions
            </h2>
            <ul className="space-y-2.5 rounded-2xl border border-border bg-background/40 p-5">
              {instructionsList.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-secondary-text leading-relaxed"
                >
                  <CheckCircle2
                    size={16}
                    className="text-card-title shrink-0 mt-0.5"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Status Palette Legend Preview */}
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-module-label">
              Question Palette Statuses
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Not Visited", dot: "bg-progress-track border border-border" },
                { label: "Not Answered", dot: "bg-surface border-2 border-rose-400" },
                { label: "Answered", dot: "bg-primary" },
                { label: "Marked for Review", dot: "bg-card-title" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-border bg-background/40 px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-secondary-text"
                >
                  <span className={`w-3.5 h-3.5 rounded ${s.dot} shrink-0`} />
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-background/60 px-4 py-3 text-xs font-semibold text-rose-400">
              {error}
            </div>
          )}

          {/* Bottom Start Action */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border">
            <p className="text-xs text-module-label inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-card-title shrink-0" />
              Timer starts only once the test screen loads.
            </p>

            <button
              type="button"
              disabled={starting}
              onClick={handleStartTest}
              className="btn-primary !px-8 !py-3.5 !rounded-xl !text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{starting ? "Preparing Questions..." : "Start Test"}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MockInstructionsPage;
