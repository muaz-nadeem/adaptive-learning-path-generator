## Homework Problem Solver – Tech Stack

### Overall Approach

- **Architecture**: SPA frontend + thin JSON API backend, both in **TypeScript**, with a server-side AI/LLM integration that returns structured JSON (steps, reasoning, concepts, practice problems).

### Frontend

- **Framework**: **React** with **Vite** and **TypeScript**.
- **UI Layout**: Components under `src/frontend/components` (e.g. `HomeworkSolverPage`, `SolutionSteps`, `KeyConceptsPanel`, `PracticeProblemsSection`).
- **Styling**: **Tailwind CSS** for fast, responsive, student-friendly UI.
- **Testing**: **Jest** + **React Testing Library** for component and integration tests.

### Backend

- **Runtime**: **Node.js (LTS)**.
- **Language**: **TypeScript**.
- **Framework**: **Fastify** or **Express** (start with one small HTTP server exposing a JSON API).
- **Structure**: Solver modules under `src/backend/solver`:
  - `ProblemClassifier.ts` – classify problem subject and level.
  - `SolutionEngine.ts` – produce step-by-step solution with reasoning.
  - `ConceptExtractor.ts` – extract and describe key concepts.
  - `PracticeProblemGenerator.ts` – generate similar problems, hints, and full solutions.
  - `types.ts` – shared solver domain types.
- **API**: `POST /api/solve` returning structured JSON for frontend to render.
- **Testing**: **Jest** + **ts-jest** for unit tests in `src/backend/solver/__tests__`.

### AI / LLM Integration

- **Location**: Encapsulated inside backend solver modules (e.g. `SolutionEngine.ts`, `PracticeProblemGenerator.ts`).
- **Pattern**: Use function-calling / JSON-schema style prompts so the LLM returns:
  - Classified subject/level.
  - Ordered steps with `operation`, `expression`, `reasoning`.
  - Final answer and units.
  - Key concepts and practice problems.
- **Provider**: Pluggable (e.g. OpenAI / Anthropic / equivalent) behind a small abstraction so it can be swapped without touching the rest of the codebase.

### Data and Infrastructure

- **Database**: **Supabase Postgres** as the primary production database.
- **ORM**: **Prisma** with TypeScript, using `prisma/schema.prisma` to define:
  - `Student` (optional, for authenticated users later).
  - `Problem` (stored problem text, subject, level).
  - `Solution` (steps, final answer, key concepts as JSON).
  - `PracticeProblem` (generated practice problems, hints, and solutions).
  - `Feedback` (student understanding and ratings for success metrics).
- **Connection**: `DATABASE_URL` from Supabase, used by Prisma as the single source of truth.
- **Migrations**: Managed via `npx prisma migrate` against Supabase.
- **Deployment**:
  - Frontend: Static build (Vite) served via CDN or from the Node server.
  - Backend: Node server containerized (Docker) or deployed to a simple Node hosting environment.

