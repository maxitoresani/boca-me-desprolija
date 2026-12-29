"use client";

import React, { useEffect, useState } from "react";
import { Globe, HeartHandshake, Sparkles } from "lucide-react";
import { trackAnalyticsEvent } from "@/lib/trackAnalytics";
import { useAppPreferences } from "../ThemeProvider";

export function TopSupportBar() {
  const { enabledModules, isSubscriber } = useAppPreferences();
  const [region, setRegion] = useState<"ar" | "intl">("ar");
  const [loadingType, setLoadingType] = useState<"subscription" | "donation" | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setFeedback(null);
  }, [region]);

  if (!enabledModules.support) return null;

  const handleCheckout = async (type: "subscription" | "donation") => {
    trackAnalyticsEvent("support_click");
    setLoadingType(type);
    setFeedback(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          region,
          type,
          amount: region === "ar" ? 5000 : 5,
        }),
      });
      const data = (await res.json()) as {
        mode?: "live" | "demo";
        checkoutUrl?: string;
        message?: string;
        error?: string;
      };
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      setFeedback(data.message || data.error || "Checkout listo para configurar.");
    } catch {
      setFeedback("No se pudo iniciar el checkout en este momento.");
    } finally {
      setLoadingType(null);
    }
  };

  return (
    <section
      id="modulo-support"
      className="relative overflow-hidden rounded-2xl border border-yellow-400/45 shadow-xl"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/barrio-la-boca.jpg')" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(3, 13, 29, 0.90) 0%, rgba(0, 48, 112, 0.78) 60%, rgba(3, 13, 29, 0.92) 100%)",
        }}
      />

      <div className="relative z-10 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl boca-gold-gradient text-[#041024] shadow">
              <HeartHandshake className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-extrabold text-white">Banca el Proyecto</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/20 border border-yellow-400/40 px-2 py-0.5 text-[9px] font-bold text-yellow-300">
                  <Sparkles className="h-2.5 w-2.5" />
                  {isSubscriber ? "Socio" : "Independiente"}
                </span>
              </div>
              <p className="text-[11px] text-slate-200">
                {region === "ar" ? "$18.000 ARS/año" : "USD $15/año"} o donación voluntaria
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-white/20 bg-black/35 p-0.5 shrink-0 backdrop-blur">
            <button
              onClick={() => setRegion("ar")}
              className={`rounded-lg px-2 py-1 text-[10px] font-bold cursor-pointer ${
                region === "ar" ? "bg-yellow-400 text-[#041024]" : "text-slate-200"
              }`}
            >
              ARS
            </button>
            <button
              onClick={() => setRegion("intl")}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold cursor-pointer ${
                region === "intl" ? "bg-yellow-400 text-[#041024]" : "text-slate-200"
              }`}
            >
              <Globe className="h-2.5 w-2.5" />
              USD
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleCheckout("subscription")}
            disabled={loadingType !== null}
            className="flex-1 boca-gold-gradient rounded-xl px-3 py-2 text-xs font-extrabold text-[#041024] shadow cursor-pointer hover:brightness-105 disabled:opacity-50"
          >
            {loadingType === "subscription"
              ? "Abriendo..."
              : region === "ar"
              ? "Suscribirme ($18.000)"
              : "Suscribirme (USD $15)"}
          </button>

          <button
            onClick={() => handleCheckout("donation")}
            disabled={loadingType !== null}
            className="rounded-xl border border-yellow-400/50 bg-[#041024]/70 px-4 py-2 text-xs font-bold text-yellow-300 hover:bg-yellow-400/20 cursor-pointer disabled:opacity-50 backdrop-blur"
          >
            {loadingType === "donation" ? "Abriendo..." : "Donar"}
          </button>
        </div>

        {feedback && (
          <p className="text-[11px] font-semibold text-yellow-200 bg-[#041024]/85 rounded-xl px-3 py-1.5 border border-yellow-400/35">
            {feedback}
          </p>
        )}
      </div>
    </section>
  );
}
