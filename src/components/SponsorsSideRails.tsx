"use client";

import React from "react";
import { Megaphone } from "lucide-react";
import { useAppPreferences } from "./ThemeProvider";

interface DemoSponsor {
  id: string;
  name: string;
  tagline: string;
  promo: string;
  side: "left" | "right";
}

const DEMO_SPONSORS: DemoSponsor[] = [
  {
    id: "sp1",
    name: "Parrilla El Xeneize",
    tagline: "La previa perfecta a 3 cuadras de Brandsen 805",
    promo: "15% OFF mostrando tu carnet",
    side: "left",
  },
  {
    id: "sp2",
    name: "Indumentaria 1905",
    tagline: "Camisetas retro y buzos azul y oro",
    promo: "Envíos a todo el país",
    side: "left",
  },
  {
    id: "sp3",
    name: "Barbería La Boca",
    tagline: "Cortes clásicos y estilo de barrio",
    promo: "Turnos online",
    side: "right",
  },
  {
    id: "sp4",
    name: "Mate & Mística",
    tagline: "Mates grabados con historia bostera",
    promo: "Edición limitada 77 estrellas",
    side: "right",
  },
];

export function SponsorsSideRails() {
  const { showDemoSponsors, openAiContactGuide } = useAppPreferences();

  if (!showDemoSponsors) return null;

  const leftSponsors = DEMO_SPONSORS.filter((s) => s.side === "left");
  const rightSponsors = DEMO_SPONSORS.filter((s) => s.side === "right");

  const renderColumn = (items: DemoSponsor[], sideClass: string) => (
    <aside
      className={`hidden xl:flex flex-col gap-4 fixed top-24 z-30 w-40 ${sideClass}`}
      aria-label="Sponsors"
    >
      <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-gold)] text-center">
        Sponsors (Preview)
      </div>
      {items.map((sp) => (
        <div
          key={sp.id}
          className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-3.5 space-y-1.5 shadow-lg hover:border-yellow-400/60 transition"
        >
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--accent-gold)]">
            <Megaphone className="h-3 w-3 shrink-0" />
            <span>Sponsor Local</span>
          </div>
          <div className="text-xs font-extrabold text-[var(--text-primary)] leading-tight">
            {sp.name}
          </div>
          <p className="text-[11px] text-[var(--text-muted)] leading-snug">{sp.tagline}</p>
          <div className="pt-1 text-[10px] font-bold text-emerald-400">{sp.promo}</div>
        </div>
      ))}
      <button
        type="button"
        onClick={openAiContactGuide}
        className="rounded-xl border border-dashed border-yellow-400/40 bg-yellow-400/5 px-3 py-2 text-[10px] font-bold text-[var(--accent-gold)] hover:bg-yellow-400/15 cursor-pointer text-center"
      >
        ¿Querés anunciar tu marca?
      </button>
    </aside>
  );

  return (
    <>
      {renderColumn(leftSponsors, "left-4")}
      {renderColumn(rightSponsors, "right-4")}
    </>
  );
}
