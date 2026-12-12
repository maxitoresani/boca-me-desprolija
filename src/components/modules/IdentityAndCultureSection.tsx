"use client";

import React, { useState } from "react";
import { ExternalLink, History, Music, Share2, Star, Volume2 } from "lucide-react";
import { AUDIO_QUOTES, HISTORY_CHAPTERS, MAX_IDOLS, SONGS_LIST } from "@/data/cultureData";
import { shareAudioToWhatsApp } from "@/lib/shareAudio";
import { useAppPreferences } from "../ThemeProvider";

export function IdentityAndCultureSection() {
  const { enabledModules } = useAppPreferences();
  const [historyTab, setHistoryTab] = useState<"club" | "barrio" | "bombonera">("club");
  const [expandedSongId, setExpandedSongId] = useState<string | null>("s1");

  const activeChapter =
    HISTORY_CHAPTERS.find((c) => c.id === historyTab) ?? HISTORY_CHAPTERS[0];

  return (
    <section className="space-y-8">
      {/* Historia breve en Home + link a pestaña completa /historia */}
      {enabledModules.history && (
        <div
          id="modulo-history"
          className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] shadow-2xl"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-500"
            style={{ backgroundImage: `url('${activeChapter.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030d1d]/95 via-[#041024]/85 to-[#030d1d]/75" />

          <div className="relative z-10 p-6 sm:p-8 space-y-4 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <History className="h-5 w-5 text-yellow-400" />
                <h2 className="text-xl sm:text-2xl font-extrabold">
                  Historia, Barrio & La Bombonera
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {HISTORY_CHAPTERS.map((chap) => (
                  <button
                    key={chap.id}
                    onClick={() => setHistoryTab(chap.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                      historyTab === chap.id
                        ? "boca-gold-gradient text-[#041024]"
                        : "border border-white/25 bg-black/30 text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    {chap.id === "club"
                      ? "El Club"
                      : chap.id === "barrio"
                      ? "Barrio La Boca"
                      : "La Bombonera"}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-w-3xl space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-yellow-300">
                {activeChapter.subtitle}
              </div>
              <h3 className="text-2xl font-black">{activeChapter.title}</h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                {activeChapter.body[0]}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="inline-block rounded-xl border border-yellow-400/40 bg-yellow-400/15 px-3.5 py-2 text-xs font-bold text-yellow-300">
                  {activeChapter.keyFact}
                </span>

                <a
                  href={`/historia#${activeChapter.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boca-gold-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-[#041024] shadow transition hover:brightness-105"
                >
                  Leer historia completa (otra pestaña)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Máximos Ídolos con foto icónica */}
      {enabledModules.idols && (
        <div id="modulo-idols" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Star className="h-5 w-5 text-[var(--accent-gold)]" />
            <div>
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                Máximos Ídolos
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Las leyendas eternas con sus fotos icónicas y títulos.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MAX_IDOLS.map((idol) => (
              <div
                key={idol.id}
                className="group relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#041024] text-white shadow-lg flex flex-col justify-between"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={idol.image}
                    alt={idol.name}
                    onError={(e) => {
                      e.currentTarget.src = "/images/hinchada-azul-oro.jpg";
                    }}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041024] via-[#041024]/30 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#041024]/80 border border-yellow-400/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-yellow-300 backdrop-blur">
                    {idol.nickname}
                  </span>
                </div>

                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-black leading-tight">{idol.name}</h3>
                    <p className="text-[11px] text-yellow-300 font-semibold mt-0.5">
                      {idol.titles}
                    </p>
                    <p className="text-xs text-slate-200 mt-1.5">{idol.description}</p>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                    <p className="text-[11px] italic text-yellow-200 truncate">“{idol.quote}”</p>
                    <span className="text-[9px] text-slate-400 shrink-0">
                      {idol.imageCredit}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Voces Eternas (Audio Original) & Música de La 12 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {enabledModules.audio_quotes && (
          <div
            id="modulo-audio-quotes"
            className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-[var(--accent-gold)]" />
                <div>
                  <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                    Voces Eternas (Voces Originales)
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    Grabaciones reales de Maradona, Bianchi, Basile y Riquelme aprobadas por Maxi.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              {AUDIO_QUOTES.map((aq) => (
                <div
                  key={aq.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-[var(--text-primary)]">
                        {aq.speaker} —{" "}
                        <span className="text-[var(--accent-gold)]">{aq.title}</span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] italic mt-0.5">
                        “{aq.transcript}”
                      </p>
                      <p className="text-[10px] text-[var(--accent-gold)] mt-1">
                        {aq.sourceNote} • {aq.duration}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => shareAudioToWhatsApp(aq)}
                        className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
                        title="Compartir audio por WhatsApp"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                        WhatsApp
                      </button>
                      {aq.youtubeUrl && (
                        <a
                          href={aq.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="boca-gold-gradient inline-flex shrink-0 items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-extrabold text-[#041024] shadow hover:brightness-105"
                        >
                          Escuchar original
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {aq.audioUrl && (
                    <audio controls className="w-full h-8">
                      <source src={aq.audioUrl} type="audio/mpeg" />
                    </audio>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {enabledModules.music && (
          <div
            id="modulo-music"
            className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Music className="h-5 w-5 text-[var(--accent-gold)]" />
              <div>
                <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                  Música & Canciones de La 12
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  La previa perfecta con letras y temas de cancha.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {SONGS_LIST.map((song) => {
                const open = expandedSongId === song.id;
                return (
                  <div
                    key={song.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-3.5 space-y-2"
                  >
                    <button
                      onClick={() => setExpandedSongId(open ? null : song.id)}
                      className="flex w-full items-center justify-between text-left cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-bold text-[var(--text-primary)]">
                          {song.title}
                        </div>
                        <div className="text-xs text-[var(--accent-gold)]">
                          {song.artist} • {song.type}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[var(--text-muted)]">
                        {open ? "Ocultar letra" : "Ver letra"}
                      </span>
                    </button>

                    {open && (
                      <div className="rounded-xl bg-black/30 p-3 text-xs text-[var(--text-secondary)] italic border-l-2 border-yellow-400">
                        {song.lyricsPreview}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
