"use client";

import React, { useState } from "react";
import { ChevronRight, Lock, Trophy } from "lucide-react";
import {
  PALMARES_LIST,
  TOP_APPEARANCES_MANAGERS,
  TOP_APPEARANCES_PLAYERS,
  TOP_MANAGERS,
  TOP_SCORERS,
  TOP_TITLE_PLAYERS,
} from "@/data/statsData";
import { getPersonBio, PersonBio } from "@/data/peopleBios";
import { useAppPreferences } from "../ThemeProvider";
import { TrophyMiniature } from "../TrophyMiniature";
import { PersonAvatar, PersonBioModal } from "../PersonBioModal";

export function StatsAndPalmaresSection() {
  const { enabledModules } = useAppPreferences();
  const [scopeFilter, setScopeFilter] = useState<"Todos" | "Local" | "Internacional">("Todos");
  const [typeFilter, setTypeFilter] = useState<"Todos" | "Liga" | "Copa">("Todos");
  const [tab, setTab] = useState<
    "palmares" | "goleadores" | "presencias" | "titulos_jug" | "tecnicos" | "dts_partidos"
  >("palmares");
  const [selectedBio, setSelectedBio] = useState<{
    person: PersonBio;
    extraStat?: string;
  } | null>(null);

  const openBio = (name: string, extraStat?: string) => {
    const bio = getPersonBio(name);
    if (bio) setSelectedBio({ person: bio, extraStat });
  };

  if (!enabledModules.stats) return null;

  const filteredPalmares = PALMARES_LIST.filter((item) => {
    const scopeOk = scopeFilter === "Todos" || item.scope === scopeFilter;
    const typeOk = typeFilter === "Todos" || item.type === typeFilter;
    return scopeOk && typeOk;
  });

  const totalTitles = filteredPalmares.reduce((sum, item) => sum + item.count, 0);

  return (
    <section
      id="modulo-stats"
      className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-yellow-400/15 text-[var(--accent-gold)]">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              Estadísticas & Palmarés
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              El verdadero Rey de Copas • 0 descensos en toda la historia.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "palmares", label: "Palmarés" },
            { id: "goleadores", label: "Goleadores" },
            { id: "presencias", label: "+ Partidos (Jug.)" },
            { id: "titulos_jug", label: "+ Títulos (Jug.)" },
            { id: "tecnicos", label: "DTs Ganadores" },
            { id: "dts_partidos", label: "DTs + Partidos" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                tab === t.id
                  ? "boca-gold-gradient text-[#041024]"
                  : "border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "palmares" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[var(--text-muted)] mr-1">Ámbito:</span>
              {(["Todos", "Local", "Internacional"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setScopeFilter(s)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    scopeFilter === s
                      ? "bg-yellow-400 text-[#041024]"
                      : "bg-white/5 text-[var(--text-secondary)]"
                  }`}
                >
                  {s}
                </button>
              ))}

              <span className="text-xs font-bold text-[var(--text-muted)] ml-3 mr-1">Formato:</span>
              {(["Todos", "Liga", "Copa"] as const).map((tp) => (
                <button
                  key={tp}
                  onClick={() => setTypeFilter(tp)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    typeFilter === tp
                      ? "bg-yellow-400 text-[#041024]"
                      : "bg-white/5 text-[var(--text-secondary)]"
                  }`}
                >
                  {tp}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[var(--text-muted)]">Total filtrado:</span>
              <span className="rounded-xl bg-yellow-400 px-3 py-1 font-mono text-sm font-black text-[#041024]">
                {totalTitles} títulos
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredPalmares.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-black/15 p-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-14 w-12 shrink-0 items-center justify-center rounded-2xl border border-yellow-400/25 bg-[#041024]/70">
                    <TrophyMiniature titleId={item.id} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                        {item.scope} • {item.type}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">{item.years}</p>
                  </div>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-yellow-400/35 bg-yellow-400/15 font-mono text-xl font-black text-[var(--accent-gold)]">
                  {item.count}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "goleadores" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TOP_SCORERS.map((s) => (
            <button
              key={s.rank}
              type="button"
              onClick={() => openBio(s.name, `${s.goals} goles en ${s.matches} PJ`)}
              className="w-full text-left rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 flex items-center justify-between gap-3 hover:border-yellow-400/60 transition cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <PersonAvatar name={s.name} />
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-[var(--accent-gold)]">
                    #{s.rank} Histórico
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-snug">
                    {s.name}
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {s.matches} PJ • {s.era}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0 flex items-center gap-1.5">
                <div>
                  <div className="font-mono text-2xl font-black text-[var(--accent-gold)]">
                    {s.goals}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    goles
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
              </div>
            </button>
          ))}
        </div>
      )}

      {tab === "presencias" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TOP_APPEARANCES_PLAYERS.map((p) => (
            <button
              key={p.rank}
              type="button"
              onClick={() => openBio(p.name, `${p.matches} partidos oficiales`)}
              className="w-full text-left rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 flex items-center justify-between gap-3 hover:border-yellow-400/60 transition cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <PersonAvatar name={p.name} />
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-[var(--accent-gold)]">
                    #{p.rank} Histórico
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-snug">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">{p.era}</p>
                </div>
              </div>
              <div className="text-right shrink-0 flex items-center gap-1.5">
                <div>
                  <div className="font-mono text-2xl font-black text-[var(--accent-gold)]">
                    {p.matches}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    partidos
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
              </div>
            </button>
          ))}
        </div>
      )}

      {tab === "titulos_jug" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TOP_TITLE_PLAYERS.map((p) => (
            <button
              key={p.rank}
              type="button"
              onClick={() => openBio(p.name, `${p.titles} títulos en Boca`)}
              className="w-full text-left rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 flex items-center justify-between gap-3 hover:border-yellow-400/60 transition cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <PersonAvatar name={p.name} />
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-[var(--accent-gold)]">
                    #{p.rank} Histórico
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-snug">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">{p.era}</p>
                </div>
              </div>
              <div className="text-right shrink-0 flex items-center gap-1.5">
                <div>
                  <div className="font-mono text-2xl font-black text-[var(--accent-gold)]">
                    {p.titles}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    títulos
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
              </div>
            </button>
          ))}
        </div>
      )}

      {tab === "tecnicos" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {TOP_MANAGERS.map((m) => (
            <button
              key={m.rank}
              type="button"
              onClick={() => openBio(m.name, `${m.titles} títulos como DT`)}
              className="w-full text-left rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 flex items-center justify-between gap-4 hover:border-yellow-400/60 transition cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <PersonAvatar name={m.name} />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-[var(--accent-gold)]">
                    #{m.rank} Histórico
                  </span>
                  <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{m.name}</h3>
                  <p className="text-xs text-[var(--text-muted)]">{m.highlight}</p>
                </div>
              </div>
              <div className="text-right shrink-0 flex items-center gap-1.5">
                <div>
                  <div className="font-mono text-xl font-black text-[var(--accent-gold)]">
                    {m.titles}
                  </div>
                  <div className="text-[10px] uppercase text-[var(--text-muted)]">títulos</div>
                </div>
                <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
              </div>
            </button>
          ))}
        </div>
      )}

      {tab === "dts_partidos" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {TOP_APPEARANCES_MANAGERS.map((m) => (
            <button
              key={m.rank}
              type="button"
              onClick={() => openBio(m.name, `${m.matches} partidos dirigidos`)}
              className="w-full text-left rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 flex items-center justify-between gap-4 hover:border-yellow-400/60 transition cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <PersonAvatar name={m.name} />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-[var(--accent-gold)]">
                    #{m.rank} Histórico
                  </span>
                  <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{m.name}</h3>
                  <p className="text-xs text-[var(--text-muted)]">{m.era}</p>
                </div>
              </div>
              <div className="text-right shrink-0 flex items-center gap-1.5">
                <div>
                  <div className="font-mono text-xl font-black text-[var(--accent-gold)]">
                    {m.matches}
                  </div>
                  <div className="text-[10px] uppercase text-[var(--text-muted)]">partidos</div>
                </div>
                <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Freemium Pro Teaser + Fuente Oficial */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 px-4 py-3">
        <div className="flex items-center gap-2.5 text-xs text-[var(--text-primary)]">
          <Lock className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
          <span>
            <strong>Modo Suscriptor:</strong> Comparativas históricas por década y descarga de tablas.{" "}
            <span className="text-[var(--text-muted)]">
              Fuente: Registros oficiales CABJ / AFA / CONMEBOL (77 títulos).
            </span>
          </span>
        </div>
        <a
          href="#modulo-support"
          className="text-xs font-extrabold text-[var(--accent-gold)] hover:underline shrink-0"
        >
          Ver planes →
        </a>
      </div>

      <PersonBioModal
        person={selectedBio?.person ?? null}
        extraStat={selectedBio?.extraStat}
        onClose={() => setSelectedBio(null)}
      />
    </section>
  );
}
