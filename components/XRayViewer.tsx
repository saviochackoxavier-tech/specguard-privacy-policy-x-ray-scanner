"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertTriangle, AlertCircle, CheckCircle, Lightbulb } from "lucide-react";
import type { ClauseMatch } from "../lib/scanner";

interface Props {
  originalText: string;
  clauses: ClauseMatch[];
}

interface Token {
  text: string;
  clause: ClauseMatch | null;
}

function buildTokens(originalText: string, clauses: ClauseMatch[]): Token[] {
  if (!clauses.length) return [{ text: originalText, clause: null }];

  // Map each character position to a clause
  const charMap = new Map<number, ClauseMatch>();

  for (const clause of clauses) {
    const idx = originalText.indexOf(clause.text);
    if (idx === -1) continue;
    for (let i = idx; i < idx + clause.text.length; i++) {
      if (!charMap.has(i)) charMap.set(i, clause);
    }
  }

  const tokens: Token[] = [];
  let i = 0;
  while (i < originalText.length) {
    if (charMap.has(i)) {
      const clause = charMap.get(i)!;
      tokens.push({ text: clause.text, clause });
      i += clause.text.length;
    } else {
      let j = i + 1;
      while (j < originalText.length && !charMap.has(j)) j++;
      tokens.push({ text: originalText.slice(i, j), clause: null });
      i = j;
    }
  }
  return tokens;
}

const levelConfig = {
  red: {
    className: "highlight-red",
    icon: AlertTriangle,
    iconColor: "text-crimson-400",
    badge: "bg-crimson-500/15 border-crimson-500/30 text-crimson-400",
    label: "High Risk",
  },
  amber: {
    className: "highlight-amber",
    icon: AlertCircle,
    iconColor: "text-amber-400",
    badge: "bg-amber-500/15 border-amber-500/30 text-amber-400",
    label: "Caution",
  },
  green: {
    className: "highlight-green",
    icon: CheckCircle,
    iconColor: "text-emerald-400",
    badge: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
    label: "Good Practice",
  },
};

export default function XRayViewer({ originalText, clauses }: Props) {
  const [activeClause, setActiveClause] = useState<ClauseMatch | null>(null);

  const tokens = buildTokens(originalText, clauses);

  const handleClick = useCallback(
    (clause: ClauseMatch) => {
      setActiveClause(activeClause?.id === clause.id ? null : clause);
    },
    [activeClause]
  );

  return (
    <div className="relative">
      {/* Legend */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-slate-600">Legend:</span>
        {(["red", "amber", "green"] as const).map((level) => {
          const cfg = levelConfig[level];
          const count = clauses.filter((c) => c.level === level).length;
          return (
            <span
              key={level}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] ${cfg.badge}`}
            >
              <cfg.icon className={`h-3 w-3 ${cfg.iconColor}`} strokeWidth={2.5} />
              {cfg.label} ({count})
            </span>
          );
        })}
      </div>

      {/* Text */}
      <div className="max-h-[520px] overflow-y-auto rounded-xl border border-bg-border bg-bg-surface p-5 font-mono text-sm leading-relaxed text-slate-300">
        {tokens.map((token, idx) => {
          if (!token.clause) {
            return (
              <span key={idx} className="whitespace-pre-wrap">
                {token.text}
              </span>
            );
          }
          const cfg = levelConfig[token.clause.level];
          const isActive = activeClause?.id === token.clause.id;
          return (
            <span
              key={idx}
              className={`${cfg.className} ${isActive ? "highlight-active" : ""}`}
              onClick={() => handleClick(token.clause!)}
              title={`${cfg.label}: Click for explanation`}
            >
              {token.text}
            </span>
          );
        })}
      </div>

      {/* Explanation Card */}
      <AnimatePresence>
        {activeClause && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="mt-4 rounded-xl border border-bg-border bg-bg-elevated p-5 shadow-xl"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {(() => {
                  const cfg = levelConfig[activeClause.level];
                  return (
                    <>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-500 ${cfg.badge}`}
                      >
                        <cfg.icon className={`h-3 w-3 ${cfg.iconColor}`} strokeWidth={2.5} />
                        {cfg.label}
                      </span>
                      <span className="font-mono text-xs text-slate-500">{activeClause.category}</span>
                    </>
                  );
                })()}
              </div>
              <button
                onClick={() => setActiveClause(null)}
                className="rounded-lg p-1 text-slate-600 hover:bg-bg-border hover:text-slate-400 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-3 rounded-lg border border-bg-border bg-bg-surface/50 px-3 py-2">
              <p className="font-mono text-xs text-slate-400 line-clamp-2">{activeClause.text}</p>
            </div>

            <div className="mb-3 space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-600">What this means</p>
              <p className="font-sans text-sm text-slate-300 leading-relaxed">{activeClause.explanation}</p>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" strokeWidth={2} />
              <p className="font-sans text-sm text-amber-200/80 leading-relaxed">{activeClause.recommendation}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
