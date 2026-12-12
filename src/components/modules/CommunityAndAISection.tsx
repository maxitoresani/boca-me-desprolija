"use client";

import React, { useState } from "react";
import { Bot, CheckCircle2, Globe, HeartHandshake, Send, Sparkles } from "lucide-react";
import { useAppPreferences } from "../ThemeProvider";

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

const SAMPLE_PROMPTS = [
  "¿Cuántas Libertadores tiene Boca?",
  "¿Quién es el máximo goleador histórico?",
  "¿Cómo me suscribo o dono al proyecto?",
];

function getDemoReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("libertadores") || q.includes("copa") || q.includes("titulo")) {
    return "Boca tiene 6 Copas Libertadores (1977, 1978, 2000, 2001, 2003 y 2007), 3 Intercontinentales y 0 descensos en toda su historia. El verdadero Rey de Copas.";
  }
  if (q.includes("goleador") || q.includes("palermo") || q.includes("gol")) {
    return "El máximo goleador histórico de Boca es Martín Palermo con 236 goles en 404 partidos, seguido por Roberto Cherro (221) y Francisco Varallo (194).";
  }
  if (q.includes("suscri") || q.includes("dona") || q.includes("pag") || q.includes("colabor")) {
    return "Podés colaborar con una suscripción anual ($18.000 ARS en Argentina vía Mercado Pago, o USD $15 desde el exterior con Google Pay/tarjeta) o con una donación voluntaria. Si donás igual o más que la suscripción, también se te habilitan todos los beneficios.";
  }
  return "¡Aguante Boca! En esta maqueta de Fase 2 respondo consultas básicas del club y del proyecto. En la Fase 4 me conecto a la IA completa para responder sobre historia, estadísticas, fixture y ayudarte a colaborar.";
}

export function CommunityAndAISection() {
  const { enabledModules } = useAppPreferences();
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "¡Hola bostero! Soy el asistente de Boca me desprolija. Preguntame por títulos, ídolos, el próximo partido o cómo apoyar el proyecto.",
    },
  ]);
  const [input, setInput] = useState("");
  const [region, setRegion] = useState<"ar" | "intl">("ar");
  const [donationAmount, setDonationAmount] = useState("10000");

  const freeUsed = messages.filter((m) => m.role === "user").length;
  const freeLimit = 3;

  const handleSend = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || freeUsed >= freeLimit) return;

    const reply = getDemoReply(query);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: query },
      { role: "assistant", text: reply },
    ]);
    if (!textToSend) setInput("");
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Asistente IA Bostero */}
      {enabledModules.ai_assistant && (
        <div
          id="modulo-ai"
          className={`rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 flex flex-col justify-between gap-4 ${
            enabledModules.support ? "lg:col-span-6" : "lg:col-span-12"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl boca-gold-gradient text-[#041024]">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                  Asistente IA Bostero
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Consultas gratuitas hoy: {freeUsed}/{freeLimit} (Suscriptores: ampliado)
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/15 border border-yellow-400/35 px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent-gold)]">
              <Sparkles className="h-3 w-3" />
              Preview IA
            </span>
          </div>

          <div className="space-y-2.5 max-h-60 overflow-y-auto rounded-2xl bg-black/25 p-4 border border-[var(--border-subtle)]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-yellow-400 text-[#041024] font-semibold"
                      : "bg-white/10 text-[var(--text-primary)]"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                disabled={freeUsed >= freeLimit}
                className="rounded-full border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-yellow-400 disabled:opacity-40 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={freeUsed >= freeLimit}
              placeholder={
                freeUsed >= freeLimit
                  ? "Límite gratuito alcanzado • Suscribite para seguir"
                  : "Escribí tu pregunta sobre Boca..."
              }
              className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3.5 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-yellow-400"
            />
            <button
              type="submit"
              disabled={freeUsed >= freeLimit}
              className="boca-gold-gradient rounded-xl px-4 py-2 text-xs font-extrabold text-[#041024] disabled:opacity-40 cursor-pointer"
              aria-label="Enviar pregunta"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Comunidad: Suscripción y Donaciones */}
      {enabledModules.support && (
        <div
          id="modulo-support"
          className={`rounded-3xl border border-yellow-400/35 boca-glass p-6 space-y-5 ${
            enabledModules.ai_assistant ? "lg:col-span-6" : "lg:col-span-12"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                  Banca el Proyecto
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Independiente, hecho por un hincha y para la comunidad.
                </p>
              </div>
            </div>

            <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-black/20 p-0.5">
              <button
                onClick={() => setRegion("ar")}
                className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                  region === "ar" ? "bg-yellow-400 text-[#041024]" : "text-[var(--text-muted)]"
                }`}
              >
                Argentina (ARS)
              </button>
              <button
                onClick={() => setRegion("intl")}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                  region === "intl" ? "bg-yellow-400 text-[#041024]" : "text-[var(--text-muted)]"
                }`}
              >
                <Globe className="h-3 w-3" />
                Exterior (USD)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-yellow-400/40 bg-yellow-400/10 p-4 space-y-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                  Suscripción Anual
                </span>
                <div className="mt-1 text-2xl font-black text-[var(--text-primary)]">
                  {region === "ar" ? "$18.000 ARS" : "USD $15"}
                  <span className="text-xs font-normal text-[var(--text-muted)]"> / año</span>
                </div>
              </div>
              <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-gold)] shrink-0" />
                  Estadísticas y filtros avanzados
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-gold)] shrink-0" />
                  Asistente IA con uso ampliado
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-gold)] shrink-0" />
                  Insignia de Socio Colaborador
                </li>
              </ul>
              <button
                type="button"
                className="w-full boca-gold-gradient rounded-xl py-2.5 text-xs font-extrabold text-[#041024] shadow cursor-pointer"
              >
                {region === "ar"
                  ? "Suscribirme con Mercado Pago (Fase 5)"
                  : "Suscribirme con Google Pay / Tarjeta (Fase 5)"}
              </button>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300">
                  Donación Voluntaria
                </span>
                <p className="text-xs text-[var(--text-muted)]">
                  Elegí el monto que quieras. Si donás igual o más que la suscripción anual,
                  también desbloqueás todo.
                </p>
                <div className="flex gap-1.5 pt-1">
                  {(region === "ar" ? ["3000", "8000", "18000"] : ["5", "10", "20"]).map((val) => (
                    <button
                      key={val}
                      onClick={() => setDonationAmount(val)}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-bold border cursor-pointer ${
                        donationAmount === val
                          ? "border-yellow-400 bg-yellow-400/20 text-[var(--accent-gold)]"
                          : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {region === "ar" ? `$${Number(val).toLocaleString("es-AR")}` : `$${val} USD`}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="w-full rounded-xl border border-yellow-400/40 bg-yellow-400/10 py-2.5 text-xs font-bold text-[var(--accent-gold)] hover:bg-yellow-400/20 cursor-pointer"
              >
                {region === "ar"
                  ? "Donar vía Mercado Pago (Fase 5)"
                  : "Donar con Google Pay / Tarjeta (Fase 5)"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
