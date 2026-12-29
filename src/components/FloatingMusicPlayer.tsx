"use client";

import React, { useEffect, useState } from "react";
import { Music, X } from "lucide-react";
import { trackAnalyticsEvent } from "@/lib/trackAnalytics";
import { useAppPreferences } from "./ThemeProvider";
import { MusicPlayerPanel } from "./modules/MusicPlayerPanel";

export function FloatingMusicPlayer() {
  const { enabledModules } = useAppPreferences();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpenMusic = () => {
      setOpen(true);
      trackAnalyticsEvent("audio_play");
    };
    window.addEventListener("bmd-open-music", onOpenMusic);
    return () => window.removeEventListener("bmd-open-music", onOpenMusic);
  }, []);

  if (!enabledModules.music) return null;

  return (
    <div className="fixed bottom-3 left-3 sm:bottom-5 sm:left-5 z-50 flex flex-col items-start gap-3">
      {open && (
        <div className="w-[calc(100vw-1.5rem)] max-w-[440px] sm:w-[440px] max-h-[80vh] overflow-y-auto rounded-3xl border border-yellow-400/40 bg-[#05142b] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#041024] px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full boca-gold-gradient text-[#041024]">
                <Music className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-white">Musicalización Bostera</div>
                <div className="text-[10px] text-yellow-300">Canciones de cancha & La 12</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 cursor-pointer"
              aria-label="Cerrar reproductor"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4">
            <MusicPlayerPanel />
          </div>
        </div>
      )}

      {/* Floating Launcher Button on bottom-left */}
      <button
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) trackAnalyticsEvent("audio_play");
        }}
        className="group flex items-center gap-2 rounded-full p-1 pr-3.5 bg-[#041024]/90 border border-yellow-400/50 shadow-2xl backdrop-blur transition hover:scale-105 cursor-pointer"
        aria-label="Abrir reproductor de música"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full boca-gold-gradient text-[#041024] shadow-lg">
          <Music className="h-5 w-5" />
        </div>
        <span className="hidden sm:inline text-xs font-extrabold text-yellow-300">
          {open ? "Ocultar Música" : "Música La 12"}
        </span>
      </button>
    </div>
  );
}
