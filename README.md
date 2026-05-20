# AI Research & Thesis Assistant

A production-ready MVP web application for generating structured academic reports and thesis drafts.

## Project structure

- `backend/` - Node.js Express API with Groq-compatible AI integration
- `frontend/` - Vite + React + Tailwind UI for form input, editor, and export

## Setup

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

3. Create the backend environment file:
   ```bash
   cd ../backend
   cp .env.example .env
   ```
   Then add your Groq API key:
   ```text
   GROQ_API_KEY=your_api_key_here
   ```

## Run locally

1. Start the backend:
   ```bash
   cd backend
   npm run dev
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```

3. Open the frontend app at `http://localhost:5173`

## API endpoints

- `POST /api/generate/introduction`
- `POST /api/generate/literature`
- `POST /api/generate/full`
- `POST /api/generate/section`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/projects`
- `GET /api/projects`
- `GET /api/projects/:id`

## Features added

- Draft versioning for saved projects
- Authenticated dashboard to manage saved drafts
- Save draft button in the editor with version feedback

## Notes

- The system is designed to assist academic writing, not replace it.
- Generated content includes a disclaimer and encourages review.
- Fake citations are avoided by using placeholders such as `[Author, Year]`.
