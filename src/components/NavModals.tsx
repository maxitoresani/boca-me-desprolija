"use client";

import React, { useState } from "react";
import { Award, Share2, Sparkles, Star, X } from "lucide-react";
import { IDOLOS_LIST, JsonIdolItem, MAXIMOS_IDOLOS_LIST } from "@/data/idolsFromJson";
import { useAppPreferences } from "./ThemeProvider";
import { StatsAndPalmaresSection } from "./modules/StatsAndPalmaresSection";

export function NavModals() {
  const { activeNavModal, setActiveNavModal } = useAppPreferences();
  const [selectedIdol, setSelectedIdol] = useState<JsonIdolItem | null>(null);

  if (!activeNavModal) return null;

  const idolsList =
    activeNavModal === "max-idols" ? MAXIMOS_IDOLOS_LIST : IDOLOS_LIST;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto rounded-3xl border border-yellow-400/35 bg-[var(--bg-primary)] p-5 sm:p-7 shadow-2xl">
        <button
          onClick={() => setActiveNavModal(null)}
          className="sticky top-0 float-right z-20 rounded-full bg-white/10 p-2 text-[var(--text-primary)] hover:bg-white/20 cursor-pointer"
          aria-label="Cerrar"
        >
          <X className="h-5 w-5" />
        </button>

        {activeNavModal === "stats" && <StatsAndPalmaresSection />}

        {(activeNavModal === "max-idols" || activeNavModal === "idols") && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Star className="h-5 w-5 text-[var(--accent-gold)]" />
              <div>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                  {activeNavModal === "max-idols" ? "Máximos Ídolos" : "Ídolos"}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  {activeNavModal === "max-idols"
                    ? "Las leyendas máximas de Boca. Tocá cualquier figura para ver su biografía completa y estadísticas."
                    : "Gloria eterna azul y oro. Tocá cualquier ídolo para ver su biografía, números y momento icónico."}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {idolsList.map((idol) => (
                <button
                  key={idol.id}
                  type="button"
                  onClick={() => setSelectedIdol(idol)}
                  className="text-left overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#041024] text-white shadow-lg flex flex-col justify-between hover:border-yellow-400/60 transition cursor-pointer"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={idol.image}
                      alt={idol.nombre}
                      onError={(e) => {
                        e.currentTarget.src = "/images/hinchada-azul-oro.jpg";
                      }}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041024] via-[#041024]/30 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-[#041024]/85 border border-yellow-400/50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-yellow-300">
                      {idol.apodo}
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="text-base font-black">{idol.nombre}</h3>
                    <p className="text-[11px] text-yellow-300 font-semibold">
                      {idol.estadisticas.titulos_en_boca} títulos • {idol.estadisticas.partidos} PJ
                      {idol.estadisticas.goles !== null ? ` • ${idol.estadisticas.goles} goles` : ""}
                    </p>
                    <p className="text-xs text-slate-200">{idol.resena_corta}</p>
                    <div className="pt-1 text-[11px] font-bold text-yellow-300">
                      Ver biografía completa →
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedIdol && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIdol(null)}
        >
          <div
            className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-3xl border border-yellow-400/40 bg-[#041024] text-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdol(null)}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
              aria-label="Cerrar biografía"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-4 pr-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedIdol.image}
                alt={selectedIdol.nombre}
                className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top border border-yellow-400/50 shadow"
              />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-yellow-300">
                  {selectedIdol.apodo} • {selectedIdol.posicion_o_rol}
                </span>
                <h3 className="text-xl font-black text-white">{selectedIdol.nombre}</h3>
                <div className="text-xs text-slate-300">{selectedIdol.periodos_en_boca}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                <div className="font-mono text-xl font-black text-yellow-300">
                  {selectedIdol.estadisticas.partidos}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-slate-300">Partidos</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                <div className="font-mono text-xl font-black text-yellow-300">
                  {selectedIdol.estadisticas.goles ?? "DT"}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-slate-300">
                  {selectedIdol.estadisticas.goles !== null ? "Goles" : "Rol"}
                </div>
              </div>
              <div className="rounded-2xl border border-yellow-400/35 bg-yellow-400/15 p-3 text-center">
                <div className="font-mono text-xl font-black text-yellow-300">
                  {selectedIdol.estadisticas.titulos_en_boca}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-yellow-200">Títulos</div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-sky-300">
                <Award className="h-3.5 w-3.5" />
                Biografía Completa
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-100">
                {selectedIdol.biografia_completa}
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-400/35 bg-yellow-400/10 p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-yellow-300">
                <Sparkles className="h-3.5 w-3.5" />
                Momento Icónico
              </div>
              <p className="text-xs sm:text-sm text-yellow-100">{selectedIdol.momento_iconico}</p>
            </div>

            <div className="flex justify-end">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `🔵🟡 ${selectedIdol.nombre} (${selectedIdol.apodo}) en Boca: ${selectedIdol.estadisticas.titulos_en_boca} títulos, ${selectedIdol.estadisticas.partidos} partidos.\n\nMirá su historia completa en Boca me desprolija 👉 https://www.bocamedesprolija.com.ar`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30"
              >
                <Share2 className="h-3.5 w-3.5" />
                Compartir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
