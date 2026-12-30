"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, Share2, Trophy, XCircle } from "lucide-react";
import { BOCA_TRIVIA_QUESTIONS, TriviaQuestion } from "@/data/triviaData";
import { trackAnalyticsEvent } from "@/lib/trackAnalytics";

const ROUND_SIZE = 5;

function pickRandomRound(excludeIds: string[] = []): TriviaQuestion[] {
  const pool = BOCA_TRIVIA_QUESTIONS.filter((q) => !excludeIds.includes(q.id));
  const source = pool.length >= ROUND_SIZE ? pool : BOCA_TRIVIA_QUESTIONS;
  const copy = [...source];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, ROUND_SIZE);
}

function getRankLabel(score: number): { title: string; badge: string } {
  if (score === 5) return { title: "Leyenda de La Bombonera", badge: "5/5 Perfecto" };
  if (score === 4) return { title: "Titular en Yokohama", badge: "4/5 Muy bien" };
  if (score === 3) return { title: "De La 12 de Fierro", badge: "3/5 Aprobado" };
  return { title: "Recién llegado a Casa Amarilla", badge: `${score}/5 A seguir repasando` };
}

export function BocaTriviaCard() {
  const [questions, setQuestions] = useState<TriviaQuestion[]>(() =>
    BOCA_TRIVIA_QUESTIONS.slice(0, ROUND_SIZE)
  );
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const isAnswered = selected !== null;

  const handleAnswer = (optIdx: number) => {
    if (isAnswered || !current) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
    if (index === 0) {
      trackAnalyticsEvent("trivia_play");
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  const handleRestart = () => {
    const usedIds = questions.map((q) => q.id);
    setQuestions(pickRandomRound(usedIds));
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const handleShareWhatsApp = () => {
    const rank = getRankLabel(score);
    const text = `🔵🟡 Saqué ${score}/${questions.length} en la Trivia Bostera ("${rank.title}") de Boca me desprolija.\n\n¿Cuánto sabés vos de la historia de Boca? Probá acá 👇\nhttps://www.bocamedesprolija.com.ar`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const rank = getRankLabel(score);

  return (
    <section
      id="modulo-trivia"
      className="rounded-3xl border border-yellow-400/35 boca-glass p-5 sm:p-6 shadow-xl space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl boca-gold-gradient text-[#041024]">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-300">
              Preguntados Bostero • 5 Preguntas
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
              Trivia Oficial del Pueblo Xeneize
            </h2>
          </div>
        </div>

        {!finished && (
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="rounded-full border border-yellow-400/40 bg-yellow-400/15 px-3 py-1 text-yellow-300">
              Pregunta {index + 1}/{questions.length}
            </span>
            <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-white">
              Puntos: {score}
            </span>
          </div>
        )}
      </div>

      {!finished && current ? (
        <div className="space-y-3">
          <p className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
            {current.question}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {current.options.map((opt, optIdx) => {
              const isCorrect = optIdx === current.correctIndex;
              const isChosen = optIdx === selected;
              let btnClass =
                "border-[var(--border-subtle)] bg-black/25 text-[var(--text-primary)] hover:border-yellow-400/70";
              if (isAnswered) {
                if (isCorrect) {
                  btnClass = "border-emerald-400 bg-emerald-500/20 text-emerald-200";
                } else if (isChosen) {
                  btnClass = "border-rose-400 bg-rose-500/20 text-rose-200";
                } else {
                  btnClass = "border-[var(--border-subtle)] bg-black/15 text-[var(--text-muted)] opacity-65";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleAnswer(optIdx)}
                  className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-xs sm:text-sm font-semibold transition cursor-pointer disabled:cursor-default ${btnClass}`}
                >
                  <span>{opt}</span>
                  {isAnswered && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                  {isAnswered && isChosen && !isCorrect && (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-yellow-400/30 bg-[#041024]/70 p-3.5">
              <p className="text-xs text-slate-200 leading-relaxed">{current.fact}</p>
              <button
                type="button"
                onClick={handleNext}
                className="boca-gold-gradient shrink-0 rounded-xl px-4 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
              >
                {index + 1 >= questions.length ? "Ver resultado →" : "Siguiente pregunta →"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-yellow-400/35 bg-[#041024]/75 p-5 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400/20 border border-yellow-400/40 px-3 py-1 text-xs font-bold text-yellow-300">
            {rank.badge}
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">{rank.title}</h3>
          <p className="text-xs sm:text-sm text-slate-200">
            Acertaste <strong className="text-yellow-300">{score} de {questions.length}</strong> preguntas sobre la historia de Boca Juniors.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-4 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30 cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              Desafiar por WhatsApp
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="boca-gold-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Jugar otra ronda
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
