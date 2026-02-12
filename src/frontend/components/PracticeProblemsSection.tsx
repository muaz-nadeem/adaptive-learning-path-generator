import React, { useState } from "react";
import type { PracticeProblem } from "@backend/solver/types";

interface Props {
  practiceProblems: PracticeProblem[];
}

export const PracticeProblemsSection: React.FC<Props> = ({ practiceProblems }) => {
  const [expanded, setExpanded] = useState<Record<string, { hintIndex: number; showSolution: boolean }>>({});

  if (!practiceProblems?.length) return null;

  const showNextHint = (id: string, totalHints: number) => {
    setExpanded((prev) => {
      const current = prev[id] ?? { hintIndex: -1, showSolution: false };
      const nextIndex = Math.min(current.hintIndex + 1, totalHints - 1);
      return { ...prev, [id]: { ...current, hintIndex: nextIndex } };
    });
  };

  const revealSolution = (id: string) => {
    setExpanded((prev) => {
      const current = prev[id] ?? { hintIndex: -1, showSolution: false };
      return { ...prev, [id]: { ...current, showSolution: true } };
    });
  };

  return (
    <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">Practice Problems</h2>
      <p className="text-sm text-slate-600">
        Try these on your own first. Reveal hints step by step, then show the full solution when you&apos;re ready.
      </p>
      <div className="space-y-4">
        {practiceProblems.map((p, index) => {
          const state = expanded[p.id] ?? { hintIndex: -1, showSolution: false };
          const totalHints = p.hints.length;

          return (
            <div
              key={p.id}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm space-y-2"
            >
              <p className="font-semibold text-slate-900">
                Practice Problem {index + 1}
              </p>
              <p className="text-slate-800">{p.problemText}</p>

              {state.hintIndex >= 0 && (
                <div className="mt-2 space-y-1">
                  <p className="text-xs font-semibold text-slate-700">Hints</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {p.hints.slice(0, state.hintIndex + 1).map((hint, i) => (
                      <li key={i}>{hint}</li>
                    ))}
                  </ul>
                </div>
              )}

              {state.showSolution && (
                <div className="mt-2 border-t border-slate-200 pt-2 text-xs space-y-1">
                  <p className="font-semibold text-slate-800">Solution (summary)</p>
                  <p className="text-slate-700">
                    {p.solutionSummary ??
                      "See the detailed solution steps as provided by the solver."}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mt-2">
                {totalHints > 0 && state.hintIndex < totalHints - 1 && (
                  <button
                    type="button"
                    className="inline-flex items-center rounded-md bg-slate-800 px-3 py-1 text-xs font-medium text-white hover:bg-slate-900"
                    onClick={() => showNextHint(p.id, totalHints)}
                  >
                    {state.hintIndex < 0 ? "Show first hint" : "Show next hint"}
                  </button>
                )}
                {!state.showSolution && (
                  <button
                    type="button"
                    className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-1 text-xs font-medium text-white hover:bg-indigo-700"
                    onClick={() => revealSolution(p.id)}
                  >
                    Show full solution
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

