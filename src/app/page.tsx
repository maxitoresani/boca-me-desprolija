import { Navbar } from "@/components/Navbar";
import { HomePreview } from "@/components/HomePreview";
import { SocialLinksBar } from "@/components/SocialLinksBar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HomePreview />
      <footer className="relative z-20 border-t border-[var(--border-subtle)] py-6 text-center text-xs text-[var(--text-muted)]">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            <strong className="text-[var(--text-primary)]">Boca me desprolija</strong> — Proyecto
            independiente creado por Maxi.
          </span>
          <SocialLinksBar />
          <span className="text-[var(--accent-gold)] font-medium">
            0 descensos • El único grande • Azul y Oro
          </span>
        </div>
      </footer>
    </div>
  );
}
