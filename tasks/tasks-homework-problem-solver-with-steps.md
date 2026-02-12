## Relevant Files

- `src/backend/solver/ProblemClassifier.ts` - Classifies input into subject (math/physics) and level (primary/middle, high school, intro-university).
- `src/backend/solver/SolutionEngine.ts` - Core engine to generate structured step-by-step solutions with reasoning.
- `src/backend/solver/ConceptExtractor.ts` - Extracts and formats key concepts and formulas from a solved problem.
- `src/backend/solver/PracticeProblemGenerator.ts` - Generates similar practice problems, hints, and optional full solutions.
- `src/backend/solver/types.ts` - Shared TypeScript types/interfaces for problem, steps, reasoning, concepts, and practice problems.
- `src/backend/solver/__tests__/ProblemClassifier.test.ts` - Unit tests for `ProblemClassifier.ts`.
- `src/backend/solver/__tests__/SolutionEngine.test.ts` - Unit tests for `SolutionEngine.ts`.
- `src/backend/solver/__tests__/ConceptExtractor.test.ts` - Unit tests for `ConceptExtractor.ts`.
- `src/backend/solver/__tests__/PracticeProblemGenerator.test.ts` - Unit tests for `PracticeProblemGenerator.ts`.
- `src/frontend/components/HomeworkSolverPage.tsx` - Main UI for problem input and displaying results.
- `src/frontend/components/SolutionSteps.tsx` - Renders step-by-step solution and reasoning.
- `src/frontend/components/KeyConceptsPanel.tsx` - Renders key concept boxes.
- `src/frontend/components/PracticeProblemsSection.tsx` - Renders generated practice problems and controls for hints/solutions.
- `src/frontend/components/__tests__/HomeworkSolverPage.test.tsx` - UI tests for the main page.
- `src/frontend/components/__tests__/SolutionSteps.test.tsx` - UI tests for steps/reasoning rendering.
- `src/frontend/components/__tests__/KeyConceptsPanel.test.tsx` - UI tests for key concepts rendering.
- `src/frontend/components/__tests__/PracticeProblemsSection.test.tsx` - UI tests for practice problems flow.

## Instructions for Completing Tasks

**IMPORTANT:** As you complete each task, update this file by changing `- [ ]` to `- [x]`.  
Update after each sub-task, not just the parent.

## Tasks

- [ ] 0.0 Create feature branch
  - [ ] 0.1 Create and checkout a new branch for this feature (e.g., `git checkout -b feature/homework-problem-solver-with-steps`)

- [ ] 1.0 Define solution architecture and data flow
  - [ ] 1.1 Review `prd-homework-problem-solver-with-steps.md` and confirm scope for v1.
  - [ ] 1.2 Decide on backend stack (e.g., Node/Express, API routes, or existing backend) and where solver components will live.
  - [ ] 1.3 Define domain models and TypeScript interfaces in `src/backend/solver/types.ts` for problems, steps, reasoning, concepts, and practice problems.
  - [ ] 1.4 Design the high-level data flow from frontend input → backend solver → structured response → frontend rendering.
  - [ ] 1.5 Document the solver API contract (request/response JSON schema) to be used by frontend.
  - [ ] 1.6 Align on error-handling strategy and response format for invalid/unsolved problems.

- [ ] 2.0 Implement core problem understanding and classification service
  - [ ] 2.1 Create `ProblemClassifier.ts` with a function that accepts raw problem text and returns subject and level.
  - [ ] 2.2 Implement basic heuristics or model calls to distinguish math vs physics problems.
  - [ ] 2.3 Implement logic to infer rough difficulty/grade band from problem structure and content.
  - [ ] 2.4 Ensure classifier outputs are compatible with the shared types in `types.ts`.
  - [ ] 2.5 Write unit tests in `ProblemClassifier.test.ts` covering typical math and physics examples at different levels.
  - [ ] 2.6 Integrate classifier into the solver API so every incoming problem is classified before solving.

- [ ] 3.0 Implement step-by-step solution generation with reasoning
  - [ ] 3.1 Create `SolutionEngine.ts` with a main function that takes classified problem input and returns structured steps.
  - [ ] 3.2 Implement logic (or model prompts) to produce numbered steps, each with operation, intermediate result, and reasoning text.
  - [ ] 3.3 Ensure final step clearly outputs the final answer and units where applicable.
  - [ ] 3.4 Handle ambiguous or underspecified problems by emitting explicit assumptions or clarification messages.
  - [ ] 3.5 Keep explanations aligned with level (simpler language for younger students, more formal for advanced ones).
  - [ ] 3.6 Add unit tests in `SolutionEngine.test.ts` for representative math and physics problems.

- [ ] 4.0 Implement key concept extraction and presentation
  - [ ] 4.1 Create `ConceptExtractor.ts` that derives key concepts from the problem and/or solution steps.
  - [ ] 4.2 Implement mapping from patterns in the solution (e.g., formulas, equations) to named concepts (e.g., Pythagorean theorem, Newton’s Second Law).
  - [ ] 4.3 Attach short descriptions and core formulas for each identified concept.
  - [ ] 4.4 Ensure the extractor prioritizes the main concept when multiple are present.
  - [ ] 4.5 Write unit tests in `ConceptExtractor.test.ts` to verify concept detection and descriptions.
  - [ ] 4.6 Integrate `ConceptExtractor` into the solver pipeline so concepts are returned in the API response.

- [ ] 5.0 Implement similar practice problem generation (with hints and full solutions)
  - [ ] 5.1 Create `PracticeProblemGenerator.ts` that generates at least two similar problems from the original solved problem.
  - [ ] 5.2 Ensure generated problems reuse the same underlying concept(s) but vary numbers/context/wording.
  - [ ] 5.3 Implement hint generation (2–3 progressive hints per practice problem).
  - [ ] 5.4 Reuse `SolutionEngine` to optionally generate full solutions for practice problems on demand.
  - [ ] 5.5 Write unit tests in `PracticeProblemGenerator.test.ts` to check similarity and variety.
  - [ ] 5.6 Wire practice problem generation into the solver API response format.

- [ ] 6.0 Build user interface for input, results view, and interactions
  - [ ] 6.1 Create `HomeworkSolverPage.tsx` with problem input area and “Solve” button.
  - [ ] 6.2 Implement API call from the page to the backend solver endpoint.
  - [ ] 6.3 Build `SolutionSteps.tsx` to render numbered steps with operation, intermediate result, and reasoning.
  - [ ] 6.4 Build `KeyConceptsPanel.tsx` to display concept name, description, and core formula in a clear layout.
  - [ ] 6.5 Build `PracticeProblemsSection.tsx` to list generated practice problems with “Show hint” and “Show solution” controls.
  - [ ] 6.6 Implement loading, empty, and error states on the main page.
  - [ ] 6.7 Style the UI for readability on both desktop and mobile, keeping it simple and student-friendly.

- [ ] 7.0 Implement performance, safety checks, and error handling
  - [ ] 7.1 Add timeouts and fallback behaviour for slow or failed solver calls.
  - [ ] 7.2 Implement input validation and friendly error messages for invalid or empty problems.
  - [ ] 7.3 Add safeguards to avoid returning obviously harmful or inappropriate content in explanations or examples.
  - [ ] 7.4 Standardize error response format from the backend and surface it clearly in the UI.
  - [ ] 7.5 Log key failures (without sensitive data) for debugging and quality monitoring.

- [ ] 8.0 Add tests, QA, and success-metric instrumentation
  - [ ] 8.1 Write unit tests for backend components (`ProblemClassifier`, `SolutionEngine`, `ConceptExtractor`, `PracticeProblemGenerator`).
  - [ ] 8.2 Write component and integration tests for frontend components (`HomeworkSolverPage`, `SolutionSteps`, `KeyConceptsPanel`, `PracticeProblemsSection`).
  - [ ] 8.3 Add basic analytics hooks (e.g., number of problems solved, hints/solutions revealed) according to success metrics.
  - [ ] 8.4 Perform manual QA with a sample set of math and physics problems at different levels.
  - [ ] 8.5 Review solution quality with at least one teacher/tutor and capture feedback for future iterations.

