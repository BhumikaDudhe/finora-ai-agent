# Finora — AI Financial Assistant

**Finora** is a full-stack AI financial assistant designed for real-time stock analysis, SIP/ROI calculations, and plain-English financial education. It pairs a modern **React + Tailwind CSS** workspace with a **FastAPI** backend powered by **Gemini AI (`gemini-3.5-flash-lite`)**, live market data via **`yfinance`**, and persistent chat history on **Neon DB (PostgreSQL)**.

It also includes a standalone **`agensi-skill/`** package ready for distribution on the **Agensi** marketplace.

---

## Features

- **Live Market Watch & Stock Analysis:** Real-time stock metrics (price, P/E ratio, market cap, dividend yield, 52-week high/low) fetched via `yfinance` tool calling inside Gemini AI.
- **Financial Calculators:** Exact SIP (Systematic Investment Plan), ROI, and P/E ratio calculations without LLM math guesswork.
- **Persistent Chat History:** Automatic message storage and retrieval powered by Neon DB (PostgreSQL).
- **Rich Markdown Rendering:** Cleanly formatted AI responses with bold metrics, headings, and bulleted breakdowns via `react-markdown`.
- **Agensi Skill Package:** Self-contained `SKILL.md`, finance glossary reference, and zero-dependency Python calculators ready to zip and publish.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Lucide React, `react-markdown`
- **Backend:** FastAPI, Uvicorn, Python 3.10+, `google-genai` SDK, `yfinance`, `psycopg2`
- **Database:** Neon DB (Serverless PostgreSQL)
- **Skill Packaging:** Agensi `SKILL.md` specification

---

## Project Structure

```text
finora-ai-agent/
├── frontend/               # React + Vite + Tailwind CSS UI
│   ├── src/
│   │   ├── App.jsx         # Landing page
│   │   └── Dashboard.jsx   # AI chat workspace & Live Market Watch
│   └── package.json
├── backend/                # FastAPI + Gemini AI + yfinance + Neon DB
│   ├── main.py             # API routes & Gemini tool-calling logic
│   ├── db.py               # Neon DB connection & chat_messages CRUD
│   ├── requirements.txt
│   └── .env                # Local secrets (excluded from Git)
└── agensi-skill/           # Standalone Agensi marketplace package
    ├── SKILL.md
    ├── references/
    │   └── finance_glossary.md
    └── scripts/
        └── calculators.py
