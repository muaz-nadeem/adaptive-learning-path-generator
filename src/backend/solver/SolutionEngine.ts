import type {
  FinalAnswer,
  Level,
  SolveResponse,
  Step,
  Subject,
  KeyConcept,
  PracticeProblem,
} from "./types";
import { classifyProblem } from "./ProblemClassifier";
import { gemini } from "../llmClient";

function validateAndNormalizeSolution(parsed: unknown): {
  steps: Step[];
  finalAnswer: FinalAnswer;
  keyConcepts: KeyConcept[];
  practiceProblems: PracticeProblem[];
} {
  if (
    !parsed ||
    typeof parsed !== "object" ||
    !("steps" in parsed) ||
    !Array.isArray((parsed as { steps: unknown }).steps) ||
    (parsed as { steps: unknown[] }).steps.length === 0
  ) {
    throw new Error("The AI response did not include any steps.");
  }

  const anyParsed = parsed as {
    steps: unknown[];
    finalAnswer?: unknown;
    keyConcepts?: unknown;
    practiceProblems?: unknown;
  };

  const steps: Step[] = anyParsed.steps.map((raw, idx) => {
    const step = raw as Partial<Step>;

    const index =
      typeof step.index === "number" && Number.isFinite(step.index)
        ? step.index
        : idx + 1;

    const operation =
      typeof step.operation === "string" ? step.operation.trim() : "";

    const reasoning =
      typeof step.reasoning === "string" ? step.reasoning.trim() : "";

    const expression =
      typeof step.expression === "string"
        ? step.expression.trim()
        : step.expression ?? null;

    if (!operation || !reasoning) {
      throw new Error(
        "The AI response included steps without proper explanations. Please try again."
      );
    }

    return {
      index,
      operation,
      expression,
      reasoning,
    };
  });

  if (!anyParsed.finalAnswer || typeof anyParsed.finalAnswer !== "object") {
    throw new Error("The AI response did not include a final answer.");
  }

  const rawFinal = anyParsed.finalAnswer as Partial<FinalAnswer>;

  if (!rawFinal.value || typeof rawFinal.value !== "string") {
    throw new Error("The AI response did not include a valid final answer value.");
  }

  const finalAnswer: FinalAnswer = {
    value: rawFinal.value.trim(),
    units:
      typeof rawFinal.units === "string"
        ? rawFinal.units.trim()
        : rawFinal.units ?? null,
    reasoning:
      typeof rawFinal.reasoning === "string"
        ? rawFinal.reasoning.trim()
        : rawFinal.reasoning ?? null,
  };

  const rawKeyConcepts = Array.isArray(anyParsed.keyConcepts)
    ? (anyParsed.keyConcepts as unknown[])
    : [];

  const keyConcepts: KeyConcept[] = rawKeyConcepts
    .map((kc) => {
      const k = kc as Partial<KeyConcept>;
      return {
        id: typeof k.id === "string" ? k.id : "",
        name: typeof k.name === "string" ? k.name : "",
        description:
          typeof k.description === "string" ? k.description : "",
        formula:
          typeof k.formula === "string"
            ? k.formula.trim()
            : k.formula ?? null,
      };
    })
    .filter((kc) => kc.id && kc.name && kc.description);

  const rawPractice = Array.isArray(anyParsed.practiceProblems)
    ? (anyParsed.practiceProblems as unknown[])
    : [];

  const practiceProblems: PracticeProblem[] = rawPractice
    .map((pp, idx) => {
      const p = pp as Partial<PracticeProblem>;
      const hints = Array.isArray(p.hints)
        ? p.hints.filter(
            (h): h is string =>
              typeof h === "string" && h.trim().length > 0
          )
        : [];

      return {
        id:
          typeof p.id === "string" && p.id
            ? p.id
            : `practice-${idx + 1}`,
        problemText:
          typeof p.problemText === "string" ? p.problemText : "",
        hints,
        solutionSummary:
          typeof p.solutionSummary === "string"
            ? p.solutionSummary.trim()
            : p.solutionSummary ?? null,
      };
    })
    .filter((pp) => pp.problemText.trim().length > 0);

  return { steps, finalAnswer, keyConcepts, practiceProblems };
}

async function generateSolutionWithLLM(options: {
  problemText: string;
  subject: Subject;
  level: Level;
}): Promise<{
  steps: Step[];
  finalAnswer: FinalAnswer;
  keyConcepts: KeyConcept[];
  practiceProblems: PracticeProblem[];
}> {
  const { problemText, subject, level } = options;

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

const model = gemini.getGenerativeModel({ model: "gemini-2.5-flash" });

  const levelGuidance =
    level === "primary_middle"
      ? "Use very simple language suitable for a primary or middle school student. Avoid jargon."
      : level === "high_school"
        ? "Use clear language for a high school student. Use proper notation but explain technical terms."
        : level === "intro_university"
          ? "Use formal mathematical/physical notation appropriate for a first-year university student."
          : "Use clear, student-friendly language.";

  const prompt = `You are an expert math and physics tutor. A student has given you the following problem to solve.

Subject: ${subject}
Level: ${level}

PROBLEM:
${problemText}

You MUST actually solve this specific problem completely with real calculations. Do NOT give generic or placeholder answers.

INSTRUCTIONS:
1. Solve the problem step by step, showing every intermediate calculation.
2. Each step must include the actual mathematical/physical operation performed and the resulting expression or value.
3. Each step must include a reasoning sentence that explains WHY you are doing that step (not just restating the operation).
4. The final answer must be the correct numerical or symbolic answer to the problem, with units if applicable.
5. Identify 1-3 key concepts (theorems, laws, formulas) used in the solution.
6. Generate exactly 2 practice problems that test the same concept(s) but with different numbers/context.
7. For each practice problem, provide 2-3 progressive hints and a brief solution summary.
8. ${levelGuidance}

Respond ONLY with raw JSON (no markdown, no code fences, no extra text). Use double quotes for all keys and string values.

JSON shape:
{
  "steps": [
    {
      "index": 1,
      "operation": "description of the mathematical operation performed",
      "expression": "the resulting mathematical expression or value (e.g. 2x = 10)",
      "reasoning": "why this step is necessary"
    }
  ],
  "finalAnswer": {
    "value": "the actual computed answer (e.g. x = 5)",
    "units": "units if applicable, or null",
    "reasoning": "brief explanation of what the answer means"
  },
  "keyConcepts": [
    {
      "id": "concept-1",
      "name": "Name of the concept",
      "description": "1-3 sentence explanation of what this concept means",
      "formula": "the core formula if applicable, or null"
    }
  ],
  "practiceProblems": [
    {
      "id": "practice-1",
      "problemText": "A concrete practice problem with specific numbers",
      "hints": ["First progressive hint", "Second progressive hint", "Third hint close to the answer"],
      "solutionSummary": "Brief step-by-step solution for this practice problem"
    }
  ]
}

IMPORTANT: You must solve the problem with REAL calculations. The finalAnswer.value must be the actual correct answer. The steps must show real intermediate work. Practice problems must have concrete numbers, not placeholders.`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  let parsed: unknown;

  try {
    const cleaned = text.trim().replace(/```json/gi, "").replace(/```/g, "");
    const jsonStart = cleaned.indexOf("{");
    const jsonEnd = cleaned.lastIndexOf("}");

    if (jsonStart === -1 || jsonEnd === -1) {
      throw new Error("The AI response could not be parsed as JSON.");
    }

    const jsonString = cleaned.slice(jsonStart, jsonEnd + 1);
    parsed = JSON.parse(jsonString);
  } catch {
    throw new Error("The AI response could not be parsed as JSON.");
  }

  const { steps, finalAnswer, keyConcepts, practiceProblems } =
    validateAndNormalizeSolution(parsed);

  return {
    steps,
    finalAnswer,
    keyConcepts,
    practiceProblems,
  };
}

export async function solveProblem(problemText: string): Promise<SolveResponse> {
  const trimmed = problemText.trim();
  if (!trimmed) {
    throw new Error("Problem text cannot be empty.");
  }

  const { subject, level } = classifyProblem(trimmed);

  const {
    steps,
    finalAnswer,
    keyConcepts,
    practiceProblems,
  } = await generateSolutionWithLLM({ problemText: trimmed, subject, level });

  return {
    subject,
    level,
    steps,
    finalAnswer,
    keyConcepts,
    practiceProblems,
  };
}

