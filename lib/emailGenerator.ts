import type { ScanResult } from "./scanner";

export function generateOptOutEmail(
  companyName: string,
  scanResult: ScanResult
): string {
  const riskyClauses = scanResult.clauses.filter((c) => c.level === "red");
  const categories = [...new Set(riskyClauses.map((c) => c.category))];

  const clauseSummary = riskyClauses
    .slice(0, 5)
    .map((c, i) => `  ${i + 1}. [${c.category}] "${c.text.slice(0, 100)}..."`)
    .join("\n");

  const legalBases =
    "GDPR Article 17 (Right to Erasure), GDPR Article 21 (Right to Object), and applicable provisions of the Indian Digital Personal Data Protection Act 2023 (DPDP Act)";

  return `Subject: Formal Data Deletion & Processing Opt-Out Request — ${companyName || "[Company Name]"}

To Whom It May Concern at ${companyName || "[Company Name]"},

I am writing to formally exercise my data subject rights under ${legalBases}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUEST 1 — ERASURE (RIGHT TO BE FORGOTTEN)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

I request the immediate and complete deletion of all personal data associated with my account, including:

  • All profile and account data
  • All usage, behavioral, and analytics data
  • All content I have uploaded or generated
  • All data shared with third-party partners, brokers, or advertisers
  • All backup and archival copies
  • All derived or anonymized datasets linked to my activity

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUEST 2 — OPT-OUT OF DATA PROCESSING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

I object to the following processing activities identified in your Privacy Policy / Terms of Service:

${
  categories.length > 0
    ? categories.map((cat) => `  • ${cat}`).join("\n")
    : "  • Third-party data sharing\n  • Targeted advertising\n  • AI/ML model training"
}

Specific clauses that prompted this request:

${clauseSummary || "  • Multiple high-risk data processing clauses identified in your current policy."}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUEST 3 — AI TRAINING OPT-OUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

I explicitly withdraw any consent, express or implied, for the use of my personal data, content, or behavioral signals in training, fine-tuning, evaluating, or improving any artificial intelligence, machine learning, or large language model systems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUIRED CONFIRMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Please provide written confirmation of:

  1. Receipt of this request (within 72 hours)
  2. Identity of all third parties to whom my data has been disclosed
  3. Confirmation of erasure across all systems, including backups
  4. Estimated completion date (must comply within 30 days under GDPR)

Failure to respond within the statutory timeframe may result in a formal complaint filed with the relevant supervisory authority (ICO / EDPB / MeitY).

Yours sincerely,
[Your Full Name]
[Your Registered Email Address]
[Your Account ID or Username]
[Date: ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}]

---
This request was generated using SpecGuard Privacy Scanner — 100% Local Processing.
Privacy Score: ${scanResult.privacyScore}/100 (Grade ${scanResult.grade}) | ${riskyClauses.length} high-risk clause(s) detected.`;
}
