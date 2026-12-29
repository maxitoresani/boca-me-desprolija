"use client";

import React, { useEffect, useState } from "react";
import { BarChart3, Check, Flame, Lock, Medal, Trophy } from "lucide-react";
import { FIXTURE_MATCHES } from "@/data/clubData";
import { trackAnalyticsEvent } from "@/lib/trackAnalytics";
import { useAppPreferences } from "../ThemeProvider";

function getOrCreateVoterId(userEmail: string | null): string {
  if (userEmail) return userEmail.toLowerCase();
  try {
    const existing = localStorage.getItem("bmd_voter_id");
    if (existing) return existing;
    const generated = `anon-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;
    localStorage.setItem("bmd_voter_id", generated);
    return generated;
  } catch {
    return `anon-${Date.now()}`;
  }
}

export function FanPollsSection() {
  const {
    enabledModules,
    communityPolls,
    setCommunityPolls,
    communityRankings,
    setCommunityRankings,
    prodeMatches,
    setProdeMatches,
    nextMatchConfig,
    isSubscriber,
    userEmail,
    accessToken,
  } = useAppPreferences();

  const [voterId, setVoterId] = useState<string>("");
  const [pollError, setPollError] = useState<string | null>(null);
  const [rankingTab, setRankingTab] = useState<"idols" | "dts">("idols");

  // Prode state
  const [prodeName, setProdeName] = useState("");
  const [bocaGoals, setBocaGoals] = useState<number>(2);
  const [rivalGoals, setRivalGoals] = useState<number>(0);
  const [prodeMsg, setProdeMsg] = useState<string | null>(null);
  const [prodeSaving, setProdeSaving] = useState(false);

  useEffect(() => {
    setVoterId(getOrCreateVoterId(userEmail));
    if (userEmail) {
      setProdeName((prev) => prev || userEmail.split("@")[0]);
    }
  }, [userEmail]);

  const showPolls = enabledModules.polls ?? true;
  const showRanking = enabledModules.fan_ranking ?? false;
  const showProde = enabledModules.prode ?? false;

  if (!showPolls && !showRanking && !showProde) return null;

  const handleVotePoll = async (pollId: string, optionId: string) => {
    const targetPoll = communityPolls.find((p) => p.id === pollId);
    const alreadyVoted = Boolean(voterId && targetPoll?.voterIds?.includes(voterId));
    if (!targetPoll || alreadyVoted || targetPoll.closed) return;
    setPollError(null);
    const currentVoter = voterId || getOrCreateVoterId(userEmail);

    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({
          action: "vote_poll",
          pollId,
          optionId,
          voterId: currentVoter,
          hasLocalVip: isSubscriber,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        polls?: typeof communityPolls;
        error?: string;
      };
      if (res.ok && json.polls) {
        setCommunityPolls(json.polls);
        trackAnalyticsEvent("poll_vote");
      } else {
        setPollError(json.error || "No se pudo registrar el voto.");
      }
    } catch {
      setPollError("Error de conexión al votar.");
    }
  };

  const isIdols = rankingTab === "idols";
  const activeRanking = isIdols ? communityRankings.idols : communityRankings.dts;
  const hasVotedRanking = Boolean(
    voterId &&
      (isIdols ? communityRankings.idolVoterIds : communityRankings.dtVoterIds).includes(voterId)
  );
  const sortedRanking = [...activeRanking].sort((a, b) => b.votes - a.votes);
  const maxRankVotes = Math.max(...sortedRanking.map((r) => r.votes), 1);

  const handleVoteRanking = async (optionId: string) => {
    if (hasVotedRanking) return;
    const currentVoter = voterId || getOrCreateVoterId(userEmail);

    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "vote_ranking",
          kind: rankingTab,
          optionId,
          voterId: currentVoter,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        rankings?: typeof communityRankings;
      };
      if (res.ok && json.rankings) {
        setCommunityRankings(json.rankings);
      }
    } catch {
      // ignore
    }
  };

  const autoFixtureMatch = FIXTURE_MATCHES.find((m) => m.status === "upcoming");
  const fallbackMatch =
    nextMatchConfig.confirmed && nextMatchConfig.rival !== "A confirmar"
      ? {
          id: `next-${nextMatchConfig.rival.toLowerCase().replace(/\s+/g, "-")}`,
          rival: nextMatchConfig.rival,
          competition: nextMatchConfig.competition,
          isoDate: nextMatchConfig.isoDate,
          status: "open" as const,
          predictions: [],
        }
      : autoFixtureMatch
      ? {
          id: autoFixtureMatch.id,
          rival:
            autoFixtureMatch.awayTeam === "Boca Juniors"
              ? autoFixtureMatch.homeTeam
              : autoFixtureMatch.awayTeam,
          competition: autoFixtureMatch.competition,
          isoDate: "",
          status: "open" as const,
          predictions: [],
        }
      : undefined;

  const openMatch =
    prodeMatches.find((m) => m.status === "open") || fallbackMatch || prodeMatches[0];
  const leaderboardMap = new Map<string, { name: string; points: number }>();
  for (const m of prodeMatches) {
    for (const p of m.predictions) {
      const prev = leaderboardMap.get(p.userId) || { name: p.displayName, points: 0 };
      leaderboardMap.set(p.userId, {
        name: p.displayName || prev.name,
        points: prev.points + (p.points ?? 0),
      });
    }
  }
  const leaderboard = Array.from(leaderboardMap.entries())
    .map(([id, v]) => ({ id, ...v }))
    .sort((a, b) => b.points - a.points)
    .slice(0, 6);

  const handleSubmitProde = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!openMatch || prodeSaving) return;
    setProdeSaving(true);
    setProdeMsg(null);
    const currentVoter = voterId || getOrCreateVoterId(userEmail);

    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({
          action: "submit_prode",
          matchId: openMatch.id,
          voterId: currentVoter,
          displayName: prodeName.trim() || "Hincha Xeneize",
          bocaGoals,
          rivalGoals,
          hasLocalVip: isSubscriber,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        prodeMatches?: typeof prodeMatches;
        error?: string;
      };
      if (res.ok && json.prodeMatches) {
        setProdeMatches(json.prodeMatches);
        setProdeMsg(`✅ Pronóstico guardado: Boca ${bocaGoals} - ${rivalGoals} ${openMatch.rival}`);
      } else {
        setProdeMsg(json.error || "No se pudo guardar el pronóstico.");
      }
    } catch {
      setProdeMsg("Error de conexión al guardar tu pronóstico.");
    } finally {
      setProdeSaving(false);
    }
  };

  return (
    <section id="modulo-polls" className="space-y-5">
      {(showPolls || showRanking) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Encuestas Reales del Hincha (soporta múltiples encuestas activas) */}
          {showPolls && (
            <div
              className={`${
                showRanking ? "lg:col-span-6" : "lg:col-span-12"
              } grid grid-cols-1 ${
                !showRanking && communityPolls.length > 1 ? "md:grid-cols-2" : ""
              } gap-5`}
            >
              {communityPolls.map((poll) => {
                const pollOptions = poll.options ?? [];
                const totalPollVotes = pollOptions.reduce((sum, o) => sum + o.votes, 0);
                const hasVotedPoll = Boolean(voterId && poll.voterIds?.includes(voterId));

                return (
                  <div
                    key={poll.id}
                    className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 sm:p-6 space-y-4 shadow-xl"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
                          <BarChart3 className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                              Encuesta Bostera
                            </h2>
                            {poll.subscribersOnly && (
                              <span className="rounded-full bg-yellow-400/20 px-2 py-0.5 text-[10px] font-bold text-[var(--accent-gold)]">
                                Solo Socios
                              </span>
                            )}
                            {poll.closed && (
                              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[var(--text-muted)]">
                                Cerrada
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[var(--text-muted)]">{poll.question}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-[var(--accent-gold)] shrink-0">
                        {totalPollVotes.toLocaleString("es-AR")} votos
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {pollOptions.map((opt) => {
                        const pct =
                          totalPollVotes > 0 ? Math.round((opt.votes / totalPollVotes) * 100) : 0;
                        const showBar = hasVotedPoll || poll.closed;
                        return (
                          <button
                            key={opt.id}
                            onClick={() => handleVotePoll(poll.id, opt.id)}
                            disabled={hasVotedPoll || Boolean(poll.closed)}
                            className="relative w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-3 text-left transition hover:border-yellow-400/50 cursor-pointer disabled:cursor-default"
                          >
                            <div
                              className="absolute inset-y-0 left-0 bg-yellow-400/15 transition-all duration-500"
                              style={{ width: showBar ? `${pct}%` : "0%" }}
                            />
                            <div className="relative z-10 flex items-center justify-between gap-2 text-xs">
                              <span className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                                {hasVotedPoll && (
                                  <Check className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                                )}
                                {opt.label}
                              </span>
                              {showBar && (
                                <span className="font-mono font-extrabold text-[var(--accent-gold)]">
                                  {pct}% ({opt.votes})
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {pollError && (
                      <p className="text-[11px] font-semibold text-amber-300">{pollError}</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Rankings de Ídolos & DTs */}
          {showRanking && (
            <div
              className={`${
                showPolls ? "lg:col-span-6" : "lg:col-span-12"
              } rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 sm:p-6 space-y-4 shadow-xl`}
            >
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
                  Voto real en vivo: armá el podio histórico.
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
                        disabled={hasVotedRanking}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] font-extrabold transition cursor-pointer disabled:cursor-default ${
                          hasVotedRanking
                            ? "bg-white/5 text-[var(--text-muted)] opacity-60"
                            : "boca-gold-gradient text-[#041024] hover:brightness-105"
                        }`}
                      >
                        <Flame className="h-3 w-3" />
                        {hasVotedRanking ? "Votado" : "Votar"}
                      </button>
                    </div>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full boca-gold-gradient transition-all duration-500"
                      style={{ width: `${item.votes > 0 ? barWidth : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
            </div>
          )}
        </div>
      )}

      {/* Prode Xeneize (Suscriptores & Cercanos, 100% por puntos sin apuestas) */}
      {showProde && (
      <div className="rounded-3xl border border-yellow-400/30 boca-glass p-5 sm:p-6 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
                <Medal className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                    Prode Xeneize (Por Puntos — Sin Apuestas)
                  </h2>
                  <span className="rounded-full bg-yellow-400/20 px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent-gold)]">
                    Suscriptores
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  +3 pts por resultado exacto • +1 pt por acertar ganador/empate • Cierra 15 min antes del partido.
                </p>
              </div>
            </div>

            {!isSubscriber ? (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-black/25 p-4 flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                <Lock className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
                <span>
                  Juego exclusivo para quienes bancan el proyecto (suscriptores y cercanos habilitados).
                </span>
              </div>
            ) : openMatch ? (
              <form
                onSubmit={handleSubmitProde}
                className="rounded-2xl border border-[var(--border-subtle)] bg-black/25 p-4 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-[var(--accent-gold)]">
                    Boca Juniors vs. {openMatch.rival}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {openMatch.competition} • {openMatch.predictions.length} pronósticos
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center">
                  <input
                    type="text"
                    value={prodeName}
                    onChange={(e) => setProdeName(e.target.value)}
                    placeholder="Tu apodo"
                    className="sm:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-black/30 px-3 py-2 text-xs text-[var(--text-primary)]"
                    required
                  />
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold text-[var(--text-secondary)]">Boca</span>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={bocaGoals}
                      onChange={(e) => setBocaGoals(Number(e.target.value))}
                      className="w-14 rounded-xl border border-[var(--border-subtle)] bg-black/30 px-2 py-2 text-center text-xs font-bold text-[var(--text-primary)]"
                    />
                    <span className="text-xs font-bold text-[var(--text-muted)]">-</span>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={rivalGoals}
                      onChange={(e) => setRivalGoals(Number(e.target.value))}
                      className="w-14 rounded-xl border border-[var(--border-subtle)] bg-black/30 px-2 py-2 text-center text-xs font-bold text-[var(--text-primary)]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={prodeSaving || openMatch.status !== "open"}
                    className="boca-gold-gradient rounded-xl px-3 py-2 text-xs font-extrabold text-[#041024] cursor-pointer disabled:opacity-50"
                  >
                    {prodeSaving ? "Guardando..." : "Enviar Prode"}
                  </button>
                </div>
                {prodeMsg && <p className="text-[11px] font-semibold text-emerald-300">{prodeMsg}</p>}
              </form>
            ) : (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-black/25 p-4 text-xs text-[var(--text-muted)]">
                Próximo partido de Prode listo para abrir cuando se confirme la fecha (o desde el panel Admin para pruebas).
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-black/25 p-4 space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
              Tabla de Posiciones — Prode
            </div>
            {leaderboard.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                Todavía no hay puntos sumados. Apenas se juegue el primer partido verás el ranking acá.
              </p>
            ) : (
              <div className="space-y-1.5">
                {leaderboard.map((row, i) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-1.5 text-xs"
                  >
                    <span className="font-bold text-[var(--text-primary)]">
                      {i + 1}. {row.name}
                    </span>
                    <span className="font-mono font-extrabold text-[var(--accent-gold)]">
                      {row.points} pts
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      )}
    </section>
  );
}
