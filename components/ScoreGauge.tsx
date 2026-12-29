"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  score: number;
  grade: string;
  verdict: string;
  verdictLevel: string;
}

const verdictColors = {
  safe: { text: "text-emerald-400", bg: "bg-emerald-500/15", border: "border-emerald-500/30", ring: "#10b981" },
  moderate: { text: "text-amber-400", bg: "bg-amber-500/15", border: "border-amber-500/30", ring: "#f59e0b" },
  risky: { text: "text-orange-400", bg: "bg-orange-500/15", border: "border-orange-500/30", ring: "#f97316" },
  dangerous: { text: "text-crimson-400", bg: "bg-crimson-500/15", border: "border-crimson-500/30", ring: "#ef4444" },
};

export default function ScoreGauge({ score, grade, verdict, verdictLevel }: Props) {
  const [animScore, setAnimScore] = useState(0);

  const level = verdictLevel as keyof typeof verdictColors;
  const colors = verdictColors[level] ?? verdictColors.moderate;

  // Animate score counter
  useEffect(() => {
    setAnimScore(0);
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * score);
      setAnimScore(start);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [score]);

  // SVG gauge
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const fraction = score / 100;
  const dashOffset = circumference * (1 - fraction * 0.75); // 270° arc
  const strokeDash = circumference * 0.75;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Gauge SVG */}
      <div className="relative">
        <svg width="160" height="130" viewBox="0 0 160 130">
          {/* Track */}
          <circle
            cx="80"
            cy="90"
            r={radius}
            fill="none"
            stroke="#1a1e26"
            strokeWidth="12"
            strokeDasharray={`${strokeDash} ${circumference}`}
            strokeDashoffset={circumference * 0.125}
            strokeLinecap="round"
            transform="rotate(135 80 90)"
          />
          {/* Fill */}
          <motion.circle
            cx="80"
            cy="90"
            r={radius}
            fill="none"
            stroke={colors.ring}
            strokeWidth="12"
            strokeDasharray={`${strokeDash} ${circumference}`}
            strokeLinecap="round"
            transform="rotate(135 80 90)"
            initial={{ strokeDashoffset: circumference * 0.75 + circumference * 0.125 }}
            animate={{ strokeDashoffset: dashOffset + circumference * 0.125 }}
            transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </svg>

        {/* Score number */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pb-4">
          <span className={`font-sans text-5xl font-800 tabular-nums ${colors.text}`}>
            {animScore}
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-slate-500">/ 100</span>
        </div>
      </div>

      {/* Grade badge */}
      <div className="flex flex-col items-center gap-3">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${colors.border} ${colors.bg} shadow-lg`}
        >
          <span className={`font-sans text-2xl font-800 ${colors.text}`}>{grade}</span>
        </div>
        <span
          className={`rounded-full border px-4 py-1.5 font-sans text-sm font-500 ${colors.border} ${colors.bg} ${colors.text}`}
        >
          {verdict}
        </span>
      </div>
    </div>
  );
}
