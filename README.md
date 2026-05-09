# qpl-project (Pursuit Workshop @ LIC)

A full-stack web application starter built for the Pursuit workshop at Queens Public Library (LIC) on May 9, 2026.

## 🚀 Overview

This project provides a pre-configured foundation for building full-stack applications with a modern web stack. It includes a Next.js frontend and a TypeScript-powered Express backend, already wired together for seamless development.

## 🛠️ Tech Stack

- **Frontend:** [Next.js](https://nextjs.org/) (React, TypeScript, Tailwind CSS)
- **Backend:** [Node.js](https://nodejs.org/) with [Express](https://expressjs.com/) (TypeScript, ESM)
- **Package Manager:** `npm`

## 📂 Project Structure

```text
qpl_event_20260509/
├── frontend/          # Next.js web application
├── backend/           # Express.js API server
└── GEMINI.md          # Internal project guidelines & engineering standards
```

## 🏁 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher recommended)
- `npm`

### 1. Installation

Install dependencies for both the frontend and backend:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Running the Application

To start the full-stack environment, you'll need two terminal windows:

**Terminal 1: Backend**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5001
```

**Terminal 2: Frontend**
```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the live application and its connection status to the backend.

## 📖 Instructions

Detailed engineering standards and workshop-specific goals can be found in [GEMINI.md](./GEMINI.md).

---
*Created for Pursuit | Queens Public Library, LIC Branch | 2026-05-09*
