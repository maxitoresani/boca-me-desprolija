"use client";

import React, { useEffect, useState } from "react";
import { Bot, CheckCircle2, Image as ImageIcon, Mail, Send, Sliders, X } from "lucide-react";
import { trackAnalyticsEvent } from "@/lib/trackAnalytics";
import { AiIconPreset, useAppPreferences } from "./ThemeProvider";

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

const SAMPLE_PROMPTS = [
  "Quiero enviar un correo a Maxi",
  "¿Cuántas Libertadores tiene Boca?",
  "¿Cómo colaboro con el proyecto?",
];

function getDemoReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("libertadores") || q.includes("copa") || q.includes("titulo")) {
    return "Boca tiene 6 Copas Libertadores (1977, 1978, 2000, 2001, 2003 y 2007), 3 Intercontinentales y 0 descensos en toda su historia.";
  }
  if (q.includes("goleador") || q.includes("palermo") || q.includes("gol")) {
    return "El máximo goleador histórico de Boca es Martín Palermo con 236 goles en 404 partidos, seguido por Roberto Cherro (221).";
  }
  if (q.includes("suscri") || q.includes("dona") || q.includes("pag") || q.includes("colabor")) {
    return "Podés colaborar arriba en 'Banca el Proyecto': suscripción anual ($18.000 ARS vía Mercado Pago o USD $15 con Google Pay/tarjeta) o donación voluntaria.";
  }
  if (q.includes("correo") || q.includes("mail") || q.includes("contacto") || q.includes("escribir")) {
    return "¡Con gusto! Podés escribirle directo a Maxi a bocamedesprolija@gmail.com. Contale si tu mensaje es por una sugerencia, fuente de noticias, sponsor o consulta de colaboración.";
  }
  return "¡Aguante Boca! En Fase 4 me conecto a la IA completa para responder sobre historia, estadísticas, fixture y ayudarte a colaborar.";
}

function AiAvatar({
  preset,
  customUrl,
  size = "md",
}: {
  preset: AiIconPreset;
  customUrl: string;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-8 w-8 text-sm" : "h-14 w-14 text-2xl";

  if (preset === "custom" && customUrl.trim()) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={customUrl}
        alt="Asistente IA Bostero"
        className={`${dim} rounded-full object-cover border-2 border-yellow-400 shadow`}
      />
    );
  }

  if (preset === "mono-bostero") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/images/mono-bostero.jpg"
        alt="Mono Bostero"
        className={`${dim} rounded-full object-cover border-2 border-yellow-400 shadow-lg`}
        title="Mono Bostero"
      />
    );
  }

  if (preset === "chucky-bostero") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/images/chucky-bostero.jpg"
        alt="Chucky Bostero"
        className={`${dim} rounded-full object-cover border-2 border-yellow-400 shadow-lg`}
        title="Chucky Bostero"
      />
    );
  }

  return (
    <div
      className={`${dim} flex items-center justify-center rounded-full boca-gold-gradient text-[#041024] shadow-lg`}
    >
      <Bot className={size === "sm" ? "h-4 w-4" : "h-6 w-6"} />
    </div>
  );
}

export function FloatingAIAssistant() {
  const {
    enabledModules,
    aiIconPreset,
    setAiIconPreset,
    aiCustomImageUrl,
    setAiCustomImageUrl,
    isSubscriber,
    aiOpen: open,
    setAiOpen: setOpen,
    socialLinks,
  } = useAppPreferences();

  const [editingIcon, setEditingIcon] = useState(false);
  const [contactMode, setContactMode] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [contactTopic, setContactTopic] = useState<"Sponsor" | "Contacto" | "Sugerencia">("Sponsor");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSending, setContactSending] = useState(false);
  const [contactFeedback, setContactFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "¡Hola bostero! Soy el asistente de Boca me desprolija. Preguntame por títulos, ídolos o cómo colaborar.",
    },
  ]);
  const [input, setInput] = useState("");
  const freeUsed = messages.filter((m) => m.role === "user").length;
  const freeLimit = isSubscriber ? 50 : 3;

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || freeUsed >= freeLimit || loading) return;

    trackAnalyticsEvent("ai_question");
    setMessages((prev) => [...prev, { role: "user", text: query }]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });
      const data = (await res.json()) as { reply?: string };
      const reply = data.reply || getDemoReply(query);
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", text: getDemoReply(query) }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const onAskBot = (ev: Event) => {
      const detail = (ev as CustomEvent<{ question?: string }>).detail;
      setOpen(true);
      setContactMode(false);
      if (detail?.question) {
        handleSend(detail.question);
      }
    };
    window.addEventListener("bmd-ask-bot", onAskBot);
    return () => window.removeEventListener("bmd-ask-bot", onAskBot);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [freeUsed, freeLimit, loading]);

  if (!enabledModules.ai_assistant) return null;

  const handleSendToTelegram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactInfo.trim() || !contactMsg.trim() || contactSending) {
      return;
    }
    setContactSending(true);
    setContactFeedback(null);
    try {
      const res = await fetch("/api/contact-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName.trim(),
          contact: contactInfo.trim(),
          topic: contactTopic,
          message: contactMsg.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setContactFeedback(data.error || "No se pudo enviar el mensaje.");
      } else {
        setContactFeedback(data.message || "¡Enviado a Maxi por Telegram!");
        setContactName("");
        setContactInfo("");
        setContactMsg("");
      }
    } catch {
      setContactFeedback("Error de red al enviar.");
    } finally {
      setContactSending(false);
    }
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-1.5rem)] max-w-[380px] sm:w-[380px] max-h-[82vh] flex flex-col rounded-3xl border border-yellow-400/40 bg-[#05142b] text-white shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#041024] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <AiAvatar preset={aiIconPreset} customUrl={aiCustomImageUrl} size="sm" />
              <div>
                <div className="text-xs font-extrabold text-white">Asistente IA Bostero</div>
                <div className="text-[10px] text-yellow-300">
                  Consultas gratis: {freeUsed}/{freeLimit}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setContactMode((c) => !c)}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold cursor-pointer ${
                  contactMode
                    ? "bg-yellow-400 text-[#041024]"
                    : "bg-white/10 text-yellow-300 hover:bg-white/20"
                }`}
                title="Enviar mensaje o propuesta de sponsor a Maxi"
              >
                <Mail className="h-3 w-3" />
                Sponsor / Mail
              </button>
              <button
                onClick={() => setEditingIcon((e) => !e)}
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[10px] font-semibold text-yellow-300 hover:bg-white/20 cursor-pointer"
                title="Elegir ícono del asistente"
              >
                <Sliders className="h-3 w-3" />
                Ícono
              </button>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-300 hover:bg-white/10 cursor-pointer"
                aria-label="Cerrar asistente"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Icon Selector Drawer */}
          {editingIcon && (
            <div className="border-b border-white/10 bg-[#071936] p-3 space-y-2.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                Elegí el ícono flotante (configurable en Admin)
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: "mono-bostero", label: "Mono Bostero", emoji: "🐵" },
                  { id: "chucky-bostero", label: "Chucky Bostero", emoji: "😈" },
                  { id: "bot-azul-oro", label: "Bot Clásico", emoji: "🤖" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setAiIconPreset(opt.id as AiIconPreset)}
                    className={`rounded-xl border px-2 py-1.5 text-[11px] font-semibold cursor-pointer ${
                      aiIconPreset === opt.id
                        ? "border-yellow-400 bg-yellow-400/20 text-yellow-200"
                        : "border-white/15 bg-black/20 text-slate-200"
                    }`}
                  >
                    <div>{opt.emoji}</div>
                    <div className="truncate">{opt.label}</div>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <ImageIcon className="h-3.5 w-3.5 text-yellow-300 shrink-0" />
                <input
                  type="url"
                  value={aiCustomImageUrl}
                  onChange={(e) => {
                    setAiCustomImageUrl(e.target.value);
                    if (e.target.value.trim()) setAiIconPreset("custom");
                  }}
                  placeholder="O pegá URL de imagen (Chucky / Mono / Escudo)..."
                  className="w-full rounded-lg border border-white/15 bg-black/30 px-2.5 py-1 text-[11px] text-white placeholder:text-slate-400 focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>
          )}

          {/* Sponsor / Contact Direct Form to Telegram Bot */}
          {contactMode ? (
            <form onSubmit={handleSendToTelegram} className="p-4 space-y-2.5 bg-[#030d1d]/90">
              <div className="text-xs font-bold text-yellow-300">
                Escribile directo a Maxi (llega al instante a su Telegram)
              </div>
              <select
                value={contactTopic}
                onChange={(e) => setContactTopic(e.target.value as typeof contactTopic)}
                className="w-full rounded-xl border border-white/15 bg-[#071936] px-3 py-2 text-xs text-white"
              >
                <option value="Sponsor">Quiero ser Sponsor / Auspiciante</option>
                <option value="Contacto">Consulta general</option>
                <option value="Sugerencia">Sugerencia de fuente o contenido</option>
              </select>
              <input
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Tu nombre o marca"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder:text-slate-400"
              />
              <input
                type="text"
                required
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="Tu WhatsApp o Email para responderte"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder:text-slate-400"
              />
              <textarea
                rows={2}
                required
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="Contanos brevemente tu propuesta o mensaje..."
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={contactSending}
                className="w-full boca-gold-gradient rounded-xl py-2 text-xs font-extrabold text-[#041024] cursor-pointer disabled:opacity-50"
              >
                {contactSending ? "Enviando..." : "Enviar directo a Maxi"}
              </button>
              {contactFeedback && (
                <p className="flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {contactFeedback}
                </p>
              )}
            </form>
          ) : (
            <>
              {/* Messages */}
              <div className="h-60 overflow-y-auto p-3.5 space-y-2.5 bg-[#030d1d]/80">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-yellow-400 text-[#041024] font-semibold"
                      : "bg-white/10 text-slate-100"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-white/10 px-3 py-2 text-xs text-yellow-300 animate-pulse">
                  Pensando...
                </div>
              </div>
            )}
          </div>

          {/* Quick prompts + mailto */}
          <div className="flex flex-wrap items-center gap-1 px-3 py-2 border-t border-white/10 bg-[#041024]">
            {SAMPLE_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                disabled={freeUsed >= freeLimit}
                className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] text-slate-200 hover:border-yellow-400 disabled:opacity-40 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
            <a
              href={`mailto:${socialLinks.email || "bocamedesprolija@gmail.com"}?subject=Contacto%20desde%20Boca%20me%20desprolija`}
              className="rounded-full border border-yellow-400/50 bg-yellow-400/15 px-2.5 py-0.5 text-[10px] font-bold text-yellow-300 hover:bg-yellow-400 hover:text-[#041024]"
            >
              Enviar correo →
            </a>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2 p-3 border-t border-white/10 bg-[#041024]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={freeUsed >= freeLimit}
              placeholder={
                freeUsed >= freeLimit
                  ? "Límite gratis alcanzado • Suscribite"
                  : "Preguntá sobre Boca..."
              }
              className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-yellow-400"
            />
            <button
              type="submit"
              disabled={freeUsed >= freeLimit}
              className="boca-gold-gradient rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#041024] disabled:opacity-40 cursor-pointer"
              aria-label="Enviar"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
            </>
          )}
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        onClick={() => setOpen(!open)}
        className="group relative flex items-center gap-2 rounded-full p-1 pr-3 bg-[#041024]/90 border border-yellow-400/50 shadow-2xl backdrop-blur transition hover:scale-105 cursor-pointer"
        aria-label="Abrir Asistente IA Bostero"
      >
        <AiAvatar preset={aiIconPreset} customUrl={aiCustomImageUrl} size="md" />
        <span className="hidden sm:inline text-xs font-extrabold text-yellow-300">
          {open ? "Cerrar IA" : "IA Bostera"}
        </span>
      </button>
    </div>
  );
}
