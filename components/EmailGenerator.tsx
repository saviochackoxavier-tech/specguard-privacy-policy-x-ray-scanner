"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, Building2 } from "lucide-react";
import type { ScanResult } from "../lib/scanner";
import { generateOptOutEmail } from "../lib/emailGenerator";

interface Props {
  scanResult: ScanResult;
}

export default function EmailGenerator({ scanResult }: Props) {
  const [companyName, setCompanyName] = useState("");
  const [copied, setCopied] = useState(false);

  const emailText = generateOptOutEmail(companyName, scanResult);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(emailText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const riskCount = scanResult.clauses.filter((c) => c.level === "red").length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-xl border border-bg-border bg-bg-surface p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 ring-1 ring-amber-500/20">
            <Mail className="h-4.5 w-4.5 text-amber-400" strokeWidth={2} />
          </div>
          <div>
            <p className="font-sans text-sm font-600 text-slate-200">GDPR / DPDP Opt-Out Email</p>
            <p className="font-sans text-xs text-slate-500">
              Pre-filled with {riskCount} high-risk clause{riskCount !== 1 ? "s" : ""} found in your scan.
              Personalize the placeholders before sending.
            </p>
          </div>
        </div>
      </div>

      {/* Company name input */}
      <div>
        <label className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500">
          <Building2 className="h-3.5 w-3.5" />
          Company / Service Name
        </label>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="e.g. SocialMax, Google, OpenAI…"
          className="w-full rounded-xl border border-bg-border bg-bg-surface px-4 py-3 font-sans text-sm text-slate-300 placeholder:text-slate-600 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 transition-all"
        />
      </div>

      {/* Email preview */}
      <div className="relative">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-slate-500">Email Preview</span>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={copyEmail}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 font-sans text-xs font-500 transition-all ${
              copied
                ? "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30"
                : "bg-bg-elevated text-slate-400 hover:text-slate-200 ring-1 ring-bg-border hover:ring-slate-600"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" /> Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy Email
              </>
            )}
          </motion.button>
        </div>
        <pre className="max-h-[460px] overflow-y-auto rounded-xl border border-bg-border bg-bg-surface p-5 font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
          {emailText}
        </pre>
      </div>

      {/* Legal notice */}
      <div className="rounded-lg border border-bg-border bg-bg-surface/50 px-4 py-3 font-mono text-[11px] text-slate-600 leading-relaxed">
        ⚖️ This email cites GDPR Art. 15, 17 &amp; 21 and the Indian DPDP Act 2023. Under GDPR, controllers must respond
        within 30 days. Keep a copy of this email and any responses for your records.
      </div>
    </div>
  );
}
