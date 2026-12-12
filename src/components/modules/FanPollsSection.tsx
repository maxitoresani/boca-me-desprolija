"use client";

import React, { useEffect, useState } from "react";
import { BarChart3, Check, Flame, Trophy } from "lucide-react";

interface PollOption {
  id: string;
  label: string;
  votes: number;
}

const INITIAL_POLL_OPTIONS: PollOption[] = [
  { id: "opt1", label: "Madrid 2000 (2-1 al Real Madrid)", votes: 428 },
  { id: "opt2", label: "Yokohama 2003 (Penales vs. Milan)", votes: 315 },
  { id: "opt3", label: "Palmeiras 2000 / 2001 (La Bombonera y Morumbí)", votes: 249 },
  { id: "opt4", label: "Copa Libertadores 2007 (Recital de Román)", votes: 291 },
];

const INITIAL_IDOL_RANKING: PollOption[] = [
  { id: "r1", label: "Juan Román Riquelme", votes: 612 },
  { id: "r2", label: "Martín Palermo", votes: 540 },
  { id: "r3", label: "Diego Armando Maradona", votes: 498 },
  { id: "r4", label: "Guillermo Barros Schelotto", votes: 310 },
];

const INITIAL_DT_RANKING: PollOption[] = [
  { id: "d1", label: "Carlos Bianchi", votes: 890 },
  { id: "d2", label: "Juan Carlos 'Toto' Lorenzo", votes: 345 },
  { id: "d3", label: "Alfio 'Coco' Basile", votes: 210 },
  { id: "d4", label: "Guillermo Barros Schelotto", votes: 140 },
];

export function FanPollsSection() {
  const [pollOptions, setPollOptions] = useState<PollOption[]>(INITIAL_POLL_OPTIONS);
  const [votedPoll, setVotedPoll] = useState<string | null>(null);

  const [rankingTab, setRankingTab] = useState<"idols" | "dts">("idols");
  const [idolRanking, setIdolRanking] = useState<PollOption[]>(INITIAL_IDOL_RANKING);
  const [dtRanking, setDtRanking] = useState<PollOption[]>(INITIAL_DT_RANKING);
  const [votedIdol, setVotedIdol] = useState<string | null>(null);
  const [votedDt, setVotedDt] = useState<string | null>(null);

  useEffect(() => {
    try {
      const p = localStorage.getItem("bmd_poll_vote");
      if (p) setVotedPoll(p);
      const i = localStorage.getItem("bmd_idol_vote");
      if (i) setVotedIdol(i);
      const d = localStorage.getItem("bmd_dt_vote");
      if (d) setVotedDt(d);
    } catch {
      // ignore
    }
  }, []);

  const totalPollVotes = pollOptions.reduce((sum, o) => sum + o.votes, 0);

  const handleVotePoll = (id: string) => {
    if (votedPoll) return;
    setPollOptions((prev) =>
      prev.map((o) => (o.id === id ? { ...o, votes: o.votes + 1 } : o))
    );
    setVotedPoll(id);
    try {
      localStorage.setItem("bmd_poll_vote", id);
    } catch {
      // ignore
    }
  };

  const activeRanking = rankingTab === "idols" ? idolRanking : dtRanking;
  const activeVote = rankingTab === "idols" ? votedIdol : votedDt;
  const sortedRanking = [...activeRanking].sort((a, b) => b.votes - a.votes);
  const maxRankVotes = Math.max(...sortedRanking.map((r) => r.votes), 1);

  const handleVoteRanking = (id: string) => {
    if (rankingTab === "idols") {
      if (votedIdol) return;
      setIdolRanking((prev) =>
        prev.map((r) => (r.id === id ? { ...r, votes: r.votes + 1 } : r))
      );
      setVotedIdol(id);
      try {
        localStorage.setItem("bmd_idol_vote", id);
      } catch {
        // ignore
      }
    } else {
      if (votedDt) return;
      setDtRanking((prev) =>
        prev.map((r) => (r.id === id ? { ...r, votes: r.votes + 1 } : r))
      );
      setVotedDt(id);
      try {
        localStorage.setItem("bmd_dt_vote", id);
      } catch {
        // ignore
      }
    }
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Encuesta del Hincha */}
      <div className="lg:col-span-6 rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                Encuesta Bostera
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                ¿Cuál fue la noche más inolvidable de nuestra historia?
              </p>
            </div>
          </div>
          <span className="text-[11px] font-bold text-[var(--accent-gold)]">
            {totalPollVotes.toLocaleString("es-AR")} votos
          </span>
        </div>

        <div className="space-y-2.5">
          {pollOptions.map((opt) => {
            const pct = Math.round((opt.votes / Math.max(totalPollVotes, 1)) * 100);
            const selected = votedPoll === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => handleVotePoll(opt.id)}
                disabled={Boolean(votedPoll)}
                className={`relative w-full overflow-hidden rounded-2xl border p-3 text-left transition cursor-pointer disabled:cursor-default ${
                  selected
                    ? "border-yellow-400 bg-yellow-400/10"
                    : "border-[var(--border-subtle)] bg-black/20 hover:border-yellow-400/50"
                }`}
              >
                <div
                  className="absolute inset-y-0 left-0 bg-yellow-400/15 transition-all duration-500"
                  style={{ width: votedPoll ? `${pct}%` : "0%" }}
                />
                <div className="relative z-10 flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                    {selected && <Check className="h-3.5 w-3.5 text-[var(--accent-gold)]" />}
                    {opt.label}
                  </span>
                  {votedPoll && (
                    <span className="font-mono font-extrabold text-[var(--accent-gold)]">
                      {pct}%
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rankings de Ídolos & DTs */}
      <div className="lg:col-span-6 rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                Ranking de la Gente
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                Votá a tu favorito y armá el podio histórico.
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-black/20 p-0.5 self-start">
            <button
              onClick={() => setRankingTab("idols")}
              className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                rankingTab === "idols"
                  ? "bg-yellow-400 text-[#041024]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              Ídolos
            </button>
            <button
              onClick={() => setRankingTab("dts")}
              className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                rankingTab === "dts"
                  ? "bg-yellow-400 text-[#041024]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              DTs
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {sortedRanking.map((item, idx) => {
            const barWidth = Math.round((item.votes / maxRankVotes) * 100);
            const selected = activeVote === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-bold text-[var(--text-primary)]">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-yellow-400/20 font-mono text-[11px] font-black text-[var(--accent-gold)]">
                      {idx + 1}
                    </span>
                    {item.label}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {item.votes} votos
                    </span>
                    <button
                      onClick={() => handleVoteRanking(item.id)}
                      disabled={Boolean(activeVote)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] font-extrabold transition cursor-pointer disabled:cursor-default ${
                        selected
                          ? "bg-emerald-500/20 text-emerald-300"
                          : activeVote
                          ? "bg-white/5 text-[var(--text-muted)] opacity-50"
                          : "boca-gold-gradient text-[#041024] hover:brightness-105"
                      }`}
                    >
                      <Flame className="h-3 w-3" />
                      {selected ? "Votado" : "Votar"}
                    </button>
                  </div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full boca-gold-gradient transition-all duration-500"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
