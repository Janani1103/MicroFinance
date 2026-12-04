# Microfinance Management System

A full-stack Microfinance Management System built with separate Next.js applications for Frontend and Backend.

## Architecture

- **Frontend** (`frontend/`): Next.js (App Router, TypeScript, Tailwind CSS) — `http://localhost:3000`
- **Backend** (`backend/`): Next.js API-only (App Router, TypeScript, MongoDB/Mongoose) — `http://localhost:5000`

> Note: Only the `backend` connects to MongoDB. The `frontend` communicates with `backend` via REST APIs.

## Getting Started

### 1. Frontend
```bash
cd frontend
npm run dev
```

### 2. Backend
```bash
cd backend
npm run dev -- --port 5000
```

## UI Theme (Green + White)
- Deep Green: `#064E3B`
- Primary Green: `#15803D`
- Light Green: `#DCFCE7`
- White: `#FFFFFF`
