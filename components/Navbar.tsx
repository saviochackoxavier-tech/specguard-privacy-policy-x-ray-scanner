"use client";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-bg-border bg-bg-base/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-500/30">
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" strokeWidth={2} />
          </div>
          <span className="font-sans text-lg font-700 tracking-tight text-slate-100">
            Spec<span className="text-emerald-400">Guard</span>
          </span>
          <span className="ml-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-500 uppercase tracking-widest text-emerald-400 ring-1 ring-emerald-500/20">
            X-Ray
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1.5 rounded-full border border-bg-border bg-bg-surface px-3 py-1.5 font-mono text-[11px] text-slate-500 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
            Local Engine v2.4
          </span>
        </div>
      </div>
    </nav>
  );
}
