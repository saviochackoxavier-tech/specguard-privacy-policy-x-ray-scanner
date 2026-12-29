"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Lock, Cpu, Globe } from "lucide-react";
import Navbar from "../components/Navbar";
import InputHub from "../components/InputHub";
import ResultsDashboard from "../components/ResultsDashboard";
import TrustGallery from "../components/TrustGallery";
import { scanPolicy, type ScanResult } from "../lib/scanner";
import { IMAGES, PHOTO_CREDITS } from "../lib/images";

export default function Home() {
  const [policyText, setPolicyText] = useState("");
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedText, setScannedText] = useState("");

  const handleScan = () => {
    if (!policyText.trim()) return;
    setIsScanning(true);
    // Slight delay for perceived computation UX
    setTimeout(() => {
      const result = scanPolicy(policyText);
      setScanResult(result);
      setScannedText(policyText);
      setIsScanning(false);
      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0d0f12]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-bg-border">
        <img
          src={IMAGES.hero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0f12]/70 via-[#0d0f12]/80 to-[#0d0f12]" />
        <div className="relative mx-auto max-w-4xl px-6 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-emerald-400"
          >
            <Cpu className="h-3.5 w-3.5" />
            100% Client-Side Engine — Zero Data Sent
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-4 font-sans text-5xl font-extrabold leading-tight tracking-tight text-slate-100 sm:text-6xl"
          >
            Privacy Policy
            <br />
            <span className="text-emerald-400">X-Ray Scanner</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto mb-8 max-w-xl font-sans text-lg text-slate-400"
          >
            Paste any Terms of Service or Privacy Policy. Instantly surface hidden risks, AI training clauses,
            billing traps, and legal waivers — with plain-English explanations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {[
              { icon: ShieldCheck, label: "5-Category Risk Analysis" },
              { icon: Cpu, label: "Clause-Level Highlights" },
              { icon: Globe, label: "GDPR + DPDP Opt-Out Email" },
              { icon: Lock, label: "No Server. No Cookies." },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-bg-border bg-bg-surface/80 px-3 py-1.5 font-sans text-xs text-slate-400 backdrop-blur"
              >
                <Icon className="h-3.5 w-3.5 text-emerald-400" strokeWidth={2} />
                {label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main layout */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className={`gap-8 ${scanResult ? "grid grid-cols-1 lg:grid-cols-2" : "mx-auto flex max-w-3xl flex-col"}`}>
          {/* Input panel */}
          <div className="h-fit rounded-2xl border border-bg-border bg-bg-surface p-6 shadow-xl shadow-black/20">
            <div className="mb-5 flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse-slow rounded-full bg-emerald-400" />
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Scanner Input
              </span>
            </div>
            <InputHub
              value={policyText}
              onChange={setPolicyText}
              onScan={handleScan}
              isScanning={isScanning}
            />
          </div>

          {/* Results panel */}
          <AnimatePresence>
            {scanResult && (
              <div id="results">
                <div className="mb-5 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
                    Scan Results
                  </span>
                </div>
                <ResultsDashboard result={scanResult} originalText={scannedText} />
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <TrustGallery />

      {/* Footer */}
      <footer className="border-t border-bg-border">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span className="font-sans text-sm font-semibold text-slate-400">
                Spec<span className="text-emerald-400">Guard</span>
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2">
              <Lock className="h-3.5 w-3.5 text-emerald-400" strokeWidth={2} />
              <span className="font-mono text-xs text-emerald-400/80">
                100% Local Processing — Your text never leaves your browser.
              </span>
            </div>
            <div className="flex gap-4 font-mono text-xs text-slate-600">
              <span>GDPR-aware</span>
              <span>·</span>
              <span>DPDP-aware</span>
              <span>·</span>
              <span>CCPA-aware</span>
            </div>
          </div>
          <p className="mt-6 text-center font-mono text-[10px] text-slate-600">{PHOTO_CREDITS}</p>
        </div>
      </footer>
    </div>
  );
}
