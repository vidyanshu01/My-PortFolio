# Vidyanshu Kushawaha — AI Engineer Portfolio & RAG Assistant (`Vidyanshu AI`)

A full-stack, production-structured personal portfolio built with **Next.js (TypeScript + Tailwind CSS)**, **FastAPI**, **PostgreSQL + pgvector**, **LangGraph**, and **Google Gemini**, featuring a grounded AI Recruiter Assistant (`Vidyanshu AI`), dedicated project architecture deep-dive pages, a printable resume view, and an SMTP-enabled contact pipeline.

### Live Deployment Links

- **Live Portfolio (Vercel):** https://frontend-two-wine-99.vercel.app/
- **Printable Resume:** https://frontend-two-wine-99.vercel.app/resume
- **Backend API Docs (Render Swagger UI):** https://my-portfolio-rr20.onrender.com/docs
- **Backend Health Check:** https://my-portfolio-rr20.onrender.com/api/v1/health
- **GitHub Repository:** https://github.com/vidyanshu01/My-PortFolio

---

## Table of Contents

1. [System & RAG Architecture](#1-system--rag-architecture)
2. [Complete Project Structure](#2-complete-project-structure)
3. [Credentials & Environment Variables](#3-credentials--environment-variables)
4. [Local Development Setup (Windows PowerShell)](#4-local-development-setup-windows-powershell)
5. [How to Update Your Portfolio (Growth, Projects, Diagrams, Links & KB)](#5-how-to-update-your-portfolio-growth-projects-diagrams-links--kb)
6. [REST API Reference](#6-rest-api-reference)
7. [Testing & Verification Commands](#7-testing--verification-commands)
8. [Docker Rebuild & Cloud Redeployment Guide](#8-docker-rebuild--cloud-redeployment-guide)
9. [Private Monitoring & Daily Health Automation](#9-private-monitoring--daily-health-automation)
10. [Free-Tier Notes & Troubleshooting](#10-free-tier-notes--troubleshooting)

---

## 1. System & RAG Architecture

### Visual System Architecture Flowchart

```mermaid
flowchart TB
    User["Visitor / Recruiter Browser"] -->|HTTPS| Next["Next.js 16 Frontend (Vercel / :3000)"]

    subgraph Frontend["Frontend Routes & Interactive UI"]
        Home["Portfolio Sections (Hero, Skills, Projects, Education, Journey, Contact)"]
        Proj["Project Deep-Dive Pages (/projects/slug)"]
        Resume["Printable Resume (/resume)"]
        ChatUI["Vidyanshu AI Drawer (SSE Streaming)"]
    end

    Next --> Home & Proj & Resume & ChatUI
    ChatUI -->|POST /api/v1/chat| FastAPI["FastAPI Backend (Render Docker / :8001)"]
    Home -->|POST /api/v1/contact| FastAPI
    FastAPI -->|Rate Limit + CORS + Sanitization| Router["API v1 Routers"]

    Router -->|"Project & Chat Repos"| PG[("PostgreSQL 16 + pgvector (:5436)")]
    Router -->|"Contact Form"| SMTP["EmailService (Gmail SMTP TLS)"]
    Router -->|"RAG Query"| Graph["LangGraph RAG Workflow"]

    Graph -->|"Embed Query"| GemEmbed["Gemini Embedding (gemini-embedding-001)"]
    GemEmbed -->|"Cosine Similarity HNSW"| PG
    Graph -->|"Grounded Context"| GemLLM["Gemini LLM (gemini-3.5-flash-lite)"]
    Graph -->|"Private Server Log"| Audit["backend/logs/rag_retrieval.jsonl"]
```

### High-Level System Architecture (ASCII Overview)

```text
+-----------------------------------------------------------------------------------+
|                                VISITOR / RECRUITER                                |
+-----------------------------------------+-----------------------------------------+
                                          | HTTPS
                                          v
+-----------------------------------------------------------------------------------+
|                        FRONTEND: Next.js (Vercel / :3000)                         |
|  - Pages: / (Portfolio), /projects/[slug] (5 Deep-Dive Pages), /resume            |
|  - Vidyanshu AI Drawer (SSE Streaming + Anonymous Session Persistence)            |
|  - Contact Form (Validation + Honeypot Spam Protection)                           |
+-----------------------------------------+-----------------------------------------+
                                          | HTTPS (CORS-restricted JSON / SSE)
                                          | Env: NEXT_PUBLIC_API_URL
                                          v
+-----------------------------------------------------------------------------------+
|                     BACKEND: FastAPI (Render / Docker / :8001)                    |
|  - Middleware: CORS, SlowAPI Rate Limiter, Structured Logging, Error Handlers     |
|  - Routes (/api/v1): /health, /projects, /chat, /chat/sessions/{id}, /contact     |
|                                                                                   |
|  +---------------------------+      +------------------------------------------+  |
|  |   Core & Email Services   |      |         RAG Engine (LangGraph)           |  |
|  | - ProjectRepository       |      |  1. Embed Query (gemini-embedding-001)   |  |
|  | - ContactRepository       |      |  2. Vector Search (pgvector cosine)      |  |
|  | - EmailService (SMTP TLS) |      |  3. Relevance Gate (>= 0.30 threshold)   |  |
|  | - ChatSessionRepository   |      |  4. Plain-Text Grounded Gemini Response  |  |
|  +-------------+-------------+      +--------------------+---------------------+  |
+----------------|-----------------------------------------|------------------------+
                 | SQLAlchemy (Async)                      | pgvector HNSW Search
                 v                                         v
+-----------------------------------------------------------------------------------+
|               DATABASE: PostgreSQL 16 + pgvector (Neon / Docker :5436)            |
|  - Relational: projects, contact_messages, chat_sessions, chat_messages           |
|  - Knowledge & Vectors: knowledge_documents, document_chunks (vector(768) HNSW)   |
+-----------------------------------------------------------------------------------+
                 ^                                         |
                 | SHA-256 Idempotent Ingestion            | Private Server Audit Log
+----------------+-------------------+      +--------------+------------------------+
| backend/app/knowledge_base/*.md    |      | backend/logs/rag_retrieval.jsonl      |
+------------------------------------+      +---------------------------------------+
```

### RAG Pipeline Flowchart

```mermaid
flowchart TD
    KB["backend/app/knowledge_base/*.md"] --> Hash["SHA-256 Content Hash Check"]
    Hash -->|Unchanged| Skip["Skip Document"]
    Hash -->|New or Modified| Chunk["Heading-Aware Markdown Chunker"]
    Chunk --> DocEmbed["Gemini Embedding (RETRIEVAL_DOCUMENT, 768 dims)"]
    DocEmbed --> VectorDB[("PostgreSQL document_chunks (HNSW Index)")]

    Q["Recruiter Question"] --> QEmbed["Gemini Query Embedding (RETRIEVAL_QUERY)"]
    QEmbed --> Search["pgvector Cosine Similarity Search (Top-K)"]
    VectorDB --> Search
    Search --> Gate{"Chunks >= 0.30 Similarity?"}

    Gate -->|Yes| Prompt["Grounded Prompt + Plain-Text Guardrails"]
    Gate -->|No| Refusal["Safe Fallback Refusal (No Hallucination)"]

    Prompt --> LLM["Gemini 3.5 Flash Lite (JSON or SSE Stream)"]
    LLM --> Diag{"Architecture / Diagram Question?"}
    Diag -->|Verified Project| VDiag["Attach Verified Project Diagram"]
    Diag -->|Custom / Unlisted| ADiag["AI Designs 3-6 Node Diagram JSON"]
    Diag -->|No| NoDiag["Text Answer Only"]
    VDiag & ADiag & NoDiag --> SaveDB["Save Turn + Diagram + Sources in chat_messages"]
    Refusal --> SaveDB
    SaveDB --> PrivateLog["Write Private Log: logs/rag_retrieval.jsonl"]
    SaveDB --> PublicOut["Public Response to Browser (sources stripped)"]
```

### Contact & Email Notification Flowchart

```mermaid
flowchart LR
    Form["Contact Form Submit"] --> Rate["SlowAPI Rate Limit (5/min)"]
    Rate --> Honey{"Honeypot Filled?"}
    Honey -->|Yes| Block["400 Reject Spam"]
    Honey -->|No| Clean["Pydantic + HTML Sanitization"]
    Clean --> Save["Insert into PostgreSQL contact_messages"]
    Save --> CheckSMTP{"SMTP Configured?"}
    CheckSMTP -->|Yes| Gmail["Send via smtp.gmail.com:587 STARTTLS"]
    CheckSMTP -->|No| DBOnly["Return 201 (Saved in DB Only)"]
    Gmail --> Inbox["Delivered to vidy0nshu@gmail.com (Reply-To Recruiter)"]
```

### RAG Pipeline Flow (ASCII Overview)

```text
knowledge_base/*.md
   │  (SHA-256 hash check -> skips unchanged files)
   ▼
Heading-Aware Markdown Chunker (max 600 chars, overlap 80)
   │
   ▼
EmbeddingService (gemini-embedding-001, 768 dims, RETRIEVAL_DOCUMENT)
   │
   ▼
PostgreSQL + pgvector (document_chunks with HNSW cosine index)

──────────────────────────────────────────────────────────────────────────

Recruiter Question ──> Embed Query (RETRIEVAL_QUERY) ──> Top-K pgvector Search
                                                                │
                                                  Above similarity threshold (0.30)?
                                                    ┌───────────┴───────────┐
                                                   Yes                      No
                                                    ▼                       ▼
                                        Gemini LLM Generation      Grounded Refusal
                                       (Plain-Text Guardrails)  ("Info not available")
                                                    │                       │
                                                    └───────────┬───────────┘
                                                                ▼
                                     Public SSE/JSON Response (sources stripped)
                                   + Private DB & rag_retrieval.jsonl audit log
```

---

## 2. Complete Project Structure

```text
PortFolio/
├── .github/
│   └── workflows/
│       ├── ci.yml                      # GitHub Actions CI (pytest, Alembic DDL, npm test, tsc, eslint, build)
│       └── daily-health-check.yml      # Daily 12:00 PM IST Render + Vercel keep-active & health check cron
├── .gitignore                          # Excludes .venv, node_modules, .env, .env.local, logs/
├── docker-compose.yml                  # Local PostgreSQL 16 + pgvector container (host port 5436)
├── render.yaml                         # Render Blueprint for Docker FastAPI deployment
├── README.md                           # Full project documentation
│
├── frontend/                           # Next.js 16 + React 19 + TypeScript + Tailwind CSS v4
│   ├── .env.example                    # Template for NEXT_PUBLIC_API_URL & NEXT_PUBLIC_SITE_URL
│   ├── .env.local                      # Local frontend env vars (gitignored)
│   ├── package.json                    # Dependencies + scripts (dev, build, lint, test)
│   ├── next.config.ts                  # Next.js configuration (Turbopack + Cache Components)
│   ├── public/                         # Static assets (place project PNGs under public/projects/)
│   ├── tests/
│   │   └── portfolio.test.mjs          # Node contract tests verifying project, skill & URL integrity
│   └── src/
│       ├── app/
│       │   ├── globals.css             # Dark/light CSS variables, grid background, print rules
│       │   ├── icon.tsx                # Dynamic 32x32 VK monogram favicon
│       │   ├── layout.tsx              # Root layout, fonts, Open Graph/JSON-LD SEO, ThemeProvider, ChatProvider
│       │   ├── page.tsx                # Main landing page composing all portfolio sections
│       │   ├── robots.ts               # Dynamic /robots.txt generator
│       │   ├── sitemap.ts              # Dynamic /sitemap.xml generator
│       │   ├── projects/[slug]/page.tsx# Dedicated 12-section project deep-dive page
│       │   └── resume/page.tsx         # Printable ATS-friendly resume view
│       ├── components/
│       │   ├── chat/
│       │   │   ├── ChatArchitectureDiagram.tsx # Visual flow diagram rendered inside chat bubbles
│       │   │   ├── ChatContext.tsx     # Shared state to open Vidyanshu AI from anywhere
│       │   │   └── RecruiterChatDrawer.tsx # SSE streaming chat drawer with session persistence
│       │   ├── layout/
│       │   │   ├── Navbar.tsx          # Header with custom VK monogram, nav links, theme toggle
│       │   │   ├── ThemeToggle.tsx     # Dark/Light theme switcher
│       │   │   └── Footer.tsx          # Identity summary and social links
│       │   ├── projects/
│       │   │   ├── AskProjectButton.tsx# Opens Vidyanshu AI pre-filled with project question
│       │   │   ├── ProjectArchitectureDiagram.tsx # Interactive clickable node-flow diagram inspector
│       │   │   └── ProjectCard.tsx     # Summary card (with flagship spotlight) linking to /projects/[slug]
│       │   ├── providers/
│       │   │   └── ThemeProvider.tsx   # next-themes provider (dark default)
│       │   ├── resume/
│       │   │   └── PrintResumeButton.tsx # Triggers window.print() PDF export
│       │   ├── sections/
│       │   │   ├── AiArchitectureVisual.tsx # Interactive AI engineering node graph visualization
│       │   │   ├── HeroSection.tsx     # Name, intro, CTAs, interactive AI topology visual
│       │   │   ├── AboutSection.tsx    # Background narrative & focus pillars
│       │   │   ├── SkillsSection.tsx   # 4 categorized skill groups
│       │   │   ├── ProjectsSection.tsx # Filterable 5-project showcase (AgentX flagship)
│       │   │   ├── EducationSection.tsx# B.Tech CSE (Data Science), KCCITM, AKTU, CGPA
│       │   │   ├── JourneySection.tsx  # Engineering milestones + 5 linked certifications
│       │   │   └── ContactSection.tsx  # Email, unified Phone & WhatsApp card, LinkedIn, GitHub & form
│       │   └── ui/
│       │       ├── SectionHeading.tsx  # Pill badge + heading + description
│       │       └── SocialIcons.tsx     # VkLogoIcon, AiSparkIcon, WhatsAppIcon, GitHubIcon, LinkedInIcon
│       ├── data/
│       │   └── portfolio.ts            # Verified personal info, skills, projects, milestones, certs
│       ├── lib/
│       │   └── api.ts                  # Typed REST + SSE client for FastAPI
│       └── types/
│           └── portfolio.ts            # TypeScript interfaces
│
└── backend/                            # Python + FastAPI + SQLAlchemy + pgvector + LangGraph
    ├── .dockerignore                   # Excludes .venv, .env, caches from Docker builds
    ├── .env.example                    # Backend environment variable template
    ├── .env                            # Local backend secrets & DB URL (gitignored)
    ├── .venv/                          # Local Python virtual environment (gitignored)
    ├── Dockerfile                      # Production Linux image (python:3.12-slim)
    ├── start.sh                        # Production entrypoint: Alembic -> KB ingest -> Uvicorn
    ├── alembic.ini                     # Alembic migration configuration
    ├── pytest.ini                      # Pytest async test runner settings
    ├── requirements.txt                # Pinned Python dependencies
    ├── alembic/
    │   ├── env.py                      # Sync migration runner bound to Settings.sync_database_url
    │   └── versions/
    │       ├── 0001_initial_schema.py  # Creates pgvector extension, 6 tables & HNSW vector index
    │       └── 0002_add_chat_diagram.py# Adds nullable diagram JSONB column to chat_messages
    ├── logs/
    │   └── rag_retrieval.jsonl         # Private owner-only RAG retrieval audit log (gitignored)
    ├── tests/
    │   ├── conftest.py                 # Async FastAPI test client & rate-limiter reset fixtures
    │   ├── test_health.py              # /api/v1/health 200 & 503 tests
    │   ├── test_projects.py            # /api/v1/projects & 404 tests
    │   ├── test_contact.py             # /api/v1/contact validation, honeypot, SMTP fallback tests
    │   ├── test_chat.py                # /api/v1/chat JSON, SSE, 503, session history tests
    │   ├── test_rag.py                 # Chunker, SHA-256 skip, LangGraph grounded/refusal, prompt tests
    │   ├── test_diagram.py             # Architecture diagram intent, verified lookup & AI designer tests
    │   ├── test_rag_eval.py            # 8-prompt real KB evaluation + private audit log tests
    │   └── test_security_and_db.py     # Sanitizer, URL normalizer, seed idempotency, 429 rate limits
    └── app/
        ├── main.py                     # FastAPI app factory, CORS, SlowAPI, lifespan project seeding
        ├── api/routes/
        │   ├── health.py               # GET /api/v1/health
        │   ├── projects.py             # GET /api/v1/projects & /{project_id}
        │   ├── chat.py                 # POST /api/v1/chat & GET /api/v1/chat/sessions/{id}
        │   └── contact.py              # POST /api/v1/contact
        ├── core/
        │   ├── config.py               # Pydantic BaseSettings
        │   └── security.py             # SlowAPI limiter, HTML sanitization, honeypot detection
        ├── database/
        │   ├── connection.py           # Async engine, Neon/Supabase SSL & PgBouncer handling, pooling
        │   ├── models.py               # 6 SQLAlchemy ORM models + Vector(768) HNSW index
        │   ├── repositories.py         # Project, Contact, Chat & Knowledge repositories
        │   └── seed.py                 # Idempotent seeding & repo/live URL sync for 5 projects
        ├── schemas/
        │   ├── project.py              # ProjectOut schemas
        │   ├── contact.py              # ContactRequest / ContactResponse schemas
        │   └── chat.py                 # ChatRequest / ChatResponse / SessionHistory schemas
        ├── services/
        │   ├── embedding_service.py    # Gemini (gemini-embedding-001) & OpenAI embeddings
        │   ├── llm_service.py          # Gemini (gemini-3.5-flash-lite) & OpenAI generation/streaming
        │   ├── retrieval_service.py    # pgvector cosine retrieval
        │   ├── chat_service.py         # Session persistence, RAG invocation, SSE & private audit log
        │   └── email_service.py        # Async SMTP TLS notification service
        ├── rag/
        │   ├── chunking.py             # Heading-aware Markdown splitter
        │   ├── diagram.py              # Verified project diagram resolver & AI diagram designer
        │   ├── ingestion.py            # SHA-256 idempotent KB loader CLI
        │   ├── retriever.py            # RetrievedChunk & prompt context formatter
        │   └── graph.py                # LangGraph StateGraph + plain-text guardrails
        └── knowledge_base/             # Verified Markdown documents powering Vidyanshu AI
            ├── profile.md
            ├── skills.md
            ├── education.md
            ├── projects.md
            ├── experience.md
            └── career_goals.md
```

---

## 3. Credentials & Environment Variables

> **Never commit `.env` or `.env.local` to GitHub.** Only `.env.example` files belong in Git.

### A. Backend Variables (`backend/.env` locally, or **Render -> Environment**)

| Variable | Example / Default | Where to Get It & Notes |
| :--- | :--- | :--- |
| `ENVIRONMENT` | `development` / `production` | Use `production` on Render |
| `DEBUG` | `true` / `false` | Always set `false` in production |
| `CORS_ORIGINS` | `http://localhost:3000` (local) / `https://your-site.vercel.app` (prod) | Comma-separated allowed frontend URLs (no trailing slash) |
| `DATABASE_URL` | `postgresql+asyncpg://portfolio_user:portfolio_pass@localhost:5436/portfolio_db` | Local Docker uses port `5436`. In production, paste your Neon or Supabase connection string |
| `AI_PROVIDER` | `gemini` | Supports `gemini` or `openai` |
| `GEMINI_API_KEY` | `AIza...` | Create at Google AI Studio (`aistudio.google.com`) |
| `GEMINI_CHAT_MODEL` | `gemini-3.5-flash-lite` | Verified active flash model |
| `GEMINI_EMBEDDING_MODEL` | `gemini-embedding-001` | Produces 768-dim embeddings |
| `EMBEDDING_DIMENSION` | `768` | Must match `Vector(EMBEDDING_DIMENSION)` in DB |
| `RAG_TOP_K` | `5` | Number of retrieved chunks per question |
| `RAG_SIMILARITY_THRESHOLD` | `0.30` | Minimum cosine similarity required to answer |
| `RATE_LIMIT_CHAT` | `15/minute` | SlowAPI limit on `/api/v1/chat` |
| `RATE_LIMIT_CONTACT` | `5/minute` | SlowAPI limit on `/api/v1/contact` |
| `CONTACT_RECIPIENT_EMAIL` | `vidy0nshu@gmail.com` | Inbox receiving contact form notifications |
| `SMTP_HOST` | `smtp.gmail.com` | Hostname only (do NOT include `https://`) |
| `SMTP_PORT` | `587` | Standard STARTTLS port |
| `SMTP_USERNAME` | `vidy0nshu@gmail.com` | Gmail address sending notifications |
| `SMTP_PASSWORD` | `xxxx xxxx xxxx xxxx` | **Google App Password** (Google Account -> Security -> 2-Step Verification -> App Passwords). Spaces are stripped automatically |
| `SMTP_USE_TLS` | `true` | Enables STARTTLS encryption |

### B. Frontend Variables (`frontend/.env.local` locally, or **Vercel -> Project Settings -> Environment Variables**)

| Variable | Local Value | Production Value |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8001` | `https://your-render-service.onrender.com` |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | `https://your-portfolio.vercel.app` |

> **Why port `8001` locally?** Port `8000` is used by your local `agentx-backend` container, so running this backend on `8001` prevents collisions.

---

## 4. Local Development Setup (Windows PowerShell)

### Prerequisites
- Python 3.11+ (verified on 3.14.6)
- Node.js 20+ (verified on v24.19.0)
- Docker Desktop (running)

### Step-by-Step Startup

1. **Start PostgreSQL + pgvector container (port `5436`):**
   ```powershell
   docker compose up -d
   ```

2. **Configure environment files (first time only):**
   ```powershell
   Copy-Item backend\.env.example backend\.env
   Copy-Item frontend\.env.example frontend\.env.local
   ```
   Edit `backend\.env` to set `GEMINI_API_KEY` (and optional `SMTP_*` Gmail App Password).

3. **Run database migrations & ingest knowledge base into `pgvector`:**
   ```powershell
   Push-Location backend
   .\.venv\Scripts\alembic.exe upgrade head
   .\.venv\Scripts\python.exe -m app.rag.ingestion
   Pop-Location
   ```

4. **Start FastAPI Backend (Terminal 1, port `8001`):**
   ```powershell
   Push-Location backend
   .\.venv\Scripts\uvicorn.exe app.main:app --reload --port 8001
   ```

5. **Start Next.js Frontend (Terminal 2, port `3000`):**
   ```powershell
   npm --prefix frontend run dev
   ```

6. **Open in Browser:**
   - Portfolio: `http://localhost:3000`
   - Resume: `http://localhost:3000/resume`
   - FastAPI Docs: `http://127.0.0.1:8001/docs`

---

## 5. How to Update Your Portfolio (Growth, Projects, Diagrams, Links & KB)

### A. Updating Markdown Knowledge Base (`Vidyanshu AI`)
Whenever you gain a new skill, certification, internship, or project milestone:

1. Edit or add `.md` files inside `backend/app/knowledge_base/`:
   - `profile.md`, `skills.md`, `education.md`, `projects.md`, `experience.md`, `career_goals.md`
2. Keep headings clean (`#`, `##`, `###`) because `chunking.py` splits sections by headings.
3. Re-run ingestion locally so `pgvector` updates changed files (SHA-256 automatically skips unchanged files):
   ```powershell
   Push-Location backend
   .\.venv\Scripts\python.exe -m app.rag.ingestion
   Pop-Location
   ```
   *(In production on Render, `backend/start.sh` automatically runs `python -m app.rag.ingestion` on every redeploy!)*

---

### B. Adding or Updating a Project, Architecture Diagram, GitHub URL, Live URL, or Screenshots

1. **Update Frontend Display (`frontend/src/data/portfolio.ts`):**
   Locate `PROJECTS` and add/edit an object matching `ProjectItem`:
   - **`slug`**: URL slug (e.g., `"my-new-project"` -> creates `/projects/my-new-project`).
   - **`architectureNodes`**: Ordered array of pipeline boxes rendered automatically by `ProjectArchitectureDiagram.tsx`:
     ```ts
     architectureNodes: [
       { id: "client", label: "Next.js UI", sublabel: "React Client" },
       { id: "api", label: "FastAPI API", sublabel: "REST + Validation" },
       { id: "db", label: "PostgreSQL", sublabel: "pgvector Search" },
     ],
     ```
   - **`githubUrl`**: Replace `null` with `"https://github.com/vidyanshu01/your-repo"`.
   - **`liveUrl` & `apiUrl`**: Set your verified live URL or `null`.
   - **`screenshots`**: Put `.png` files inside `frontend/public/projects/` and set `imagePath: "/projects/your-shot.png"` (then render `<Image src={shot.imagePath} ... />` in `src/app/projects/[slug]/page.tsx` when ready).
2. **Sync Backend Database Seed (`backend/app/database/seed.py`):**
   Add/update the matching entry in `SEED_PROJECTS` so `GET /api/v1/projects` stays in sync.
   *(Note: `seed_projects()` inserts missing slugs and automatically syncs `github_url`, `live_url`, and `status` changes on existing rows during startup.)*
3. **Sync RAG Knowledge Base (`backend/app/knowledge_base/projects.md`):**
   Add the new project description, tech stack, and verified URLs so **Vidyanshu AI** can answer recruiter questions about it.
4. **Update `frontend/tests/portfolio.test.mjs`** if you add a new project slug or GitHub URL check, then re-run tests before pushing.

---

### C. Updating Certifications, Skills, or Journey Milestones
- **UI Data:** Edit `SKILL_CATEGORIES`, `JOURNEY_MILESTONES`, or `CERTIFICATIONS` in `frontend/src/data/portfolio.ts`.
- **AI Assistant Data:** Mirror the update in `backend/app/knowledge_base/skills.md`, `education.md`, or `experience.md`, then re-run `python -m app.rag.ingestion`.

### D. Architecture Diagrams in `Vidyanshu AI` Chat
- **Verified Project Diagrams:** Asking *"Explain his CloudImage architecture"* (or any of the 5 seeded projects) automatically attaches its verified architecture diagram inside the chat bubble.
- **AI-Designed Diagrams:** If you add a new project only in `knowledge_base/*.md` or ask a custom architecture question (e.g., *"Design the architecture diagram of Vidyanshu's Portfolio RAG chatbot"*), `backend/app/rag/diagram.py` prompts Gemini to generate a grounded 3–6 node JSON diagram rendered visually by `ChatArchitectureDiagram.tsx`.

---

## 6. REST API Reference

Base URL prefix: `/api/v1` (Interactive OpenAPI Docs: `/docs`)

| Endpoint | Method | Purpose | Status Codes |
| :--- | :--- | :--- | :--- |
| `/api/v1/health` | `GET` | Verifies API, PostgreSQL connection, and `pgvector` extension | `200`, `503` |
| `/api/v1/projects` | `GET` | Lists all seeded portfolio projects ordered by `display_order` | `200` |
| `/api/v1/projects/{project_id}` | `GET` | Fetch single project by UUID or `slug` | `200`, `404` |
| `/api/v1/chat` | `POST` | Grounded RAG chat (`stream: false` JSON or `stream: true` SSE) | `200`, `422`, `429`, `503` |
| `/api/v1/chat/sessions/{session_id}` | `GET` | Loads conversation turns for a session UUID (sources omitted publicly) | `200`, `404` |
| `/api/v1/contact` | `POST` | Validates, sanitizes, stores inquiry in DB, and sends SMTP email | `201`, `400`, `422`, `429` |

---

## 7. Testing & Verification Commands

### Backend Tests & Migration Check
```powershell
Push-Location backend
.\.venv\Scripts\pytest.exe -v
.\.venv\Scripts\alembic.exe upgrade head --sql
Pop-Location
```

### Frontend Contract Tests, TypeScript, ESLint & Build
```powershell
npm --prefix frontend test
.\frontend\node_modules\.bin\tsc.cmd -p frontend\tsconfig.json --noEmit
npm --prefix frontend run lint
npm --prefix frontend run build
```

### Docker Image Verification
```powershell
docker build -t portfolio-backend:check backend
```

---

## 8. Docker Rebuild & Cloud Redeployment Guide

### A. Updating & Rebuilding Locally with Docker
1. **If you changed Python dependencies or backend code (`backend/`):**
   ```powershell
   docker build -t portfolio-backend:check backend
   ```
2. **If you changed `docker-compose.yml` or need to restart local PostgreSQL:**
   ```powershell
   docker compose down
   docker compose up -d
   ```
3. **If you modified ORM models in `backend/app/database/models.py`:**
   ```powershell
   Push-Location backend
   .\.venv\Scripts\alembic.exe revision --autogenerate -m "describe_change"
   .\.venv\Scripts\alembic.exe upgrade head
   Pop-Location
   ```

### B. Initial Cloud Deployment & Redeploying After Updates

```mermaid
flowchart LR
    Edit["Update Code, Projects, Diagrams or KB *.md"] --> Test["Run pytest, npm test, tsc, eslint, next build"]
    Test --> Push["git add . && git commit && git push origin main"]
    Push --> CI["GitHub Actions CI (.github/workflows/ci.yml)"]
    Push --> Vercel["Vercel Auto-Deploy (frontend/)"]
    Push --> Render["Render Docker Build (backend/Dockerfile)"]
    Render --> Boot["start.sh: alembic upgrade head -> kb ingestion -> uvicorn"]
    Boot --> Live["Live Production Portfolio + Vidyanshu AI"]
```

1. **Database (Neon or Supabase Free Tier):**
   - Create a PostgreSQL database with `pgvector` enabled (`CREATE EXTENSION IF NOT EXISTS vector;`).
   - Copy the Postgres connection string.
2. **Backend (Render Free Tier Docker Web Service):**
   - Push this repository to GitHub (`main` branch).
   - Connect your repo on Render using **`render.yaml`** (or Web Service -> Docker, Root Directory `backend`).
   - Set environment variables in Render (`DATABASE_URL`, `GEMINI_API_KEY`, `CORS_ORIGINS`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `CONTACT_RECIPIENT_EMAIL`).
   - On every deploy, `backend/start.sh` automatically runs `alembic upgrade head`, ingests changed `knowledge_base/*.md` files, and boots Uvicorn.
3. **Frontend (Vercel Hobby Free Tier):**
   - Import the GitHub repo in Vercel with **Root Directory** = `frontend`.
   - Set `NEXT_PUBLIC_API_URL` (your Render URL) and `NEXT_PUBLIC_SITE_URL` (your Vercel URL).
4. **How to Redeploy After Any Future Update:**
   ```powershell
   # 1. Run local tests first
   Push-Location backend; .\.venv\Scripts\pytest.exe -v; Pop-Location
   npm --prefix frontend test
   npm --prefix frontend run lint

   # 2. Commit and push to GitHub
   git add .
   git commit -m "Update portfolio projects and knowledge base"
   git push origin main
   ```
   Pushing to `main` automatically triggers:
   - **GitHub Actions CI** (`.github/workflows/ci.yml`)
   - **Vercel** frontend rebuild
   - **Render** Docker rebuild + Alembic migration + `pgvector` KB re-ingestion

---

## 9. Private Monitoring & Daily Health Automation

- **Automated Daily Keep-Active & Health Check (`.github/workflows/daily-health-check.yml`):**
  Runs every day at **12:00 PM IST (`30 6 * * *` UTC)** (and manually via **Actions -> Run workflow**) to wake Render, check `/api/v1/health` (`database: connected`, `pgvector: true`), `/api/v1/projects`, and Vercel routes (`/`, `/projects/agentx`, `/resume`).
- **View Private RAG Retrieval Audit Logs (Local):**
  ```powershell
  Get-Content backend\logs\rag_retrieval.jsonl -Tail 20
  ```
- **Query Saved Contact Inquiries in PostgreSQL:**
  ```powershell
  docker exec -it portfolio_postgres psql -U portfolio_user -d portfolio_db -c "SELECT sender_name, sender_email, subject, message, created_at FROM contact_messages ORDER BY created_at DESC;"
  ```

---

## 10. Free-Tier Notes & Troubleshooting

- **Render Free Tier Cold Starts:** Free web services spin down after 15 minutes of inactivity (~30–50s wake-up on the first request). The `Vidyanshu AI` drawer pings `/api/v1/health` on open to warm it up automatically.
- **Browser Still Calling Old Port After Editing `.env.local`:** Next.js bakes `NEXT_PUBLIC_*` variables when the dev server starts—restart `npm --prefix frontend run dev` after changing `frontend/.env.local`.
- **Gmail SMTP Not Delivering:** Ensure `SMTP_HOST=smtp.gmail.com` (not `https://gmail.com`), use a 16-character Google App Password (not your regular Gmail password), and restart FastAPI after editing `backend/.env`.
- **Gemini Model Availability:** Default chat model is `gemini-3.5-flash-lite` and embedding model is `gemini-embedding-001` (`768` dimensions).
