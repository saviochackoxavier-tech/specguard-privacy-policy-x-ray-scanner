"use client";
import { motion } from "framer-motion";

interface CategoryScore {
  id: string;
  label: string;
  icon: string;
  score: number;
  riskCount: number;
  cautionCount: number;
}

interface Props {
  categories: CategoryScore[];
}

function scoreColor(score: number) {
  if (score >= 70) return { bar: "bg-emerald-500", text: "text-emerald-400" };
  if (score >= 45) return { bar: "bg-amber-500", text: "text-amber-400" };
  return { bar: "bg-red-500", text: "text-crimson-400" };
}

export default function CategoryBars({ categories }: Props) {
  return (
    <div className="space-y-4">
      {categories.map((cat, i) => {
        const { bar, text } = scoreColor(cat.score);
        return (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="group"
          >
            <div className="mb-1.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">{cat.icon}</span>
                <span className="font-sans text-xs font-500 text-slate-300">{cat.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {cat.riskCount > 0 && (
                  <span className="rounded px-1.5 py-0.5 font-mono text-[10px] text-crimson-400 bg-crimson-500/10 ring-1 ring-crimson-500/20">
                    {cat.riskCount} risk
                  </span>
                )}
                {cat.cautionCount > 0 && (
                  <span className="rounded px-1.5 py-0.5 font-mono text-[10px] text-amber-400 bg-amber-500/10 ring-1 ring-amber-500/20">
                    {cat.cautionCount} caution
                  </span>
                )}
                <span className={`font-mono text-xs font-500 ${text}`}>{cat.score}</span>
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-bg-elevated">
              <motion.div
                className={`h-full rounded-full ${bar}`}
                initial={{ width: 0 }}
                animate={{ width: `${cat.score}%` }}
                transition={{ delay: i * 0.08 + 0.2, duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
