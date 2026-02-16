AI Agent Arena 2.0

Agent Arena is an AI battleground platform designed for financial data analysis. It leverages **LangGraph** to pit multiple AI agents to analyze uploaded datasets, providing users with insights, AI confidence tracking, and an interactive voting system.

---

## Key Features

- **Multi-Agent Orchestration**: Specialized financial agents powered by LangGraph that "debate" and analyze your data.
- **Real-Time Streaming**: Live streaming of AI thought processes and responses via Server-Sent Events (SSE).
- **Interactive Data Summary**: Automatic processing of uploaded CSVs to provide a high-level overview of data health.
- **Visual Analytics**: Dynamic Line Charts (Chart.js) tracking agent confidence and sentiment throughout the analysis.
- **Dockerized Environment**: Fully containerized stack for seamless "one-command" setup across any OS.

---

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (Turbopack)
- **Styling**: Tailwind CSS
- **Icons & UI**: Lucide React & Radix UI
- **Charts**: Chart.js

### Backend
- **Framework**: FastAPI (Python 3.12)
- **Orchestration**: LangGraph
- **AI Integration**: OpenAI SDK (GPT-4o/GPT-3.5)
- **Data Handling**: Pandas & NumPy

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Environment**: WSL2 (for Windows users)

---

## Installation & Setup

### 1. Prerequisites
- [Docker Desktop](https://www.docker.com/) (Ensure WSL 2 backend is enabled if using Windows)
- An OpenAI API Key

### 2. Configure Environment Variables
Create the following files on your local machine.

**Backend (`/backend/.env`):**
```text
OPENAI_API_KEY=sk-your-openai-key-here
```

Frontend (/frontend/.env.local):
```text
NEXT_PUBLIC_BACKEND=http://localhost:8000
```

### 3. Launch the Application

Navigate to the root directory and run:

```text
docker compose up --build
```

** Web Interface: http://localhost:3000

Usage Guide

Upload: Use the dashboard to upload a financial CSV file.

Battle: Click "Start Battle" to trigger the LangGraph agents.

Evaluate: Check over the responses nd cast your vote for the most insightful agent!

---
