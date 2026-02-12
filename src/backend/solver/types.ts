export type Subject = "math" | "physics" | "other";

export type Level =
  | "primary_middle"
  | "high_school"
  | "intro_university"
  | "unknown";

export interface Step {
  index: number;
  operation: string;
  expression?: string | null;
  reasoning: string;
}

export interface FinalAnswer {
  value: string;
  units?: string | null;
  reasoning?: string | null;
}

export interface KeyConcept {
  id: string;
  name: string;
  description: string;
  formula?: string | null;
}

export interface PracticeProblem {
  id: string;
  problemText: string;
  hints: string[];
  solutionSummary?: string | null;
}

export interface SolveResponse {
  subject: Subject;
  level: Level;
  steps: Step[];
  finalAnswer: FinalAnswer;
  keyConcepts: KeyConcept[];
  practiceProblems: PracticeProblem[];
}

export interface SolveRequestBody {
  problemText: string;
}

