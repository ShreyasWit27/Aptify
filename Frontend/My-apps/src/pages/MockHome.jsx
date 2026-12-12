import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Clock,
  FileText,
  ArrowRight,
  RotateCcw,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Background3D from "../components/Background3D";
import CompanyBadge from "../components/CompanyBadge";
import Loader from "./Loader";
import { getCompanies, getMockHistory } from "../api/mock.api";

const DIFFICULTY_FILTERS = ["All Companies", "Easy", "Medium", "Hard"];

const DIFFICULTY_BADGE_STYLES = {
  Easy: "bg-primary/15 text-card-title border-primary/30",
  Medium: "bg-surface text-secondary-text border-border",
  Hard: "bg-surface text-foreground border-primary/50",
};

const formatDuration = (seconds) => {
  if (!seconds && seconds !== 0) return "—";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
};

const MockHome = () => {
  const [companies, setCompanies] = useState([]);
  const [history, setHistory] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All Companies");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const [companiesData, historyData] = await Promise.all([
          getCompanies(),
          getMockHistory(),
        ]);
        if (!mounted) return;
        setCompanies(companiesData?.companies || []);
        setHistory(historyData?.history || []);
      } catch (err) {
        console.error("Failed to load mock data:", err);
        if (mounted) setError("Unable to load mock test catalog right now.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredCompanies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return companies.filter((company) => {
      const matchesDifficulty =
        difficultyFilter === "All Companies" ||
        company.difficulty === difficultyFilter;
      const matchesQuery =
        !query ||
        company.name.toLowerCase().includes(query) ||
        (company.description || "").toLowerCase().includes(query);
      return matchesDifficulty && matchesQuery;
    });
  }, [companies, searchQuery, difficultyFilter]);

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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-20 space-y-10">
        {/* Header */}
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-card-title">
                Placement Practice Simulations
              </p>
              <h1 className="text-3xl md:text-5xl font-heading font-black tracking-tight text-foreground">
                COMPANY-BASED MOCK TESTS
              </h1>
              <p className="text-sm md:text-base text-secondary-text">
                Practice smarter. Prepare better. Crack your dream company.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-surface text-xs text-module-label shrink-0">
              <ShieldCheck size={15} className="text-card-title shrink-0" />
              <span>Unofficial practice simulations for placement prep</span>
            </div>
          </div>

          {/* Search & Difficulty Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              {DIFFICULTY_FILTERS.map((level) => {
                const active = difficultyFilter === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficultyFilter(level)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-surface text-secondary-text border-border hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-module-label pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search companies..."
                className="w-full !pl-10 !pr-4 !py-2.5 !rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-module-label"
              />
            </div>
          </div>
        </header>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-surface px-4 py-3 text-xs font-semibold text-rose-400">
            {error}
          </div>
        )}

        {/* Company Cards Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-1 h-4 bg-card-title rounded-full" />
              <h2 className="text-[11px] font-black uppercase tracking-[0.35em] text-secondary-text">
                Featured Companies
              </h2>
            </div>
            <span className="text-xs font-semibold text-module-label">
              {filteredCompanies.length}{" "}
              {filteredCompanies.length === 1 ? "company" : "companies"}
            </span>
          </div>

          {filteredCompanies.length === 0 ? (
            <div className="glass-card p-10 text-center border border-border shadow-none space-y-3">
              <p className="text-sm font-semibold text-foreground">
                No companies match your search or difficulty filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setDifficultyFilter("All Companies");
                }}
                className="text-xs font-bold text-card-title hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredCompanies.map((company) => {
                const badgeClass =
                  DIFFICULTY_BADGE_STYLES[company.difficulty] ||
                  DIFFICULTY_BADGE_STYLES.Medium;

                return (
                  <div
                    key={company.companyId}
                    className="glass-card p-6 border border-border hover:border-primary/60 shadow-none flex flex-col justify-between gap-5 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <CompanyBadge
                          name={company.name}
                          shortCode={company.shortCode}
                          logoUrl={company.logoUrl}
                        />
                        <span
                          className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${badgeClass}`}
                        >
                          {company.difficulty}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-xl font-heading font-bold text-card-title tracking-tight">
                          {company.name}
                        </h3>
                        <p className="text-xs text-secondary-text leading-relaxed line-clamp-3">
                          {company.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-border">
                      <div className="flex items-center justify-between text-xs text-module-label">
                        <span className="inline-flex items-center gap-1.5">
                          <FileText size={13} className="text-card-title" />
                          <strong className="text-foreground">
                            {company.availableTests}
                          </strong>{" "}
                          Mock Tests
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock size={13} className="text-card-title" />
                          Up to {company.duration}m
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/mock/company/${company.companyId}`)
                        }
                        className="btn-primary w-full !py-2.5 !rounded-xl !text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Explore Tests</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* User Test History */}
        <section className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <RotateCcw size={15} className="text-card-title" />
              <h2 className="text-[11px] font-black uppercase tracking-[0.35em] text-secondary-text">
                Your Test History
              </h2>
            </div>
            <span className="text-xs font-semibold text-module-label">
              {history.length} {history.length === 1 ? "attempt" : "attempts"}
            </span>
          </div>

          {history.length === 0 ? (
            <div className="glass-card p-8 text-center border border-border shadow-none">
              <p className="text-sm text-secondary-text">
                You have not completed any mock tests yet. Select a company above to get started.
              </p>
            </div>
          ) : (
            <div className="glass-card border border-border shadow-none overflow-hidden divide-y divide-border">
              {history.map((attempt) => (
                <div
                  key={attempt.mockAttemptId}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-background/30 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <CompanyBadge
                      name={attempt.company?.name || "Mock"}
                      shortCode={attempt.company?.shortCode}
                      logoUrl={attempt.company?.logoUrl}
                      size="sm"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-bold text-foreground truncate">
                        {attempt.testName}
                      </p>
                      <p className="text-xs text-module-label">
                        {attempt.submittedAt
                          ? new Date(attempt.submittedAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-module-label">
                        Score
                      </p>
                      <p className="text-sm font-black text-card-title">
                        {attempt.score}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-module-label">
                        Accuracy
                      </p>
                      <p className="text-sm font-black text-foreground">
                        {attempt.accuracy}%
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-module-label">
                        Time Taken
                      </p>
                      <p className="text-sm font-bold text-secondary-text">
                        {formatDuration(attempt.durationTaken)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/mock/${attempt.mockAttemptId}/result`)
                      }
                      className="px-3.5 py-2 rounded-xl border border-border bg-background/60 hover:border-primary/60 text-xs font-bold text-card-title hover:text-foreground inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Review</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default MockHome;
