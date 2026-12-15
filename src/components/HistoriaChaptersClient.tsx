"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { HistoryChapter } from "@/data/cultureData";

export function HistoriaChaptersClient({ chapters }: { chapters: HistoryChapter[] }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      {chapters.map((chap, idx) => {
        const isOpen = Boolean(expanded[chap.id]);
        const paragraphs = isOpen ? chap.body : chap.body.slice(0, 1);

        return (
          <article
            key={chap.id}
            id={chap.id}
            className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] boca-glass shadow-xl"
          >
            <div className="relative h-56 sm:h-72 w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={chap.image}
                alt={chap.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030d1d] via-[#041024]/50 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="text-[11px] font-bold uppercase tracking-widest text-yellow-300">
                  Capítulo {idx + 1} • {chap.subtitle}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black mt-1">{chap.title}</h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              {paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-yellow-400/35 bg-yellow-400/10 px-4 py-3">
                <span className="text-xs sm:text-sm font-bold text-[var(--accent-gold)]">
                  {chap.keyFact}
                </span>

                {chap.body.length > 1 && (
                  <button
                    type="button"
                    onClick={() => toggle(chap.id)}
                    className="inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0 rounded-xl boca-gold-gradient px-3.5 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
                  >
                    {isOpen ? (
                      <>
                        Ver resumen
                        <ChevronUp className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Leer historia completa ({chap.body.length} partes)
                        <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
