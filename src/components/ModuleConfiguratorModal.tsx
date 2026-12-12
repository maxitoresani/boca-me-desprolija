"use client";

import React from "react";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { MODULES } from "@/data/siteConfig";
import { useAppPreferences } from "./ThemeProvider";

export function ModuleConfiguratorModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { enabledModules, toggleModule, resetModules } = useAppPreferences();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card-solid)] text-[var(--text-primary)] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-5 w-5 text-[var(--accent-gold)]" />
            <div>
              <h3 className="text-lg font-bold">Gestor Modular (Vista Previa)</h3>
              <p className="text-xs text-[var(--text-muted)]">
                Prendé o apagá módulos en tiempo real. En Fase 3 esto se guarda en tu panel admin.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[var(--text-muted)] hover:bg-white/10"
            aria-label="Cerrar configurador"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-6 space-y-2.5">
          {MODULES.map((mod) => {
            const active = enabledModules[mod.key];
            return (
              <div
                key={mod.key}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-black/15 px-4 py-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{mod.title}</span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {mod.category}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">{mod.subtitle}</p>
                </div>

                <button
                  onClick={() => toggleModule(mod.key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                    active ? "bg-yellow-400" : "bg-slate-600"
                  }`}
                  role="switch"
                  aria-checked={active}
                  aria-label={`Alternar ${mod.title}`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-[#041024] shadow transition duration-200 ${
                      active ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-6 py-4">
          <button
            onClick={resetModules}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar todos
          </button>
          <button
            onClick={onClose}
            className="boca-gold-gradient rounded-xl px-4 py-2 text-sm font-bold text-[#041024] cursor-pointer"
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
}
