"use client";

import React, { useState } from "react";
import { Calendar, MapPin, Users } from "lucide-react";
import { FIXTURE_MATCHES, SQUAD_PLAYERS } from "@/data/clubData";
import { useAppPreferences } from "../ThemeProvider";

export function FixtureAndSquadSection() {
  const { enabledModules } = useAppPreferences();
  const [matchTab, setMatchTab] = useState<"upcoming" | "finished">("upcoming");
  const [posFilter, setPosFilter] = useState<string>("Todos");

  if (!enabledModules.fixture && !enabledModules.squad) return null;

  const matches = FIXTURE_MATCHES.filter((m) => m.status === matchTab);
  const positions = ["Todos", "Arquero", "Defensor", "Volante", "Delantero"];
  const players =
    posFilter === "Todos"
      ? SQUAD_PLAYERS
      : SQUAD_PLAYERS.filter((p) => p.position === posFilter);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Fixture */}
      {enabledModules.fixture && (
        <div
          id="modulo-fixture"
          className={`rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-4 ${
            enabledModules.squad ? "lg:col-span-5" : "lg:col-span-12"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[var(--accent-gold)]" />
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">Fixture</h2>
            </div>

            <div className="inline-flex rounded-xl border border-[var(--border-subtle)] p-0.5 bg-black/20">
              <button
                onClick={() => setMatchTab("upcoming")}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  matchTab === "upcoming"
                    ? "bg-yellow-400 text-[#041024]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                Próximos
              </button>
              <button
                onClick={() => setMatchTab("finished")}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  matchTab === "finished"
                    ? "bg-yellow-400 text-[#041024]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                Resultados
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {matches.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 space-y-2"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                    {m.competition}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {m.dateLabel} • {m.timeLabel}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm font-extrabold text-[var(--text-primary)]">
                  <span>{m.homeTeam}</span>
                  {m.score ? (
                    <span className="rounded-lg bg-yellow-400 px-2.5 py-0.5 text-xs font-black text-[#041024]">
                      {m.score}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[var(--text-muted)]">vs</span>
                  )}
                  <span>{m.awayTeam}</span>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                  <MapPin className="h-3 w-3 text-[var(--accent-gold)]" />
                  {m.stadium}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Plantel de Primera */}
      {enabledModules.squad && (
        <div
          id="modulo-squad"
          className={`rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-4 ${
            enabledModules.fixture ? "lg:col-span-7" : "lg:col-span-12"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[var(--accent-gold)]" />
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                Plantel de Primera
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {positions.map((pos) => (
                <button
                  key={pos}
                  onClick={() => setPosFilter(pos)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    posFilter === pos
                      ? "bg-yellow-400 text-[#041024]"
                      : "border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
            {players.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-black/20 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400/15 font-mono text-xs font-black text-[var(--accent-gold)] border border-yellow-400/30">
                    {p.number ?? p.position.slice(0, 3).toUpperCase()}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{p.name}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {p.position} • {p.roleDetail}
                    </div>
                  </div>
                </div>

                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
