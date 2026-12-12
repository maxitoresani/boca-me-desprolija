"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  HeartHandshake,
  Palette,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { THEME_OPTIONS } from "@/data/siteConfig";
import { useAppPreferences } from "./ThemeProvider";
import { ModuleConfiguratorModal } from "./ModuleConfiguratorModal";
import { SocialLinksBar } from "./SocialLinksBar";

export function Navbar() {
  const {
    theme,
    setTheme,
    setManifestoOpen,
    setActiveNavModal,
    stadiumEffectsEnabled,
    setStadiumEffectsEnabled,
    comingSoonMode,
    isPreviewBypass,
  } = useAppPreferences();

  const lockedComingSoon = comingSoonMode && !isPreviewBypass;
  const [configOpen, setConfigOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?manifiesto=1`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] boca-glass">
        <div className="h-1 w-full boca-gold-gradient" />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand — siempre vuelve al inicio */}
          <Link
            href="/"
            onClick={() => setActiveNavModal(null)}
            className="flex items-center gap-3 group"
          >
            <div className="h-10 w-10 overflow-hidden rounded-xl shadow-md ring-1 ring-yellow-400/60 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-bmd.jpg"
                alt="Logo BMD"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="text-base sm:text-lg font-extrabold tracking-tight text-[var(--text-primary)] leading-none group-hover:text-[var(--accent-gold)] transition">
                Boca me desprolija
              </div>
              <div className="text-[11px] font-medium text-[var(--accent-gold)] mt-0.5">
                El único grande • Cero humo
              </div>
            </div>
          </Link>

          {/* Quick links (desktop) — ocultos en Modo Próximamente */}
          {!lockedComingSoon && (
            <nav className="hidden lg:flex items-center gap-6 text-xs font-bold text-[var(--text-secondary)]">
              <button
                onClick={() => setActiveNavModal("stats")}
                className="hover:text-[var(--accent-gold)] transition cursor-pointer"
              >
                Estadísticas
              </button>
              <Link
                href="/historia"
                onClick={() => setActiveNavModal(null)}
                className="hover:text-[var(--accent-gold)] transition"
              >
                Historia
              </Link>
              <button
                onClick={() => setActiveNavModal("max-idols")}
                className="hover:text-[var(--accent-gold)] transition cursor-pointer"
              >
                Máximos Ídolos
              </button>
              <button
                onClick={() => setActiveNavModal("idols")}
                className="hover:text-[var(--accent-gold)] transition cursor-pointer"
              >
                Ídolos
              </button>
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex">
              <SocialLinksBar compact />
            </div>

            {/* Stadium Confetti/Fireworks toggle */}
            <button
              onClick={() => setStadiumEffectsEnabled(!stadiumEffectsEnabled)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                stadiumEffectsEnabled
                  ? "border-yellow-400/60 bg-yellow-400/15 text-[var(--accent-gold)]"
                  : "border-[var(--border-subtle)] bg-black/15 text-[var(--text-muted)]"
              }`}
              title="Prender o apagar papelitos y fuegos artificiales"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden xl:inline">Fiesta</span>
            </button>

            {/* Theme selector */}
            <div className="relative">
              <button
                onClick={() => setThemeMenuOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-black/15 px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition cursor-pointer"
                title="Cambiar estilo visual"
              >
                <Palette className="h-4 w-4 text-[var(--accent-gold)]" />
                <span className="hidden sm:inline">Tema</span>
              </button>

              {themeMenuOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-solid)] p-2 shadow-2xl z-50">
                  <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Selector de Estilo
                  </p>
                  {THEME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setTheme(opt.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`mt-1 flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                        theme === opt.id
                          ? "bg-yellow-400/15 ring-1 ring-yellow-400/50"
                          : "hover:bg-white/5"
                      }`}
                    >
                      <span
                        className="h-6 w-6 shrink-0 rounded-full border border-white/20"
                        style={{
                          background: `linear-gradient(135deg, ${opt.swatchPrimary} 50%, ${opt.swatchSecondary} 50%)`,
                        }}
                      />
                      <div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          {opt.label}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)] leading-tight">
                          {opt.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Module configurator (solo visible en modo activo/preview) */}
            {!lockedComingSoon && (
              <button
                onClick={() => setConfigOpen(true)}
                className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-black/15 p-2 text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition cursor-pointer"
                title="Configurar módulos visibles"
                aria-label="Módulos"
              >
                <SlidersHorizontal className="h-4 w-4 text-[var(--accent-gold)]" />
              </button>
            )}

            {/* Share (solo ícono) */}
            <button
              onClick={handleShare}
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-black/15 p-2 text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition cursor-pointer"
              title={copied ? "Link copiado" : "Copiar link compartible del proyecto"}
              aria-label="Compartir"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Share2 className="h-4 w-4 text-[var(--accent-gold)]" />
              )}
            </button>

            {/* Admin link (solo ícono) */}
            <Link
              href="/admin"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-black/15 p-2 text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition"
              title="Panel de Supervisión de Maxi"
              aria-label="Admin"
            >
              <ShieldCheck className="h-4 w-4 text-[var(--accent-gold)]" />
            </Link>

            {/* Manifesto / Support CTA */}
            <button
              onClick={() => setManifestoOpen(true)}
              className="boca-gold-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#041024] shadow transition hover:brightness-105 cursor-pointer"
            >
              <HeartHandshake className="h-4 w-4" />
              <span>Manifiesto</span>
            </button>
          </div>
        </div>
      </header>

      <ModuleConfiguratorModal open={configOpen} onClose={() => setConfigOpen(false)} />
    </>
  );
}
