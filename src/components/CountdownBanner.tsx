"use client";

import React, { useEffect, useState } from "react";
import { Calendar, CalendarClock, ChevronRight, Clock, MapPin } from "lucide-react";
import { useAppPreferences } from "./ThemeProvider";

function getRemaining(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function formatMatchDate(isoDate?: string, timeLabel?: string): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  const datePart = new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(date);
  if (timeLabel && /confirmar/i.test(timeLabel)) {
    return `${datePart} • ${timeLabel}`;
  }
  const timePart = new Intl.DateTimeFormat("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(date);
  return `${datePart} • ${timePart} hs`;
}

export function CountdownBanner({ onClick }: { onClick?: () => void }) {
  const { nextMatchConfig } = useAppPreferences();
  const targetMs = nextMatchConfig.isoDate ? new Date(nextMatchConfig.isoDate).getTime() : 0;
  const formattedDate = formatMatchDate(nextMatchConfig.isoDate, nextMatchConfig.timeLabel);
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!nextMatchConfig.confirmed || !targetMs) return;
    setTime(getRemaining(targetMs));
    const timer = setInterval(() => {
      setTime(getRemaining(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, [nextMatchConfig.confirmed, targetMs]);

  const blocks = [
    { label: "Días", value: time.days },
    { label: "Hs", value: time.hours },
    { label: "Min", value: time.minutes },
    { label: "Seg", value: time.seconds },
  ];

  return (
    <div
      id="modulo-countdown"
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      title={onClick ? "Ir al Fixture y Resultados" : undefined}
      className={`group relative overflow-hidden rounded-2xl border border-yellow-400/35 shadow-xl transition ${
        onClick ? "cursor-pointer hover:border-yellow-400/80 hover:brightness-105" : ""
      }`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bombonera-noche.jpg')" }}
      />
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 sm:p-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400/20 border border-yellow-400/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-yellow-300">
              <CalendarClock className="h-3 w-3" />
              Próximo Partido
            </div>
            {onClick && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-yellow-300/90 group-hover:text-yellow-200 transition">
                Ver fixture <ChevronRight className="h-3 w-3" />
              </span>
            )}
          </div>

          {nextMatchConfig.confirmed && targetMs > 0 ? (
            <>
              <h2 className="text-base sm:text-lg font-black tracking-tight text-white">
                Boca vs. {nextMatchConfig.rival}
              </h2>
              {formattedDate && (
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-yellow-300">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{formattedDate}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-[11px] text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-yellow-400 shrink-0" />
                <span>
                  {nextMatchConfig.stadium} • {nextMatchConfig.competition}
                </span>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-base sm:text-lg font-black tracking-tight text-white">
                Sin fecha confirmada
              </h2>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-200">
                <Clock className="h-3.5 w-3.5 text-yellow-400 shrink-0" />
                <span>Programación a confirmar por AFA / Liga Profesional</span>
              </div>
            </>
          )}
        </div>

        {nextMatchConfig.confirmed && targetMs > 0 ? (
          <div className="grid grid-cols-4 gap-1.5 w-full sm:w-auto">
            {blocks.map((b) => (
              <div
                key={b.label}
                className="flex flex-col items-center justify-center rounded-xl border border-yellow-400/30 bg-[#041024]/85 px-2.5 py-2 backdrop-blur-md"
              >
                <span className="font-mono text-lg sm:text-xl font-black text-yellow-300 tabular-nums leading-none">
                  {String(b.value).padStart(2, "0")}
                </span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-300">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-yellow-400/30 bg-[#041024]/80 px-4 py-2.5 text-xs font-bold text-yellow-300 backdrop-blur">
            A confirmar
          </div>
        )}
      </div>
    </div>
  );
}
