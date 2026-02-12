import React, { useState } from "react";
import { SolutionSteps } from "./SolutionSteps";
import { KeyConceptsPanel } from "./KeyConceptsPanel";
import { PracticeProblemsSection } from "./PracticeProblemsSection";
import type {
  SolveResponse,
  PracticeProblem,
} from "@backend/solver/types";

export const HomeworkSolverPage: React.FC = () => {
  const [problemText, setProblemText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [solution, setSolution] = useState<SolveResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSolution(null);

    const trimmed = problemText.trim();
    if (!trimmed) {
      setError("Please enter a math or physics problem first.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/solve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ problemText: trimmed }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || "Something went wrong while solving the problem.");
      }

      const data: SolveResponse = await res.json();
      setSolution(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unexpected error.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center px-4 py-10">
      <div className="w-full max-w-5xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Homework Problem Solver with Steps
          </h1>
          <p className="text-sm text-slate-600">
            Paste a math or physics problem. Get a step-by-step solution, reasoning, key concepts, and similar practice problems.
          </p>
        </header>

        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Problem
              <textarea
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[120px]"
                placeholder="E.g. A car accelerates from rest at 2 m/s² for 5 seconds. What is its final velocity?"
                value={problemText}
                onChange={(e) => setProblemText(e.target.value)}
              />
            </label>
            <div className="flex items-center justify-between gap-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Solving..." : "Solve Problem"}
              </button>
              {solution && (
                <p className="text-xs text-slate-500">
                  Detected: <span className="font-medium">{solution.subject}</span> • Level:{" "}
                  <span className="font-medium">{solution.level}</span>
                </p>
              )}
            </div>
          </form>
          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
              {error}
            </p>
          )}
        </section>

        {solution && (
          <section className="space-y-6">
            <SolutionSteps steps={solution.steps} finalAnswer={solution.finalAnswer} />
            <KeyConceptsPanel concepts={solution.keyConcepts} />
            <PracticeProblemsSection practiceProblems={solution.practiceProblems as PracticeProblem[]} />
          </section>
        )}
      </div>
    </div>
  );
};

