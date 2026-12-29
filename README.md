# ⚡ DSA Forge

> **Train like a hero. Think like an engineer. Never quit again.**

**DSA Forge** is a personal preparation app with two halves. The home page (`/`) asks what you are preparing for:

*   **Private** (`/private`) — software interviews: a day-by-day plan to the interview loop, an AI coach that never hands you the solution, and AI interviewers for every round. Two tracks, each with its own saved progress.
*   **Govt** (`/govt`) — UPSC, BPSC, SSC, Railway and Bank exams: one common syllabus first, then the extras and mocks of the exam you sit next.

**Live:** https://dsa-forge-akshay.vercel.app/

---

## 🛡️ The Forge Philosophy

Most platforms show you the answer the moment you get stuck. You watch a video, feel like you've learned, and forget it tomorrow. **DSA Forge removes that weakness.**

The AI coach (powered by **Mistral** or **Gemini**) follows the **Forge Protocol**:
1. **No Code Spoilers**: It will *never* give you solution code.
2. **Socratic Guidance**: It pushes you to think through escalating hints, diagrams, and logic nudges.
3. **Execution-First**: It guides you to a working mental model so *you* can write the code.

---

## 🚀 The Tracks

### 🎯 Track 01 — Interview Prep (`/prep`)
The 26-week roadmap as a daily plan. **Today** shows the first plan day with work left; finishing early pulls the ready date forward.

*   **DSA** — problems by pattern (theory first, easy → hard, a timed set, the two toughest), six JavaScript templates, a pattern-trigger drill, and the Socratic coach beside the editor.
*   **System Design** — concepts, six classic designs, frontend designs and stretch prompts on an Excalidraw whiteboard, with a written design doc and an estimation drill.
*   **Behavioural** — twelve STAR stories, timed to two minutes, with an AI interviewer that probes them.
*   **Work & Stack** — 37 sessions of questions about your own work and stack, taken from the resume: the pitch, each Paywize module (channels, Redis rate limiting, workers, BBPS, dispute chat, consoles, reporting), the Payment Gateway and Workzen projects, and the stack behind them (React, Node.js, PostgreSQL, Redis, queues, auth, AWS, payments). Write your answer notes, say them aloud against a two-minute timer, and let the interviewer dig in.
*   **Mocks** — graded coding, design and behavioural rounds (1.0–4.0, with a debrief).
*   **Comprehension** — unfamiliar multi-file codebases with one planted bug: hypothesis first, then the fix.
*   **Plan & Notes** — every week and phase gate, the referral map and applications, and a free-form notebook.

**The weekly rhythm (from week 6):** day 1 — two problems + a Work & Stack session · day 2 — one problem + a STAR story · day 3 — system design · day 4 — two problems + a Work & Stack session · day 5 — one problem + a short extra · day 6 — two problems · day 7 — a mock or a comprehension round. Work & Stack sessions are added on top of the plan, so the plan's length and last date do not change.

### 🧪 Track 02 — Practice Lab (`/practice`)
Your own problems and your own system designs — paste any question, draw any system, keep it all for revision, with the same coach and editor.

### 🏛️ Govt Prep (`/govt`)
Study once, be ready for all: finished topics count in every exam that asks them.

*   **Today & Plan** — a daily plan at the pace you choose. What is not finished stays next in line. A test on the week's topics every Sunday.
*   **Syllabus** — 212 topics: maths, reasoning, English, general studies and computer, plus the extras of each exam. Every topic has short notes and practice; fact topics have tables with a self-test.
*   **Exams** — 15 exams with pattern, full syllabus, roadmap, dates, cut-offs and books.
*   **Mocks** — 25 papers in the real pattern with section clocks, negative marking and a review. Questions come from a seeded engine (`lib/govt/questions`): a finished paper is stored as its seed and answers only. Raise `ENGINE_VERSION` whenever the questions change.
*   **Notes** — current-affairs journal, answer writing with an AI checker, topic notes.

Exam facts carry the date they were checked (`lib/govt/exams`). Update them when a new notice comes out. Progress is saved through `/api/govt` in its own collection.

### ⚙️ Shared by the interview tracks
*   **Code runner** — JavaScript runs in the browser; **Python, Java and C++** run on the Judge0 API. Interview Prep appends each problem's example as an auto-test.
*   **Monaco editor**, Mermaid diagrams, dark and light themes, AI provider and font settings.
*   **Progress** — every change lands in localStorage within a second and in MongoDB a few seconds later; a blank browser can never overwrite saved progress.
*   **GitHub activity tracker (optional)** — mastered problems, finished days, stories, Work & Stack topics and mocks become commits in a tracker repo, so the work shows up on your contribution graph.

---

## 💻 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (React 19, App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 4 + CSS variables (dark/light themes) |
| **AI Providers** | Mistral (default, server-side) · Google Gemini (client-side) · Groq/OpenRouter (server-side, optional) |
| **Persistence** | MongoDB (Mongoose) + a localStorage mirror |
| **Code Editor** | Monaco Editor |
| **Code Execution** | In-browser (JS) + Judge0 CE API (Python/Java/C++) |
| **Whiteboard** | Excalidraw |
| **Diagrams** | Mermaid |
| **Notifications** | Sonner |
| **Animation** | Motion + Three.js landing background |
| **Layout** | react-resizable-panels |
| **Icons** | Lucide React |

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB connection string (e.g. free MongoDB Atlas cluster) — optional locally: without it, progress stays in the browser
- An API key for at least one AI provider (Mistral recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/dsa-forge.git
cd dsa-forge

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# ...then fill in the values (see table below)

# Start the app
npm run dev
```

### Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `MONGODB_URI` | ✅ | Cloud progress sync for Interview Prep, the Practice Lab and Govt Prep |
| `MISTRAL_API_KEY` | ✅* | Default AI coach and interviewers, used by `/api/chat` |
| `NEXT_PUBLIC_GEMINI_API_KEY` | ✅* | Gemini provider (called from the browser — restrict the key) |
| `GROQ_API_KEY` | optional | Groq models via `/api/chat` |
| `OPENROUTER_API_KEY` | optional | OpenRouter models via `/api/chat` |
| `GITHUB_PAT` | optional | GitHub activity tracker (`repo` scope) |
| `GITHUB_USERNAME` | optional | Owner of the tracker repo |
| `GITHUB_TRACKER_REPO` | optional | Repo name that receives activity commits |

\* At least one AI provider key is needed for the coach and interviewers to respond.

### Deploy

Deployed on **Vercel** — push to `Main` and set the same environment variables in the Vercel project settings.

---

## 📜 License

MIT — Build, learn, and conquer.

---

> *"The obstacle is the way. The problem you can't solve today is the one that makes you dangerous tomorrow."*
