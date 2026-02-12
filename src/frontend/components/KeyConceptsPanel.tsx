import React from "react";
import type { KeyConcept } from "@backend/solver/types";

interface Props {
  concepts: KeyConcept[];
}

export const KeyConceptsPanel: React.FC<Props> = ({ concepts }) => {
  if (!concepts?.length) return null;

  return (
    <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-3">
      <h2 className="text-xl font-semibold tracking-tight">Key Concepts</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {concepts.map((concept) => (
          <div
            key={concept.id}
            className="rounded-lg border border-indigo-100 bg-indigo-50/60 px-3 py-2 text-sm space-y-1"
          >
            <p className="font-semibold text-indigo-900">{concept.name}</p>
            <p className="text-slate-800">{concept.description}</p>
            {concept.formula && (
              <p className="text-xs font-mono text-slate-700 bg-white/70 rounded px-2 py-1 inline-block mt-1">
                {concept.formula}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

