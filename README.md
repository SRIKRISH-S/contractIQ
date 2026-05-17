    # ContractIQ — AI Contract Intelligence Platform

> Hackathon-ready enterprise AI that analyzes contracts in seconds using Google Gemini AI.

![ContractIQ](https://img.shields.io/badge/Built%20with-Next.js%2014-black) ![AI](https://img.shields.io/badge/AI-Google%20Gemini-blue) ![Style](https://img.shields.io/badge/Style-Tailwind%20CSS-cyan)

---

## 🎯 Project Summary

ContractIQ is an AI-powered contract analysis platform that helps legal teams, procurement departments, and enterprises:

- **Analyze contracts in ~20 seconds** (vs. hours of manual review)
- **Score risk 1–10** with detailed justification
- **Extract key clauses** (liability, termination, IP, payment, confidentiality)
- **Surface red flags** and unfavorable terms
- **Chat with contracts** — ask questions in plain English
- **Track obligations** and important deadlines

---

## 🏗️ Architecture

```
Browser (Next.js 14 App Router)
    ├── Landing Page (/)
    ├── Dashboard (/dashboard) — localStorage for persistence
    └── Contract Detail (/contracts/[id]) — analysis + chat

API Routes (Next.js serverless)
    ├── POST /api/analyze  → Gemini 1.5 Flash → JSON analysis
    ├── POST /api/chat     → Gemini 1.5 Flash → AI reply
    └── POST /api/parse-pdf → pdf-parse → extracted text

External Services
    └── Google Gemini API (gemini-1.5-flash)

Optional (Firebase)
    ├── Firebase Auth — user authentication
    └── Firestore — cloud persistence
```

---

## 📁 File Structure

```
contractiq/
├── app/
│   ├── layout.tsx                    # Root layout + Google Fonts
│   ├── globals.css                   # Design tokens, animations
│   ├── page.tsx                      # Landing page
│   ├── dashboard/
│   │   ├── layout.tsx                # Sidebar layout
│   │   ├── page.tsx                  # Dashboard (upload, list, stats)
│   │   └── contracts/page.tsx        # All contracts list
│   ├── contracts/[id]/page.tsx       # Contract detail + chat
│   └── api/
│       ├── analyze/route.ts          # Gemini contract analysis
│       ├── chat/route.ts             # Gemini contract chat
│       └── parse-pdf/route.ts        # PDF text extraction
├── lib/
│   ├── gemini.ts                     # Gemini AI prompts + client
│   ├── firebase.ts                   # Firebase (optional)
│   ├── types.ts                      # TypeScript interfaces
│   └── utils.ts                      # Helpers + sample data
├── .env.local.example                # Environment variables template
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

---

## ⚡ Quick Start (5 minutes)

### 1. Install dependencies

```bash
cd contractiq
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
GEMINI_API_KEY=your_key_here
```

### 3. Get your Gemini API key

1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy and paste into `.env.local`
4. **Free tier is sufficient** for demos (15 req/min, 1M tokens/day)

### 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000

---

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | **YES** | Google Gemini API key |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | No | Firebase (optional persistence) |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | No | Firebase (optional) |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | No | Firebase (optional) |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | No | Firebase (optional) |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | No | Firebase (optional) |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | No | Firebase (optional) |

---

## 🔥 Optional: Firebase Setup

Firebase adds user authentication and cross-device sync. Works without it (uses localStorage).

### Steps:
1. Go to https://console.firebase.google.com
2. Create a new project named "contractiq"
3. Go to Project Settings → General → Your Apps → Add Web App
4. Copy the config values into `.env.local`
5. Enable Authentication: Authentication → Sign-in method → Email/Password
6. Enable Firestore: Firestore Database → Create database → Start in test mode

---

## 🚀 Deploy to Vercel (Recommended)

### Option A: Vercel CLI

```bash
npm i -g vercel
vercel deploy
```

Set environment variables when prompted, or add in Vercel Dashboard.

### Option B: GitHub + Vercel UI

1. Push to GitHub: `git init && git add . && git commit -m "init" && git push`
2. Go to https://vercel.com/new
3. Import your GitHub repo
4. Add `GEMINI_API_KEY` in Environment Variables
5. Click Deploy

### Vercel Settings
- Framework: Next.js (auto-detected)
- Build Command: `npm run build`
- Output Directory: `.next`
- Node.js Version: 18.x

---

## 🎬 Demo Script (5-7 minutes)

### Opening (30 seconds)
> "Companies spend billions of dollars having lawyers review contracts — documents that are dense, complex, and full of legal landmines. ContractIQ uses Google Gemini AI to analyze any contract in under 30 seconds, with the precision of a senior attorney."

### Step 1 — Landing Page (30 seconds)
- Show the landing page: clean, enterprise-grade design
- Point out: "Risk scoring, clause extraction, AI chat — all in one platform"

### Step 2 — Upload a Contract (1 minute)
- Click "Analyze Your First Contract"
- Click "New Contract" → "Load Demo" (loads the sample service agreement)
- Say: "I'm uploading a service agreement. Watch how fast the AI works."
- Show the "Analyzing..." state

### Step 3 — Analysis Results (2 minutes)
- Navigate to the analyzed contract
- **Summary tab**: "It identified the contract type, parties, effective dates, and governing law automatically"
- **Risk Score**: "It scored this a 9/10 risk — critical. Let me show you why."
- **Risks tab**: "Look at this — unlimited expense reimbursement, a $5,000 liability cap on a $50,000/month contract, and the vendor owns all IP created for us."
- **Clauses tab**: "Every clause categorized — liability, IP, termination, confidentiality — with favorable/unfavorable indicators"
- **Red Flags**: "Three major red flags surfaced automatically"

### Step 4 — AI Chat (1.5 minutes)
- Click "Chat" tab
- Ask: "Is the IP clause fair to us?"
- Wait for AI response — "See how it references specific sections and gives attorney-quality advice"
- Ask: "What should I negotiate first?"
- Show the response

### Step 5 — Dashboard (30 seconds)
- Go back to Dashboard
- Show stats cards (total contracts, high risk count)
- "This is the portfolio view — a legal team can see all contracts at a glance, prioritize by risk score"

### Closing (30 seconds)
> "ContractIQ reduces contract review time from hours to seconds, surfaces hidden risks before you sign, and makes legal intelligence accessible to every team — not just the ones who can afford expensive lawyers."

---

## 💡 Improvements With More Time

### High Impact
- [ ] **Firebase Auth** — user accounts, team workspaces
- [ ] **Side-by-side comparison** — compare two contracts
- [ ] **Contract templates** — NDA, MSA, SOW with risk benchmarks
- [ ] **Email alerts** — notify when contract deadline approaches
- [ ] **Export to PDF** — download analysis report

### AI Enhancements
- [ ] **Clause negotiation suggestions** — "Here's better language for this clause"
- [ ] **Contract benchmarking** — "Is this worse than industry standard?"
- [ ] **Multi-document analysis** — analyze contract + amendments together
- [ ] **Named entity extraction** — auto-tag companies, people, amounts

### Enterprise Features
- [ ] **RBAC** — admin, legal, read-only roles
- [ ] **Audit trail** — who reviewed what, when
- [ ] **Salesforce / HubSpot integration** — attach analysis to CRM deals
- [ ] **Slack notifications** — alert channel when high-risk contract uploaded
- [ ] **eSignature integration** — DocuSign / HelloSign

---

## 🛠️ Tech Stack Rationale

| Tech | Why |
|------|-----|
| **Next.js 14 App Router** | Server components + API routes in one repo |
| **Gemini 1.5 Flash** | Handles 1M token context (perfect for long contracts), fast, free tier |
| **Tailwind CSS** | Rapid UI iteration, consistent design system |
| **localStorage** | Zero backend required for hackathon demo |
| **pdf-parse** | Simple server-side PDF text extraction |
| **react-dropzone** | Polished file upload UX |
| **react-markdown** | Rich formatted AI responses in chat |

---

## 🐛 Troubleshooting

**"GEMINI_API_KEY not configured"**
→ Make sure `.env.local` exists with your key (not `.env.local.example`)
→ Restart `npm run dev` after adding env vars

**PDF upload shows no text**
→ Some PDFs are scanned images — paste the text manually instead
→ The app falls back gracefully for complex PDFs

**Analysis takes too long**
→ Gemini Flash is fast but large contracts (50+ pages) take 20-30s
→ For demo, use the built-in sample contract

**Build fails**
→ Run `npm install` first
→ Check Node.js version is 18+: `node --version`