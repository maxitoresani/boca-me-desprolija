"use client";

import React from "react";
import { Star, X } from "lucide-react";
import { MAX_IDOLS, OTHER_IDOLS } from "@/data/cultureData";
import { useAppPreferences } from "./ThemeProvider";
import { StatsAndPalmaresSection } from "./modules/StatsAndPalmaresSection";

export function NavModals() {
  const { activeNavModal, setActiveNavModal } = useAppPreferences();

  if (!activeNavModal) return null;

  const idolsList = activeNavModal === "max-idols" ? MAX_IDOLS : OTHER_IDOLS;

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
                    ? "Las leyendas eternas con sus fotos icónicas y títulos."
                    : "Referentes históricos del club (editables desde tu panel)."}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {idolsList.map((idol) => (
                <div
                  key={idol.id}
                  className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#041024] text-white shadow-lg flex flex-col justify-between"
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={idol.image}
                      alt={idol.name}
                      onError={(e) => {
                        e.currentTarget.src = "/images/hinchada-azul-oro.jpg";
                      }}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041024] via-[#041024]/30 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-[#041024]/80 border border-yellow-400/50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-yellow-300">
                      {idol.nickname}
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="text-base font-black">{idol.name}</h3>
                    <p className="text-[11px] text-yellow-300 font-semibold">{idol.titles}</p>
                    <p className="text-xs text-slate-200">{idol.description}</p>
                    <p className="text-[11px] italic text-yellow-200 pt-1">“{idol.quote}”</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
