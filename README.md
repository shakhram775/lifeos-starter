# LifeOS Starter (MVP) — Demo Scaffold

This scaffold provides a runnable MVP with backend (Node + Prisma/SQLite) and frontend (Next.js) and a mock AI adapter.

Quickstart (Docker)

1. Copy the scaffold to your local machine or clone the repo.
2. Create a `.env` file from `.env.example` (optional for demo).
3. Build and run with Docker Compose:

   docker-compose up --build

Open:
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000

Quickstart (local without Docker)

- Backend:
  cd backend
  npm install
  npx prisma migrate dev --name init
  npm run seed
  npm run start:dev

- Frontend:
  cd frontend
  npm install
  npm run dev

Optional: set OPENAI_API_KEY in backend/.env to enable live OpenAI adapter.

I pushed this scaffold on branch `scaffold/mvp`. I will not modify the `main` branch.
