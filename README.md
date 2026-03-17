# ResumeAI — AI-Powered Resume Analyzer & Job Matcher

A full-stack, AI-powered application with a premium anti-gravity design aesthetic.

**🌍 Live Demo:** [https://resume-cheker.vercel.app/](https://resume-cheker.vercel.app/)

---

## 🚀 Quick Start

### 1. Start the Python Backend

```bash
cd server
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

> The backend API docs will be at: http://localhost:8000/docs

### 2. Start the Next.js Frontend

```bash
cd client
npm install   # if not already done
npm run dev
```

> The app will be at: http://localhost:3000

---

## 🔑 Environment Variables

### `server/.env`
```
OPENAI_API_KEY=your_openai_api_key_here
MONGODB_URI=mongodb://localhost:27017/ai-resume
```

### `client/.env.local`
```
FASTAPI_URL=http://localhost:8000
OPENAI_API_KEY=your_openai_api_key_here
MONGODB_URI=mongodb://localhost:27017/ai-resume
```

> **Note:** The OpenAI API key is optional. Without it, the Suggestions panel will show demo rewrites. All other features work without it.

---

## 📁 Project Structure

```
ai-resume/
├── client/                 # Next.js 16 App Router
│   ├── app/
│   │   ├── page.tsx        # Main tab router (Upload/Analysis/Match/Suggestions)
│   │   ├── layout.tsx      # Root layout with ThemeProvider & NavBar
│   │   ├── globals.css     # Design tokens, glassmorphism utilities
│   │   └── api/            # Next.js API proxies to FastAPI
│   │       ├── upload/route.ts
│   │       ├── analyze/route.ts
│   │       ├── match/route.ts
│   │       └── suggestions/route.ts
│   ├── components/
│   │   ├── NavBar.tsx           # Glassmorphism nav + animated tabs + theme toggle
│   │   ├── ThemeProvider.tsx    # Dark/light theme context
│   │   ├── UploadZone.tsx       # Drag-and-drop PDF upload with states
│   │   ├── ScoreRing.tsx        # Animated SVG radial score ring
│   │   ├── RewriteCard.tsx      # Before/after AI rewrite card  
│   │   ├── AnalysisPanel.tsx    # ATS score dashboard
│   │   ├── MatchPanel.tsx       # Job match input + results
│   │   └── SuggestionsPanel.tsx # AI rewrites + skill gap roadmap
│   ├── services/api.ts      # Typed API service layer (axios)
│   ├── store/resumeStore.ts # Zustand global state
│   └── tailwind.config.ts   # Extended Tailwind with brand tokens
│
└── server/                 # Python FastAPI
    ├── main.py              # App entry + CORS
    ├── routers/
    │   ├── parse.py         # POST /api/parse-resume
    │   ├── analyze.py       # POST /api/analyze
    │   ├── match.py         # POST /api/match-job
    │   └── suggest.py       # POST /api/suggestions
    └── services/
        ├── resume_parser.py # PDF text extraction, skill/section detection
        ├── scorer.py        # ATS scoring (weighted algorithm)
        ├── matcher.py       # TF-IDF cosine similarity + skill overlap
        └── llm.py           # OpenAI GPT rewrites + skill gap recommendations
```

---

## 🎨 Design System

| Token | Dark | Light |
|---|---|---|
| Background | `#080b14` | `#f0f2ff` |
| Surface | `rgba(255,255,255,0.04)` | `rgba(255,255,255,0.8)` |
| Accent | `#6366f1` (indigo) | same |
| Accent 2 | `#a855f7` (violet) | same |
| Success | `#22d3a5` | same |
| Warning | `#f59e0b` | same |
| Danger | `#f43f5e` | same |
| Font | Outfit (headings) + Inter (body) | same |

---

## 🧠 Features

| Feature | Status |
|---|---|
| PDF upload & parsing | ✅ |
| ATS scoring (5-factor) | ✅ |
| Keyword detection | ✅ |
| Job matching (TF-IDF) | ✅ |
| Skill gap analysis | ✅ |
| AI bullet rewrites | ✅ (needs OpenAI key) |
| Demo mode (no API key) | ✅ |
| Dark/Light theme | ✅ |
| Animated score ring | ✅ |
| Drag-and-drop upload | ✅ |
| Page transitions | ✅ |
