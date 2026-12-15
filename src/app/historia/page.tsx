import Link from "next/link";
import { ArrowLeft, History } from "lucide-react";
import { HISTORY_CHAPTERS } from "@/data/cultureData";
import { Navbar } from "@/components/Navbar";
import { HistoriaChaptersClient } from "@/components/HistoriaChaptersClient";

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

        <HistoriaChaptersClient chapters={HISTORY_CHAPTERS} />
      </main>
    </div>
  );
}
