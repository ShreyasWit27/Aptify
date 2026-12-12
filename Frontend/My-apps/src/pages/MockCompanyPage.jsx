import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  FileText,
  Settings,
  X,
  Check,
  ShieldCheck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Background3D from "../components/Background3D";
import CompanyBadge from "../components/CompanyBadge";
import Loader from "./Loader";
import useAuth from "../utils/useAuth";
import {
  getCompanyDetails,
  updateAdminMockConfig,
} from "../api/mock.api";

const MockCompanyPage = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [company, setCompany] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Admin modal state
  const [editingConfig, setEditingConfig] = useState(null);
  const [savingConfig, setSavingConfig] = useState(false);

  const fetchCompany = useCallback(async () => {
    try {
      const data = await getCompanyDetails(companyId);
      setCompany(data.company);
      setCategories(data.categories || []);
    } catch (err) {
      console.error("Failed to load company tests:", err);
      setError("Could not load company mock test categories.");
    } finally {
      setLoading(false);
    }
  }, [companyId]);

  useEffect(() => {
    fetchCompany();
  }, [fetchCompany]);

  const handleOpenEdit = (cat) => {
    setEditingConfig({
      mockConfigId: cat.mockConfigId,
      testName: cat.testName,
      difficulty: cat.difficulty,
      duration: cat.duration,
      maxMarks: cat.maxMarks,
      negativeMarking: cat.negativeMarking,
      sections: cat.sections.map((s) => ({
        sectionId: s.sectionId,
        sectionName: s.sectionName,
        questionCount: s.questionCount,
        difficultyMix: { ...(s.difficultyMix || { easy: 0, medium: 0, hard: 0 }) },
      })),
    });
  };

  const handleSaveConfig = async (e) => {
    e.preventDefault();
    if (!editingConfig || savingConfig) return;
    setSavingConfig(true);
    try {
      await updateAdminMockConfig(editingConfig.mockConfigId, {
        testName: editingConfig.testName,
        difficulty: editingConfig.difficulty,
        duration: Number(editingConfig.duration),
        maxMarks: Number(editingConfig.maxMarks),
        negativeMarking: Number(editingConfig.negativeMarking),
        sections: editingConfig.sections.map((s) => ({
          sectionId: s.sectionId,
          questionCount: Number(s.questionCount),
          difficultyMix: s.difficultyMix,
        })),
      });
      setEditingConfig(null);
      await fetchCompany();
    } catch (err) {
      alert(err.message || "Failed to update mock configuration.");
    } finally {
      setSavingConfig(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
          <h1 className="text-2xl font-heading font-bold">
            {error || "Company Not Found"}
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

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden">
      <Background3D />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-20 space-y-8">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-module-label">
            <Link to="/mock/home" className="hover:text-card-title transition-colors">
              Mock Tests
            </Link>
            <span>/</span>
            <span className="text-secondary-text">{company.name}</span>
          </nav>

          <Link
            to="/mock/home"
            className="text-xs font-bold text-card-title hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft size={14} /> All Companies
          </Link>
        </div>

        {/* Company Overview Banner */}
        <header className="glass-card p-6 md:p-8 border border-border shadow-none flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <CompanyBadge
              name={company.name}
              shortCode={company.shortCode}
              logoUrl={company.logoUrl}
              size="lg"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl md:text-4xl font-heading font-black text-foreground tracking-tight">
                  {company.name} Mock Tests
                </h1>
                <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-primary/15 text-card-title border border-primary/30">
                  {company.difficulty}
                </span>
              </div>
              <p className="text-sm text-secondary-text max-w-2xl">
                {company.description}
              </p>
              <p className="text-[11px] text-module-label inline-flex items-center gap-1.5 pt-1">
                <ShieldCheck size={13} className="text-card-title" />
                Unofficial placement practice simulations structured for student preparation.
              </p>
            </div>
          </div>

          <div className="px-4 py-3 rounded-xl border border-border bg-background/60 text-center shrink-0">
            <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
              Available Tests
            </p>
            <p className="text-2xl font-heading font-black text-card-title">
              {categories.length}
            </p>
          </div>
        </header>

        {/* 5 Test Categories */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-card-title rounded-full" />
            <h2 className="text-[11px] font-black uppercase tracking-[0.35em] text-secondary-text">
              Select Test Category
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.mockConfigId}
                className="glass-card p-6 md:p-7 border border-border hover:border-primary/60 shadow-none flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-module-label">
                        Category {cat.categoryCode}
                      </span>
                      <h3 className="text-xl font-heading font-bold text-card-title">
                        {cat.testName}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-background/60 border border-border text-secondary-text">
                        {cat.difficulty}
                      </span>
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(cat)}
                          title="Configure Test Structure"
                          className="p-2 rounded-lg border border-border bg-background/60 hover:border-primary/60 text-module-label hover:text-card-title transition-colors cursor-pointer"
                        >
                          <Settings size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Sections included */}
                  <div className="flex flex-wrap gap-2">
                    {cat.sections.map((sec) => (
                      <span
                        key={sec.sectionId}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-background/60 border border-border text-secondary-text"
                      >
                        {sec.sectionName} ({sec.questionCount} Qs)
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl border border-border bg-background/50 py-2.5 px-2">
                      <p className="text-[9px] font-black uppercase tracking-widest text-module-label">
                        Questions
                      </p>
                      <p className="text-sm font-bold text-foreground inline-flex items-center gap-1 mt-0.5">
                        <FileText size={13} className="text-card-title" />
                        {cat.questionCount}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/50 py-2.5 px-2">
                      <p className="text-[9px] font-black uppercase tracking-widest text-module-label">
                        Duration
                      </p>
                      <p className="text-sm font-bold text-foreground inline-flex items-center gap-1 mt-0.5">
                        <Clock size={13} className="text-card-title" />
                        {cat.duration} mins
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/50 py-2.5 px-2">
                      <p className="text-[9px] font-black uppercase tracking-widest text-module-label">
                        Max Marks
                      </p>
                      <p className="text-sm font-bold text-foreground mt-0.5">
                        {cat.maxMarks}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/mock/company/${company.companyId}/instructions/${cat.mockConfigId}`
                      )
                    }
                    className="btn-primary w-full !py-3 !rounded-xl !text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Start Test</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Admin Test Configuration Modal */}
      {isAdmin && editingConfig && (
        <div className="fixed inset-0 z-[300] bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveConfig}
            className="glass-card w-full max-w-lg p-6 border border-border shadow-none space-y-5"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-lg font-heading font-bold text-card-title">
                Configure Test Structure
              </h3>
              <button
                type="button"
                onClick={() => setEditingConfig(null)}
                className="p-1.5 rounded-lg border border-border text-module-label hover:text-foreground cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-module-label mb-1">
                  Test Name
                </label>
                <input
                  type="text"
                  value={editingConfig.testName}
                  onChange={(e) =>
                    setEditingConfig({ ...editingConfig, testName: e.target.value })
                  }
                  className="w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-module-label mb-1">
                  Difficulty
                </label>
                <select
                  value={editingConfig.difficulty}
                  onChange={(e) =>
                    setEditingConfig({ ...editingConfig, difficulty: e.target.value })
                  }
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-sm text-foreground"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-module-label mb-1">
                  Duration (Minutes)
                </label>
                <input
                  type="number"
                  min={1}
                  value={editingConfig.duration}
                  onChange={(e) =>
                    setEditingConfig({ ...editingConfig, duration: Number(e.target.value) })
                  }
                  className="w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-module-label mb-1">
                  Negative Marking
                </label>
                <input
                  type="number"
                  step="0.05"
                  min={0}
                  value={editingConfig.negativeMarking}
                  onChange={(e) =>
                    setEditingConfig({
                      ...editingConfig,
                      negativeMarking: Number(e.target.value),
                    })
                  }
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-border">
              <p className="text-[10px] font-black uppercase tracking-widest text-module-label">
                Section Question Counts
              </p>
              {editingConfig.sections.map((sec, idx) => (
                <div
                  key={sec.sectionId}
                  className="flex items-center justify-between gap-3 bg-background/50 border border-border rounded-xl px-3.5 py-2.5"
                >
                  <span className="text-xs font-bold text-foreground">
                    {sec.sectionName}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={sec.questionCount}
                    onChange={(e) => {
                      const count = Math.max(1, Number(e.target.value));
                      const nextSections = [...editingConfig.sections];
                      nextSections[idx] = {
                        ...sec,
                        questionCount: count,
                        difficultyMix: {
                          easy: Math.ceil(count * 0.4),
                          medium: Math.floor(count * 0.4),
                          hard: Math.max(0, count - Math.ceil(count * 0.4) - Math.floor(count * 0.4)),
                        },
                      };
                      const totalMarks = nextSections.reduce(
                        (sum, s) => sum + s.questionCount,
                        0
                      );
                      setEditingConfig({
                        ...editingConfig,
                        sections: nextSections,
                        maxMarks: totalMarks,
                      });
                    }}
                    className="!w-24 !py-1.5 text-center"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingConfig(null)}
                className="px-4 py-2.5 rounded-xl border border-border text-xs font-bold text-secondary-text cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingConfig}
                className="btn-primary !px-5 !py-2.5 !rounded-xl !text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Check size={14} />
                <span>{savingConfig ? "Saving..." : "Save Configuration"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default MockCompanyPage;
