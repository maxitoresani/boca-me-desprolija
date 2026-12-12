"use client";

import React from "react";
import { Flame, HeartHandshake, Sparkles } from "lucide-react";
import { MANIFESTO_DATA } from "@/data/siteConfig";
import { SocialLinksBar } from "./SocialLinksBar";
import { useAppPreferences } from "./ThemeProvider";

export function ComingSoonLanding() {
  const { setManifestoOpen } = useAppPreferences();

  return (
    <main className="relative z-20 flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-yellow-400/45 shadow-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/bombonera-noche.jpg')" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(3, 13, 29, 0.92) 0%, rgba(0, 44, 102, 0.82) 55%, rgba(3, 13, 29, 0.95) 100%)",
          }}
        />
        <div className="relative h-2 w-full boca-gold-gradient" />

        <div className="relative z-10 p-6 sm:p-10 text-center space-y-6 text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/50 bg-yellow-400/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-yellow-300">
            <Flame className="h-4 w-4 text-yellow-400" />
            12/12 • Feliz Día del Hincha de Boca
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              {MANIFESTO_DATA.projectName}
            </h1>
            <p className="text-sm sm:text-lg font-bold text-yellow-300">
              Muy pronto llega el espacio definitivo del Mundo Boca.
            </p>
          </div>

          <p className="mx-auto max-w-xl text-xs sm:text-base text-slate-200 leading-relaxed">
            Un proyecto independiente creado por <strong>Maxi</strong>, hincha fanático de Boca
            desde la cuna. Noticias filtradas sin humo, citas reales de periodistas, historia,
            estadísticas verificadas, voces originales de ídolos y música de La 12 en un solo lugar.
          </p>

          <div className="flex flex-col items-center gap-3 pt-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-yellow-300 inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Seguinos en nuestras redes para enterarte del lanzamiento
            </span>
            <SocialLinksBar />
            <a
              href="mailto:bocamedesprolija@gmail.com"
              className="text-xs font-semibold text-slate-300 hover:text-yellow-300 transition"
            >
              bocamedesprolija@gmail.com
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setManifestoOpen(true)}
              className="boca-gold-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#041024] shadow-lg cursor-pointer hover:brightness-105"
            >
              <HeartHandshake className="h-4 w-4" />
              Leer el Manifiesto del Proyecto
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
