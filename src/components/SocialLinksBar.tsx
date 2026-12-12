"use client";

import React from "react";
import { Mail } from "lucide-react";
import { useAppPreferences } from "./ThemeProvider";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function XIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function SocialLinksBar({ compact = false }: { compact?: boolean }) {
  const { socialLinks, openAiContactGuide } = useAppPreferences();

  return (
    <div className="inline-flex items-center gap-1.5">
      {socialLinks.instagram && (
        <a
          href={socialLinks.instagram}
          className={`inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-black/15 text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition ${
            compact ? "p-2" : "px-3 py-1.5 text-xs font-semibold"
          }`}
          title="Instagram de Boca me desprolija"
          aria-label="Instagram"
        >
          <InstagramIcon className="h-4 w-4 text-[var(--accent-gold)]" />
          {!compact && <span>Instagram</span>}
        </a>
      )}

      {socialLinks.x && (
        <a
          href={socialLinks.x}
          className={`inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-black/15 text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition ${
            compact ? "p-2" : "px-3 py-1.5 text-xs font-semibold"
          }`}
          title="X (Twitter) de Boca me desprolija"
          aria-label="X"
        >
          <XIcon className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
          {!compact && <span>X</span>}
        </a>
      )}

      <button
        type="button"
        onClick={openAiContactGuide}
        className={`inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-black/15 text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition cursor-pointer ${
          compact ? "p-2" : "px-3 py-1.5 text-xs font-semibold"
        }`}
        title="Contacto guiado por IA para escribir a Maxi"
        aria-label="Contacto"
      >
        <Mail className="h-4 w-4 text-[var(--accent-gold)]" />
        {!compact && <span>Contacto</span>}
      </button>
    </div>
  );
}
