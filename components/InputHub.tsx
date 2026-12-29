"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Zap, Trash2, ChevronRight } from "lucide-react";
import { DEMO_PRESETS } from "../lib/demos";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onScan: () => void;
  isScanning: boolean;
}

export default function InputHub({ value, onChange, onScan, isScanning }: Props) {
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const loadPreset = (key: keyof typeof DEMO_PRESETS) => {
    setActivePreset(key);
    onChange(DEMO_PRESETS[key].text);
  };

  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-5">
      {/* Preset Buttons */}
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-500">
          Quick-Load Demo Presets
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {(Object.entries(DEMO_PRESETS) as [keyof typeof DEMO_PRESETS, (typeof DEMO_PRESETS)[keyof typeof DEMO_PRESETS]][]).map(
            ([key, preset]) => (
              <motion.button
                key={key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => loadPreset(key)}
                className={`group relative flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                  activePreset === key
                    ? "border-emerald-500/40 bg-emerald-500/10 shadow-lg shadow-emerald-500/5"
                    : "border-bg-border bg-bg-surface hover:border-slate-600"
                }`}
              >
                <span className="text-2xl">{preset.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-sm font-600 text-slate-200">{preset.label}</p>
                  <p className="font-mono text-[11px] text-slate-500">{preset.description}</p>
                </div>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    activePreset === key ? "translate-x-0.5 text-emerald-400" : "text-slate-600 group-hover:text-slate-400"
                  }`}
                />
              </motion.button>
            )
          )}
        </div>
      </div>

      {/* Textarea */}
      <div className="relative">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-slate-500" />
            <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
              Paste Policy Text
            </span>
          </div>
          {wordCount > 0 && (
            <span className="font-mono text-[11px] text-slate-600">
              {wordCount.toLocaleString()} words
            </span>
          )}
        </div>
        <textarea
          value={value}
          onChange={(e) => {
            setActivePreset(null);
            onChange(e.target.value);
          }}
          rows={12}
          placeholder="Paste any Terms of Service, Privacy Policy, or EULA here…"
          className="w-full resize-none rounded-xl border border-bg-border bg-bg-surface p-4 font-mono text-sm text-slate-300 placeholder:text-slate-600 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 transition-all"
        />
        {value && (
          <button
            onClick={() => {
              onChange("");
              setActivePreset(null);
            }}
            className="absolute right-3 top-10 rounded-lg p-1.5 text-slate-600 hover:bg-bg-elevated hover:text-slate-400 transition-colors"
            title="Clear text"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Scan Button */}
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={onScan}
        disabled={!value.trim() || isScanning}
        className="relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-emerald-500 py-4 font-sans text-base font-600 text-bg-base shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isScanning ? (
          <>
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-bg-base/30 border-t-bg-base" />
            Scanning Policy…
          </>
        ) : (
          <>
            <Zap className="h-5 w-5" />
            Run X-Ray Scan
          </>
        )}
      </motion.button>
    </div>
  );
}
