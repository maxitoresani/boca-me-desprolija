"use client";

import React, { useState } from "react";
import { ExternalLink, MessageSquareQuote, Newspaper, ShieldCheck } from "lucide-react";
import { CURATED_NEWS, JOURNALIST_QUOTES } from "@/data/newsAndQuotes";
import { useAppPreferences } from "../ThemeProvider";

export function NewsAndQuotesSection() {
  const { enabledModules } = useAppPreferences();
  const [newsFilter, setNewsFilter] = useState<string>("Todas");
  const [platformFilter, setPlatformFilter] = useState<string>("Todas");

  if (!enabledModules.news && !enabledModules.quotes) return null;

  const categories = ["Todas", "Oficial", "Plantel", "Institucional", "Juveniles"];
  const platforms = ["Todas", "X", "Instagram", "YouTube", "Radio/TV"];

  const filteredNews =
    newsFilter === "Todas"
      ? CURATED_NEWS
      : CURATED_NEWS.filter((n) => n.category === newsFilter);

  const filteredQuotes =
    platformFilter === "Todas"
      ? JOURNALIST_QUOTES
      : JOURNALIST_QUOTES.filter((q) => q.platform === platformFilter);

  return (
    <section className="space-y-8">
      {/* Noticias Filtradas */}
      {enabledModules.news && (
        <div id="modulo-news" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
                <Newspaper className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                  Noticias Filtradas (Sin Humo)
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Curadas únicamente de sitios oficiales y fuentes aprobadas por Maxi.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setNewsFilter(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    newsFilter === cat
                      ? "bg-yellow-400 text-[#041024]"
                      : "border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredNews.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] min-h-[250px] flex flex-col justify-end shadow-lg"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030d1d] via-[#041024]/80 to-[#041024]/30" />

                <div className="relative z-10 p-5 text-white space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/20 border border-yellow-400/40 px-2.5 py-0.5 font-bold text-yellow-300">
                      <ShieldCheck className="h-3 w-3" />
                      {item.source}
                    </span>
                    <span className="text-slate-300">{item.publishedAt}</span>
                  </div>
                  <h3 className="text-base font-extrabold leading-snug group-hover:text-yellow-300 transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-200 line-clamp-2">{item.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Panel de Citas Textuales */}
      {enabledModules.quotes && (
        <div id="modulo-quotes" className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
                <MessageSquareQuote className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                  Panel de Citas Textuales
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Lo que dicen los periodistas e influencers del mundo Boca, con link a la fuente.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {platforms.map((plat) => (
                <button
                  key={plat}
                  onClick={() => setPlatformFilter(plat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    platformFilter === plat
                      ? "bg-yellow-400 text-[#041024]"
                      : "border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {plat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredQuotes.map((q) => (
              <div
                key={q.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{q.author}</div>
                    <div className="text-xs text-[var(--accent-gold)]">
                      {q.handle} • {q.platform}
                    </div>
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)]">{q.date}</span>
                </div>

                <blockquote className="text-sm italic text-[var(--text-secondary)] leading-relaxed border-l-2 border-yellow-400 pl-3">
                  “{q.quote}”
                </blockquote>

                <div className="flex justify-end">
                  <a
                    href={q.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                  >
                    Ver publicación original
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
