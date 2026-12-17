"use client";

import React, { useState } from "react";
import { Award, Maximize2, X } from "lucide-react";
import { getInitials, getPersonBio, PersonBio } from "@/data/peopleBios";

export function PersonAvatar({
  name,
  size = "md",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const bio = getPersonBio(name);
  const dim =
    size === "sm"
      ? "h-10 w-10 text-xs"
      : size === "lg"
      ? "h-16 w-16 text-lg"
      : "h-11 w-11 text-xs";

  if (bio?.avatar) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={bio.avatar}
        alt={name}
        className={`${dim} shrink-0 rounded-full object-cover object-top border border-yellow-400/55 shadow`}
      />
    );
  }

  return (
    <div
      className={`${dim} shrink-0 flex items-center justify-center rounded-full border border-yellow-400/45 bg-[#041024] font-black text-[var(--accent-gold)] shadow`}
    >
      {getInitials(name)}
    </div>
  );
}

export function PersonBioModal({
  person,
  extraStat,
  onClose,
}: {
  person: PersonBio | null;
  extraStat?: string;
  onClose: () => void;
}) {
  const [zoomOpen, setZoomOpen] = useState(false);

  if (!person) return null;

  const handleClose = () => {
    setZoomOpen(false);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        onClick={handleClose}
      >
        <div
          className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-yellow-400/40 bg-[#041024] text-white p-6 shadow-2xl space-y-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={handleClose}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
            aria-label="Cerrar reseña"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pr-6">
            {person.avatar ? (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="group relative h-32 w-32 sm:h-40 sm:w-40 shrink-0 overflow-hidden rounded-2xl border-2 border-yellow-400/60 shadow-xl cursor-zoom-in self-start"
                title="Ampliar ilustración"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-yellow-300 backdrop-blur-sm">
                  <Maximize2 className="h-3 w-3" />
                  Ampliar
                </span>
              </button>
            ) : (
              <PersonAvatar name={person.name} size="lg" />
            )}
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-yellow-300">
                {person.role}
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                {person.name}
              </h3>
              <div className="text-xs sm:text-sm text-slate-300">
                {person.era}
                {extraStat ? ` • ${extraStat}` : ""}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-yellow-300 uppercase">
                <Award className="h-3.5 w-3.5" />
                Su paso por Boca Juniors
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-100">
                {person.bocaCareer}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 space-y-1">
              <div className="text-xs font-extrabold text-sky-300 uppercase">
                Trayectoria en el profesionalismo
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                {person.proCareer}
              </p>
            </div>
          </div>
        </div>
      </div>

      {zoomOpen && person.avatar && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Ilustración de ${person.name}`}
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
            aria-label="Cerrar imagen ampliada"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="flex flex-col items-center gap-3 max-w-[92vw]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={person.avatar}
              alt={person.name}
              className="max-h-[82vh] w-auto max-w-full rounded-2xl border-2 border-yellow-400/60 object-contain shadow-2xl"
            />
            <div className="text-center">
              <div className="text-sm font-black text-white">{person.name}</div>
              <div className="text-xs text-yellow-300">{person.role}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
