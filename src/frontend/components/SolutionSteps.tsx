import React from "react";
import type { Step, FinalAnswer } from "@backend/solver/types";

interface Props {
  steps: Step[];
  finalAnswer: FinalAnswer;
}

export const SolutionSteps: React.FC<Props> = ({ steps, finalAnswer }) => {
  if (!steps.length) return null;

  return (
    <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">Step-by-Step Solution</h2>
      <ol className="space-y-3 list-decimal list-inside text-sm">
        {steps.map((step) => (
          <li key={step.index} className="space-y-1">
            <p className="font-medium text-slate-800">{step.operation}</p>
            {step.expression && (
              <p className="font-mono text-xs text-slate-700 bg-slate-50 border border-slate-100 rounded px-2 py-1">
                {step.expression}
              </p>
            )}
            <p className="text-slate-700">{step.reasoning}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4 border-t border-slate-200 pt-4 text-sm">
        <p className="font-semibold text-slate-900">Final answer</p>
        <p className="text-slate-800">
          {finalAnswer.value}
          {finalAnswer.units ? ` ${finalAnswer.units}` : ""}
        </p>
        {finalAnswer.reasoning && (
          <p className="mt-1 text-slate-700">{finalAnswer.reasoning}</p>
        )}
      </div>
    </section>
  );
};

