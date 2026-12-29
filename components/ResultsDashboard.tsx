"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Eye, Mail, ChevronDown } from "lucide-react";
import type { ScanResult } from "../lib/scanner";
import ScoreGauge from "./ScoreGauge";
import CategoryBars from "./CategoryBars";
import XRayViewer from "./XRayViewer";
import EmailGenerator from "./EmailGenerator";

interface Props {
  result: ScanResult;
  originalText: string;
}

type Tab = "dashboard" | "xray" | "email";

const TABS: { id: Tab; label: string; icon: typeof BarChart3 }[] = [
  { id: "dashboard", label: "Score Dashboard", icon: BarChart3 },
  { id: "xray", label: "X-Ray Viewer", icon: Eye },
  { id: "email", label: "Opt-Out Email", icon: Mail },
];

export default function ResultsDashboard({ result, originalText }: Props) {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [showAllClauses, setShowAllClauses] = useState(false);

  const riskCount = result.clauses.filter((c) => c.level === "red").length;
  const cautionCount = result.clauses.filter((c) => c.level === "amber").length;
  const goodCount = result.clauses.filter((c) => c.level === "green").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "High Risk", value: riskCount, color: "text-crimson-400", bg: "bg-crimson-500/10 border-crimson-500/20" },
          { label: "Caution", value: cautionCount, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
          { label: "Good Practice", value: goodCount, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-xl border p-3 text-center ${stat.bg}`}>
            <p className={`font-sans text-2xl font-800 ${stat.color}`}>{stat.value}</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tab nav */}
      <div className="flex gap-1 rounded-xl border border-bg-border bg-bg-surface p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 font-sans text-sm font-500 transition-all ${
              tab === t.id
                ? "bg-bg-elevated text-slate-200 shadow-sm"
                : "text-slate-500 hover:text-slate-400"
            }`}
          >
            <t.icon className="h-4 w-4" strokeWidth={2} />
            <span className="hidden sm:block">{t.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div>
        {tab === "dashboard" && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-bg-border bg-bg-surface p-6">
              <ScoreGauge
                score={result.privacyScore}
                grade={result.grade}
                verdict={result.verdict}
                verdictLevel={result.verdictLevel}
              />
            </div>
            <div className="rounded-2xl border border-bg-border bg-bg-surface p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">
                Category Breakdown
              </p>
              <CategoryBars categories={result.categories} />
            </div>

            {/* Clause list */}
            <div className="rounded-2xl border border-bg-border bg-bg-surface p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">
                Detected Clauses ({result.clauses.length})
              </p>
              <div className="space-y-3">
                {(showAllClauses ? result.clauses : result.clauses.slice(0, 4)).map((clause) => (
                  <div
                    key={clause.id}
                    className={`rounded-lg border p-3 ${
                      clause.level === "red"
                        ? "border-crimson-500/20 bg-crimson-500/5"
                        : clause.level === "amber"
                        ? "border-amber-500/20 bg-amber-500/5"
                        : "border-emerald-500/20 bg-emerald-500/5"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-500 ${
                          clause.level === "red"
                            ? "bg-crimson-500/20 text-crimson-400"
                            : clause.level === "amber"
                            ? "bg-amber-500/20 text-amber-400"
                            : "bg-emerald-500/20 text-emerald-400"
                        }`}
                      >
                        {clause.level === "red" ? "HIGH RISK" : clause.level === "amber" ? "CAUTION" : "GOOD"}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">{clause.category}</span>
                    </div>
                    <p className="font-mono text-xs text-slate-400 line-clamp-2">{clause.text}</p>
                  </div>
                ))}
              </div>
              {result.clauses.length > 4 && (
                <button
                  onClick={() => setShowAllClauses((v) => !v)}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-bg-border py-2.5 font-sans text-xs text-slate-500 hover:text-slate-400 transition-colors"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${showAllClauses ? "rotate-180" : ""}`}
                  />
                  {showAllClauses ? "Show less" : `Show all ${result.clauses.length} clauses`}
                </button>
              )}
            </div>
          </motion.div>
        )}

        {tab === "xray" && (
          <motion.div
            key="xray"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-bg-border bg-bg-surface p-6"
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">
              Annotated Policy Text — Click highlights for explanations
            </p>
            <XRayViewer originalText={originalText} clauses={result.clauses} />
          </motion.div>
        )}

        {tab === "email" && (
          <motion.div
            key="email"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-bg-border bg-bg-surface p-6"
          >
            <EmailGenerator scanResult={result} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
