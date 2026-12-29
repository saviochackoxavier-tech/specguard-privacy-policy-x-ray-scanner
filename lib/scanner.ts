export type RiskLevel = "red" | "amber" | "green";

export interface ClauseMatch {
  id: string;
  text: string;
  level: RiskLevel;
  category: string;
  explanation: string;
  recommendation: string;
}

export interface CategoryScore {
  id: string;
  label: string;
  icon: string;
  score: number; // 0–100, lower = riskier
  riskCount: number;
  cautionCount: number;
}

export interface ScanResult {
  privacyScore: number;
  grade: "A" | "B" | "C" | "D" | "F";
  verdict: string;
  verdictLevel: "safe" | "moderate" | "risky" | "dangerous";
  categories: CategoryScore[];
  clauses: ClauseMatch[];
}

interface RuleDefinition {
  pattern: RegExp;
  level: RiskLevel;
  category: string;
  explanation: string;
  recommendation: string;
}

const RULES: RuleDefinition[] = [
  // ── DATA SELLING & BROKERS ──────────────────────────────────────────────────
  {
    pattern: /\bshar[ei]\s+(your\s+)?(?:personal\s+)?(?:data|information)\s+with\s+third[\s-]part(?:y|ies)\b/gi,
    level: "red",
    category: "Data Selling & Brokers",
    explanation: "This clause permits sharing your personal data with external companies who may use, sell, or profile it without your direct consent.",
    recommendation: "Opt out if possible. Under GDPR Art. 21 or DPDP Act, you can object to this processing.",
  },
  {
    pattern: /\bsell\s+(?:your\s+)?(?:personal\s+)?(?:data|information)\b/gi,
    level: "red",
    category: "Data Selling & Brokers",
    explanation: "The company explicitly reserves the right to sell your personal information to data brokers or advertisers.",
    recommendation: "Exercise your 'Do Not Sell My Data' right under CCPA or submit a GDPR erasure request.",
  },
  {
    pattern: /\b(?:data|information)\s+broker(?:s)?\b/gi,
    level: "red",
    category: "Data Selling & Brokers",
    explanation: "The policy directly references data brokers — companies whose sole business is aggregating and reselling user profiles.",
    recommendation: "Request deletion from data brokers directly via their opt-out pages or via deleteme.com.",
  },
  {
    pattern: /\b(?:monetize|monetizing)\s+(?:your\s+)?(?:data|information|content|activity)\b/gi,
    level: "red",
    category: "Data Selling & Brokers",
    explanation: "The company derives revenue from your personal data or activity, likely through advertising or data licensing.",
    recommendation: "Review advertising settings and use the opt-out email generator to request data deletion.",
  },
  {
    pattern: /\b(?:trusted|select|partner)\s+(?:third[\s-]part(?:y|ies)|advertisers|partners)\b/gi,
    level: "amber",
    category: "Data Selling & Brokers",
    explanation: "Data is shared with 'trusted partners' — a vague term that may include ad networks and analytics providers.",
    recommendation: "Ask for the full list of third-party partners under GDPR Art. 15 (access request).",
  },
  {
    pattern: /\btargeted\s+(?:advertising|ads|marketing)\b/gi,
    level: "amber",
    category: "Data Selling & Brokers",
    explanation: "Your behavioral data is used to build an advertising profile and show you personalized ads.",
    recommendation: "Use browser privacy settings or opt-out of interest-based advertising at optout.aboutads.info.",
  },
  {
    pattern: /\bdo not\s+(?:sell|share)\s+(?:your\s+)?personal\s+(?:data|information)\b/gi,
    level: "green",
    category: "Data Selling & Brokers",
    explanation: "The company explicitly states it does not sell your personal information — a strong privacy commitment.",
    recommendation: "Verify this commitment is backed by a clear CCPA or GDPR compliance statement.",
  },
  // ── AI MODEL TRAINING ───────────────────────────────────────────────────────
  {
    pattern: /\btrain(?:ing)?\s+(?:our\s+)?(?:AI|machine\s+learning|ML|artificial\s+intelligence)\s+(?:models?|algorithms?|systems?)\b/gi,
    level: "red",
    category: "AI Model Training Rights",
    explanation: "Your content, messages, or usage data may be fed into AI training pipelines, potentially appearing in future model outputs.",
    recommendation: "Opt out of AI training in account settings if available. Submit a GDPR Art. 22 objection to automated processing.",
  },
  {
    pattern: /\bimprove\s+(?:our\s+)?(?:AI|models?|algorithms?|products?|services?)\s+using\s+(?:your\s+)?(?:data|content|interactions?)\b/gi,
    level: "red",
    category: "AI Model Training Rights",
    explanation: "The company uses your interactions to refine its AI models. This means your private conversations or uploads influence model behavior.",
    recommendation: "Check for an AI training opt-out toggle in privacy settings. If absent, request it via GDPR right to object.",
  },
  {
    pattern: /\b(?:machine\s+learning|AI)\s+(?:features?|capabilities?|improvements?)\b/gi,
    level: "amber",
    category: "AI Model Training Rights",
    explanation: "AI features likely rely on user data for training and personalization, though the extent of data use is unclear.",
    recommendation: "Request clarification on what data fuels these features under GDPR Art. 15.",
  },
  {
    pattern: /\byou\s+retain\s+ownership\s+of\s+(?:your\s+)?content\b/gi,
    level: "green",
    category: "AI Model Training Rights",
    explanation: "You keep ownership of content you upload — the company cannot freely repurpose it for AI training without additional consent.",
    recommendation: "Still review whether a separate AI training clause exists elsewhere in the policy.",
  },
  {
    pattern: /\bopt[- ]out\s+of\s+(?:AI|machine\s+learning|model)\s+training\b/gi,
    level: "green",
    category: "AI Model Training Rights",
    explanation: "The company provides an explicit AI training opt-out — a user-respecting practice that few platforms offer.",
    recommendation: "Exercise this opt-out immediately in your account settings.",
  },
  // ── AUTO-RENEWAL & BILLING TRAPS ────────────────────────────────────────────
  {
    pattern: /\bauto(?:matically)?[\s-]renew(?:s|ed|al)?\b/gi,
    level: "red",
    category: "Auto-Renewal & Billing Traps",
    explanation: "Your subscription renews automatically and your card is charged without explicit confirmation each cycle.",
    recommendation: "Set a calendar reminder before the renewal date. Cancel via account settings or contact billing support.",
  },
  {
    pattern: /\bno\s+refund(?:s)?\b/gi,
    level: "red",
    category: "Auto-Renewal & Billing Traps",
    explanation: "The company explicitly refuses refunds, even for accidental charges or unused subscription periods.",
    recommendation: "Dispute via your credit card's chargeback process if charged unfairly. Document all cancellation attempts.",
  },
  {
    pattern: /\bprice\s+(?:may\s+)?(?:change|increase|adjust)\b/gi,
    level: "amber",
    category: "Auto-Renewal & Billing Traps",
    explanation: "Prices can increase at the company's discretion. You may be notified by email, but continued use implies acceptance.",
    recommendation: "Monitor renewal emails carefully. Enable spending alerts on your payment method.",
  },
  {
    pattern: /\bcancell?ation\s+(?:fee|charge|penalty)\b/gi,
    level: "red",
    category: "Auto-Renewal & Billing Traps",
    explanation: "Early cancellation incurs a financial penalty, making it expensive to leave before the contract ends.",
    recommendation: "Calculate total exit cost before subscribing. Negotiate cancellation terms upfront.",
  },
  {
    pattern: /\bfree\s+trial\s+(?:automatically\s+)?converts?\b/gi,
    level: "amber",
    category: "Auto-Renewal & Billing Traps",
    explanation: "Free trials silently convert to paid plans. Charges begin without a separate confirmation step.",
    recommendation: "Set a reminder 2 days before trial expiry. Cancel before the deadline if not intending to subscribe.",
  },
  {
    pattern: /\bno\s+(?:hidden\s+)?fees?\b/gi,
    level: "green",
    category: "Auto-Renewal & Billing Traps",
    explanation: "The company commits to transparent, fee-free billing — a good sign of honest billing practices.",
    recommendation: "Still verify by checking the full pricing page and reviewing your first invoice.",
  },
  // ── RETENTION & DELETION FRICTION ───────────────────────────────────────────
  {
    pattern: /\bretain\s+(?:your\s+)?(?:data|information)\s+(?:for\s+)?(?:up\s+to\s+)?\d+\s+years?\b/gi,
    level: "amber",
    category: "Retention & Deletion Friction",
    explanation: "Your data is stored for a specified number of years, even after account deletion. Historical snapshots may persist.",
    recommendation: "Submit a deletion request and ask for confirmation that all retained copies are purged after the retention period.",
  },
  {
    pattern: /\bindefinitely\b/gi,
    level: "red",
    category: "Retention & Deletion Friction",
    explanation: "Data is retained indefinitely with no stated end date, meaning your information could exist in their systems forever.",
    recommendation: "File a formal GDPR Art. 17 erasure request. For India, invoke rights under DPDP Act 2023.",
  },
  {
    pattern: /\bbackup\s+(?:copies|systems?|servers?)\b/gi,
    level: "amber",
    category: "Retention & Deletion Friction",
    explanation: "Data may persist in backup systems even after deletion requests are honored, with no clear purge timeline.",
    recommendation: "Ask for a written confirmation specifying when backup copies containing your data will be overwritten.",
  },
  {
    pattern: /\bde-?identify|anonymize|aggregate(?:d)?\b/gi,
    level: "amber",
    category: "Retention & Deletion Friction",
    explanation: "Data is kept in 'anonymized' form after deletion. Research shows re-identification is often possible from aggregate datasets.",
    recommendation: "Request that anonymized derivatives referencing your activity are also purged.",
  },
  {
    pattern: /\b(?:you\s+may|you\s+can)\s+delete\s+(?:your\s+)?account\b/gi,
    level: "green",
    category: "Retention & Deletion Friction",
    explanation: "Users have a clear, accessible mechanism to delete their account — a positive data control feature.",
    recommendation: "Confirm deletion also covers all backup and analytics systems, not just the active account.",
  },
  {
    pattern: /\bright\s+to\s+(?:erasure|deletion|be\s+forgotten)\b/gi,
    level: "green",
    category: "Retention & Deletion Friction",
    explanation: "The policy explicitly acknowledges your right to erasure under GDPR or similar law — a legally compliant commitment.",
    recommendation: "Keep a record of your erasure request and the company's response for audit purposes.",
  },
  // ── ARBITRATION & LEGAL WAIVERS ─────────────────────────────────────────────
  {
    pattern: /\bclass\s+action\s+waiver\b/gi,
    level: "red",
    category: "Arbitration & Legal Waivers",
    explanation: "You waive your right to participate in class action lawsuits. This protects the company from systemic accountability.",
    recommendation: "Some jurisdictions void class action waivers. Consult a consumer rights attorney if you experience harm.",
  },
  {
    pattern: /\bbinding\s+arbitration\b/gi,
    level: "red",
    category: "Arbitration & Legal Waivers",
    explanation: "Disputes must be resolved through private arbitration, not public courts. Arbitrators often favor repeat corporate clients.",
    recommendation: "Check if your jurisdiction allows opting out of arbitration clauses (usually within 30 days of account creation).",
  },
  {
    pattern: /\bwaive\s+(?:your\s+)?right\s+to\s+(?:a\s+)?(?:jury\s+trial|class\s+action)\b/gi,
    level: "red",
    category: "Arbitration & Legal Waivers",
    explanation: "You explicitly give up your right to a jury trial or collective action — significant legal protections are removed.",
    recommendation: "Look for an opt-out clause, typically sent by mail within 30 days of agreement.",
  },
  {
    pattern: /\bgoverning\s+law\s+(?:shall\s+be|is|will\s+be)\s+the\s+laws?\s+of\b/gi,
    level: "amber",
    category: "Arbitration & Legal Waivers",
    explanation: "Disputes are governed by laws of a specific jurisdiction which may be inconvenient or less favorable to you.",
    recommendation: "Be aware that filing a complaint may require dealing with courts or regulators in another jurisdiction.",
  },
  {
    pattern: /\blimitation\s+of\s+liability\b/gi,
    level: "amber",
    category: "Arbitration & Legal Waivers",
    explanation: "The company caps its financial liability, often to the amount you paid, limiting compensation for damages.",
    recommendation: "Understand the liability cap before using the service for critical or high-value tasks.",
  },
  {
    pattern: /\byou\s+(?:may|can)\s+opt\s+out\s+of\s+arbitration\b/gi,
    level: "green",
    category: "Arbitration & Legal Waivers",
    explanation: "An arbitration opt-out mechanism exists — you can preserve your right to sue in public court.",
    recommendation: "Exercise this opt-out immediately by following the instructions in the clause.",
  },
];

const CATEGORIES = [
  { id: "data-selling", label: "Data Selling & Brokers", icon: "💰" },
  { id: "ai-training", label: "AI Model Training Rights", icon: "🤖" },
  { id: "billing", label: "Auto-Renewal & Billing Traps", icon: "💳" },
  { id: "retention", label: "Retention & Deletion Friction", icon: "🗄️" },
  { id: "legal", label: "Arbitration & Legal Waivers", icon: "⚖️" },
];

function categoryId(label: string): string {
  if (label.includes("Data Selling")) return "data-selling";
  if (label.includes("AI Model")) return "ai-training";
  if (label.includes("Billing")) return "billing";
  if (label.includes("Retention")) return "retention";
  return "legal";
}

function letterGrade(score: number): "A" | "B" | "C" | "D" | "F" {
  if (score >= 80) return "A";
  if (score >= 65) return "B";
  if (score >= 50) return "C";
  if (score >= 35) return "D";
  return "F";
}

function verdictFromScore(score: number): { verdict: string; level: "safe" | "moderate" | "risky" | "dangerous" } {
  if (score >= 80) return { verdict: "Privacy-Respecting Policy", level: "safe" };
  if (score >= 60) return { verdict: "Moderate Risk — Review Carefully", level: "moderate" };
  if (score >= 40) return { verdict: "High Risk — Proceed With Caution", level: "risky" };
  return { verdict: "Dangerous — Severe Privacy Violations", level: "dangerous" };
}

export function scanPolicy(text: string): ScanResult {
  const clauses: ClauseMatch[] = [];
  const seen = new Set<string>();

  for (const rule of RULES) {
    rule.pattern.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = rule.pattern.exec(text)) !== null) {
      const matchText = match[0];
      const key = `${rule.category}::${matchText.toLowerCase().trim()}`;
      if (seen.has(key)) continue;
      seen.add(key);

      // extract surrounding context (up to 180 chars)
      const start = Math.max(0, match.index - 60);
      const end = Math.min(text.length, match.index + matchText.length + 120);
      const context = text.slice(start, end).replace(/\s+/g, " ").trim();

      clauses.push({
        id: `clause-${clauses.length}`,
        text: context,
        level: rule.level,
        category: rule.category,
        explanation: rule.explanation,
        recommendation: rule.recommendation,
      });
    }
  }

  // Category scoring
  const categoryMap = new Map<string, { red: number; amber: number; green: number }>();
  for (const c of CATEGORIES) {
    categoryMap.set(c.id, { red: 0, amber: 0, green: 0 });
  }
  for (const clause of clauses) {
    const id = categoryId(clause.category);
    const entry = categoryMap.get(id)!;
    entry[clause.level]++;
  }

  const categoryScores: CategoryScore[] = CATEGORIES.map((cat) => {
    const counts = categoryMap.get(cat.id)!;
    const redPenalty = counts.red * 20;
    const amberPenalty = counts.amber * 8;
    const greenBonus = counts.green * 10;
    const raw = Math.max(0, Math.min(100, 100 - redPenalty - amberPenalty + greenBonus));
    return {
      id: cat.id,
      label: cat.label,
      icon: cat.icon,
      score: Math.round(raw),
      riskCount: counts.red,
      cautionCount: counts.amber,
    };
  });

  const overallRaw =
    categoryScores.reduce((sum, c) => sum + c.score, 0) / categoryScores.length;
  const privacyScore = Math.round(Math.max(0, Math.min(100, overallRaw)));
  const { verdict, level: verdictLevel } = verdictFromScore(privacyScore);

  return {
    privacyScore,
    grade: letterGrade(privacyScore),
    verdict,
    verdictLevel,
    categories: categoryScores,
    clauses,
  };
}
