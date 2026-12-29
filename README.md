# SpecGuard — Privacy Policy & Terms of Service X-Ray Scanner

> **100% Client-Side Engine · Zero Data Sent · GDPR, DPDP & CCPA-Aware**

**SpecGuard** is a modern, dark-mode **Privacy Policy & Terms of Service X-Ray Scanner** built with **Next.js, React, TypeScript, and Tailwind CSS**. Paste any Terms of Service, Privacy Policy, or SaaS agreement and instantly surface hidden risks—data selling, AI model training rights, auto-renewal billing traps, retention friction, and legal waivers—with plain-English explanations and an automated opt-out email generator.

---

## Table of Contents
1. [What Is SpecGuard?](#what-is-specguard)
2. [Purpose & Problem Statement](#purpose--problem-statement)
3. [Project Structure](#project-structure)
4. [System Architecture & Flowchart](#system-architecture--flowchart)
5. [Core Features](#core-features)
6. [Deep Dive: 3 Key Features Explained](#deep-dive-3-key-features-explained)
7. [Real-World Case Studies](#real-world-case-studies)
8. [Security & Privacy Design](#security--privacy-design)
9. [Getting Started](#getting-started)
10. [Legal Disclaimer & Credits](#legal-disclaimer--credits)
11. [License](#license)

---

## What Is SpecGuard?

Nobody reads the fine print before tapping **"I agree."** SpecGuard solves that by acting as a fast, zero-knowledge **policy X-Ray scanner** directly in your browser. It parses raw legal text locally, calculates a **0–100 Privacy Health Score (Grade A–F)** across five risk pillars, highlights risky clauses inline, and drafts a tailored **GDPR / DPDP Data Deletion & Opt-Out email** in one click.

---

## Purpose & Problem Statement

Modern Terms of Service and Privacy Policies routinely bury high-impact clauses inside thousands of words of dense legalese:
* **Data Monetization:** Quietly sharing or selling personal data to advertisers and data brokers.
* **AI Training Rights:** Granting perpetual, irrevocable licenses to train machine learning models on user content.
* **Billing & Cancellation Traps:** Auto-renewals, non-refundable periods, and hidden cancellation fees.
* **Deletion Friction:** Retaining personal data indefinitely even after account closure.
* **Forced Legal Waivers:** Binding arbitration clauses and class-action waivers.

**SpecGuard’s purpose** is to give everyday users, developers, and small teams immediate transparency **without uploading sensitive documents or contracts to any external server.**

---

## Project Structure

```text
specguard-privacy-policy-x-ray-scanner/
├── app/
│   ├── globals.css               # Global Tailwind styles & theme variables
│   ├── layout.tsx                # Root layout & metadata (hydration-safe)
│   └── page.tsx                  # Main application entry point
├── components/
│   ├── CategoryBars.tsx          # 5-pillar risk breakdown progress bars
│   ├── EmailGenerator.tsx        # One-click GDPR / DPDP opt-out email builder
│   ├── InputHub.tsx              # Policy editor + 3 quick-load demo presets
│   ├── Navbar.tsx                # Top navigation & local engine badge
│   ├── ResultsDashboard.tsx      # Unified dashboard (Score, X-Ray, Email tabs)
│   ├── ScoreGauge.tsx            # Animated 0–100 Privacy Score gauge & grade
│   ├── TrustGallery.tsx          # "Who reads the fine print?" editorial section
│   └── XRayViewer.tsx            # Interactive JSX-safe clause highlighter
├── lib/
│   ├── demos.ts                  # Built-in demo presets (Risky, Average, Privacy-First)
│   ├── emailGenerator.ts         # Dynamic opt-out email template engine
│   ├── images.ts                 # Stock visual references & attribution
│   └── scanner.ts                # 100% client-side 5-category risk scanner engine
├── next.config.mjs               # Next.js configuration
├── package.json                  # Dependencies & scripts
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.js            # Tailwind CSS theme configuration
└── tsconfig.json                 # TypeScript configuration
```

---

## System Architecture & Flowchart

SpecGuard operates on a **zero-server, client-side pipeline**. User text never leaves the browser tab.

```mermaid
flowchart TD
    A[User Pastes Policy or Selects Demo Preset] --> B[InputHub Component]
    B --> C[lib/scanner.ts - Client-Side Engine]
    
    C --> D1[Data Selling & Brokers]
    C --> D2[AI Model Training Rights]
    C --> D3[Auto-Renewal & Billing Traps]
    C --> D4[Retention & Deletion Friction]
    C --> D5[Arbitration & Legal Waivers]
    
    D1 & D2 & D3 & D4 & D5 --> E[Risk Aggregation & Scoring]
    
    E --> F[ScoreGauge: 0-100 Score & Grade A-F]
    E --> G[CategoryBars: 5-Pillar Breakdown]
    E --> H[XRayViewer: Color-Coded JSX Highlights]
    E --> I[EmailGenerator: GDPR / DPDP Opt-Out Draft]
```

---

## Core Features

* **Input Hub with 3 One-Click Demo Presets:** Instantly test the scanner with *Risky Social App (SocialMax Platform)*, *Average SaaS*, and *Privacy-First Tool (Vaultly Notes)*—or paste any custom policy.
* **100% Client-Side 5-Category Risk Engine:** Zero API calls, zero latency, and zero cookies.
* **Visual Privacy Score Dashboard:** Animated 0–100 Privacy Score gauge, letter grade (`A–F`), verdict badge, and category-level score breakdown.
* **Interactive X-Ray Clause Highlighter:** Color-coded inline text highlights (`High Risk` in red, `Caution` in amber, `Good Practice` in emerald) with plain-English tooltips.
* **One-Click Opt-Out Email Generator:** Automatically drafts a formal GDPR / DPDP data deletion and opt-out request referencing the exact findings from the scan.

---

## Deep Dive: 3 Key Features Explained

### 1. Client-Side 5-Pillar Risk Scanner (`lib/scanner.ts`)
Instead of sending legal text to a cloud LLM (which raises privacy concerns of its own), SpecGuard runs a deterministic rule-based scanner entirely inside the browser. It scans text across five weighted categories:
* **Data Selling & Brokers** (advertising partners, monetization, third-party brokers)
* **AI Model Training Rights** (perpetual licenses, machine learning ingestion, lack of opt-out)
* **Auto-Renewal & Billing Traps** (non-refundable terms, short trial conversion windows, cancellation fees)
* **Retention & Deletion Friction** (indefinite retention, multi-year backup storage, permanent anonymized copies)
* **Arbitration & Legal Waivers** (binding arbitration, class-action waivers, liability caps)

### 2. Interactive X-Ray Viewer (`components/XRayViewer.tsx`)
Traditional text highlighters often inject raw HTML strings using `dangerouslySetInnerHTML`, which creates Cross-Site Scripting (XSS) vulnerabilities when parsing untrusted text. SpecGuard splits the policy text into safe React JSX tokens and wraps flagged clauses in interactive, color-coded elements—allowing users to click any highlighted sentence to read a plain-English *"What this actually means"* explanation.

### 3. Automated GDPR / DPDP Opt-Out Email Generator (`components/EmailGenerator.tsx` & `lib/emailGenerator.ts`)
Most privacy tools stop at warning you. SpecGuard turns findings into action by dynamically assembling a polite, structured email citing the specific risky practices detected in the scan—ready to copy and send to a company's Data Protection Officer (DPO) under frameworks like **GDPR**, **India's DPDP Act**, and **CCPA**.

---

## Real-World Case Studies

### Case Study 1: Vetting a High-Risk Social Platform (*SocialMax Platform* Demo)
* **Scenario:** An everyday user is about to sign up for a new social app and wants to know what happens to their photos, messages, and location data before tapping "I Agree."
* **How SpecGuard Solves It:**
  1. The user pastes the policy (or clicks the **Risky Social App** preset) and hits **Run X-Ray Scan**.
  2. SpecGuard immediately returns a **44 / 100 (Grade D — High Risk)** verdict with **10 High Risk**, **10 Caution**, and **0 Good Practice** flags.
  3. **Data Selling & Brokers** scores **24/100**, exposing clauses allowing data sales to brokers and monetization through advertisers.
  4. **Auto-Renewal & Billing Traps** scores **32/100**, surfacing a $25 early cancellation fee and a 24-hour auto-converting free trial.
  5. **Outcome:** The user skips signing up—or uses the **Opt-Out Email** tab to immediately send a data deletion request.

### Case Study 2: Small Team SaaS Vendor Screening Before Onboarding
* **Scenario:** A startup founder or small team is evaluating a new SaaS productivity tool to store internal documents and client notes.
* **How SpecGuard Solves It:**
  1. The founder pastes the vendor's Terms of Service into SpecGuard's **Input Hub**.
  2. Using the **X-Ray Viewer** and **Category Breakdown**, the founder checks **AI Model Training Rights** and **Retention & Deletion Friction** in under 10 seconds to ensure the vendor does not claim a perpetual license to train models on company uploads or keep backups for 7 years after cancellation.
  3. **Outcome:** Faster, safer SaaS procurement with zero external data exposure.

---

## Security & Privacy Design

* **Zero Data Transmission:** All parsing, scoring, highlighting, and email generation execute strictly in browser memory (`No Server. No Cookies.`).
* **XSS-Safe Rendering:** Built with pure React JSX token rendering—no `dangerouslySetInnerHTML`.
* **Hydration-Safe Root Layout:** Includes `suppressHydrationWarning` on root tags in `app/layout.tsx` to prevent harmless browser extension attribute conflicts.
* **Known Limitation (Roadmap):** The current rule-based scanner (`v2.4`) uses keyword/pattern matching and may occasionally flag negated phrases (e.g., *"We do not sell your data"*) as matches. Future versions will add sentence-level negation detection and snippet deduplication.

---

## Getting Started

### Prerequisites
* Node.js 18+ and `npm`

### Local Installation
```bash
# 1. Clone the repository
git clone [https://github.com/saviochackoxavier-tech/specguard-privacy-policy-x-ray-scanner.git](https://github.com/saviochackoxavier-tech/specguard-privacy-policy-x-ray-scanner.git)

# 2. Navigate into the project directory
cd specguard-privacy-policy-x-ray-scanner

# 3. Install dependencies
npm install

# 4. Run the development server
npm run dev
```
Open `http://localhost:3000` in your browser to use SpecGuard locally.

---

## Legal Disclaimer & Credits

### Legal Disclaimer
SpecGuard is an **informational and educational software tool** built to help users quickly spot common privacy and contractual patterns. It **does not constitute legal advice**, create an attorney-client relationship, or guarantee legal compliance with GDPR, India's Digital Personal Data Protection (DPDP) Act, CCPA, or any other jurisdiction. Always consult a qualified legal professional for binding legal interpretation.

### Photo Credits
Stock photography displayed in the editorial showcase is sourced via Openverse under Creative Commons licenses:
* Photo by **dalecruse** (CC BY 2.0)
* Photo by **Tatiana El-Bakri** (CC BY-SA 2.0)

---

## License

This project is licensed under the **MIT License**.

```text
MIT License

Copyright (c) 2026 Savio Chacko Xavier

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
