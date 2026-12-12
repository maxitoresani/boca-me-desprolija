import Link from "next/link";
import { ArrowLeft, History } from "lucide-react";
import { HISTORY_CHAPTERS } from "@/data/cultureData";
import { Navbar } from "@/components/Navbar";

export default function HistoriaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl boca-gold-gradient text-[#041024] shadow">
              <History className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
                Historia Completa de Boca, el Barrio y La Bombonera
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                Desde Plaza Solís en 1905 hasta convertirse en el único grande del fútbol argentino.
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-yellow-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
        </div>

        <div className="space-y-8">
          {HISTORY_CHAPTERS.map((chap, idx) => (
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
                {chap.body.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]"
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="rounded-2xl border border-yellow-400/35 bg-yellow-400/10 px-4 py-3 text-xs sm:text-sm font-bold text-[var(--accent-gold)]">
                  {chap.keyFact}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
