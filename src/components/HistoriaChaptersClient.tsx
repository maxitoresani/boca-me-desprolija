"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface HistoriaEtapa {
  id: string;
  periodo: string;
  titulo: string;
  resumen_corto: string;
  desarrollo_completo: string;
  hitos_clave: string[];
  figuras_destacadas: string[];
}

export function HistoriaChaptersClient({ etapas }: { etapas: HistoriaEtapa[] }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      {etapas.map((etapa, idx) => {
        const isOpen = Boolean(expanded[etapa.id]);

        return (
          <article
            key={etapa.id}
            id={etapa.id}
            className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 sm:p-7 shadow-xl space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center rounded-full border border-yellow-400/40 bg-yellow-400/15 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
                  Etapa {idx + 1} • {etapa.periodo}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[var(--text-primary)]">
                  {etapa.titulo}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => toggle(etapa.id)}
                className="inline-flex items-center gap-1.5 self-start shrink-0 rounded-xl boca-gold-gradient px-3.5 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
              >
                {isOpen ? (
                  <>
                    Ocultar detalle
                    <ChevronUp className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Leer desarrollo completo
                    <ChevronDown className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {etapa.resumen_corto}
            </p>

            {isOpen && (
              <div className="space-y-4 pt-2 border-t border-[var(--border-subtle)]">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                  {etapa.desarrollo_completo}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-4 space-y-2">
                    <div className="text-xs font-extrabold uppercase text-[var(--accent-gold)]">
                      Hitos Clave
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-primary)]">
                      {etapa.hitos_clave.map((hito, i) => (
                        <li key={i}>• {hito}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/25 p-4 space-y-2">
                    <div className="text-xs font-extrabold uppercase text-sky-300">
                      Figuras Destacadas
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {etapa.figuras_destacadas.map((fig, i) => (
                        <span
                          key={i}
                          className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
                        >
                          {fig}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
