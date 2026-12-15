"use client";

import React, { useEffect, useState } from "react";
import { Share, Smartphone, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallAppButton() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // ignore registration errors
      });
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as unknown as { standalone?: boolean }).standalone);
    setIsStandalone(standalone);

    const ua = navigator.userAgent.toLowerCase();
    setIsIos(/iphone|ipad|ipod/.test(ua));

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () =>
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
  }, []);

  if (isStandalone) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice.catch(() => null);
      setDeferredPrompt(null);
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className="inline-flex items-center gap-2 rounded-xl border border-yellow-400/50 bg-[#041024]/80 px-4 py-2.5 text-xs font-bold text-yellow-300 backdrop-blur transition hover:bg-[#041024] cursor-pointer"
      >
        <Smartphone className="h-4 w-4 text-yellow-300" />
        Instalar App
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-yellow-400/40 bg-[#041024] text-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
              aria-label="Cerrar guía de instalación"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 pr-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/icon-192.png"
                alt="Boca me desprolija App"
                className="h-12 w-12 rounded-2xl border border-yellow-400/50"
              />
              <div>
                <h3 className="text-base font-black text-white">
                  Instalá Boca me desprolija
                </h3>
                <p className="text-xs text-yellow-300">
                  Gratis en Android e iPhone • Sin Play Store ni App Store
                </p>
              </div>
            </div>

            {isIos ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2 text-xs sm:text-sm text-slate-100">
                <div className="font-extrabold text-yellow-300">
                  Cómo instalar en iPhone / iPad (Safari):
                </div>
                <p>
                  1. Tocá el botón <strong className="inline-flex items-center gap-1"><Share className="h-3.5 w-3.5" /> Compartir</strong> en la barra inferior de Safari.
                </p>
                <p>
                  2. Elegí <strong>“Agregar a inicio”</strong> y tocá <strong>Agregar</strong>.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-xs sm:text-sm text-slate-100">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
                  <div className="font-extrabold text-yellow-300">
                    En Android (Chrome):
                  </div>
                  <p>
                    Tocá el menú <strong>⋮</strong> arriba a la derecha y elegí{" "}
                    <strong>“Instalar aplicación”</strong> o{" "}
                    <strong>“Agregar a la pantalla principal”</strong>.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
                  <div className="font-extrabold text-sky-300">
                    En iPhone / iPad (Safari):
                  </div>
                  <p>
                    Tocá <strong>Compartir</strong> abajo y elegí{" "}
                    <strong>“Agregar a inicio”</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
