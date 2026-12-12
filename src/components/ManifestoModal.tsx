"use client";

import React, { useState } from "react";
import { Check, HeartHandshake, Share2, Sparkles, X } from "lucide-react";
import { MANIFESTO_DATA } from "@/data/siteConfig";
import { useAppPreferences } from "./ThemeProvider";

export function ManifestoModal() {
  const { manifestoOpen, setManifestoOpen } = useAppPreferences();
  const [copied, setCopied] = useState(false);

  if (!manifestoOpen) return null;

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?manifiesto=1`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: MANIFESTO_DATA.projectName,
          text: "Mirá Boca me desprolija — un proyecto independiente hecho a pulmón por un hincha fanático de Boca.",
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        // ignore clipboard failure
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manifesto-title"
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-yellow-400/35 bg-[#05142b] text-white shadow-2xl">
        {/* Background image with overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/bombonera-noche.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041024]/80 via-[#05142b]/90 to-[#030d1d]" />

        {/* Gold top accent */}
        <div className="relative h-2 w-full boca-gold-gradient" />

        <button
          onClick={() => setManifestoOpen(false)}
          className="absolute right-4 top-5 z-10 rounded-full bg-white/10 p-2 text-slate-200 transition hover:bg-white/20 hover:text-white"
          aria-label="Cerrar presentación"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative z-10 p-6 sm:p-8 space-y-5 max-h-[85vh] overflow-y-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300">
            <Sparkles className="h-3.5 w-3.5" />
            Proyecto Independiente Bostero
          </div>

          <div>
            <h2 id="manifesto-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {MANIFESTO_DATA.projectName}
            </h2>
            <p className="mt-1 text-sm sm:text-base font-medium text-yellow-300">
              {MANIFESTO_DATA.tagline}
            </p>
          </div>

          <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-200">
            {MANIFESTO_DATA.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          {/* Support summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-2xl border border-yellow-400/30 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
                Suscripción Anual
              </p>
              <p className="mt-1 text-lg font-bold text-white">
                {MANIFESTO_DATA.annualPriceArs}{" "}
                <span className="text-xs font-normal text-slate-300">
                  ({MANIFESTO_DATA.annualPriceUsd})
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Desbloquea filtros avanzados, IA extendida y acceso total a la comunidad.
              </p>
            </div>
            <div className="rounded-2xl border border-blue-400/30 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                Donación Voluntaria
              </p>
              <p className="mt-1 text-lg font-bold text-white">A tu elección</p>
              <p className="mt-1 text-xs text-slate-300">
                Si tu aporte iguala o supera la suscripción anual, también accedés a todo.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setManifestoOpen(false)}
                className="boca-gold-gradient inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-[#041024] shadow-lg transition hover:brightness-105 cursor-pointer"
              >
                Entrar al sitio
              </button>
              <a
                href="#modulo-support"
                onClick={() => setManifestoOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-yellow-400/40 bg-yellow-400/10 px-4 py-2.5 text-sm font-semibold text-yellow-200 transition hover:bg-yellow-400/20"
              >
                <HeartHandshake className="h-4 w-4" />
                Quiero colaborar
              </a>
            </div>

            <button
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/15 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Link copiado
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  Compartir link
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
