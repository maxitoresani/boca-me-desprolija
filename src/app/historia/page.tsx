import Link from "next/link";
import { ArrowLeft, History } from "lucide-react";
import contenido from "@/data/bocaContenido.json";
import { Navbar } from "@/components/Navbar";
import { HistoriaChaptersClient } from "@/components/HistoriaChaptersClient";

export default function HistoriaPage() {
  const historia = contenido.modulo_historia;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl boca-gold-gradient text-[#041024] shadow">
              <History className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
                {historia.titulo}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                {historia.subtitulo}
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-yellow-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
        </div>

        <div className="rounded-3xl border border-yellow-400/35 bg-yellow-400/10 p-5 sm:p-6 text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
          {historia.resumen_institucional}
        </div>

        <HistoriaChaptersClient etapas={historia.etapas} />
      </main>
    </div>
  );
}
