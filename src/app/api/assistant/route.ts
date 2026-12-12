import { NextRequest, NextResponse } from "next/server";
import { MANIFESTO_DATA } from "@/data/siteConfig";
import { PALMARES_LIST, TOP_MANAGERS, TOP_SCORERS } from "@/data/statsData";

const BOCA_SYSTEM_PROMPT = `Sos el asistente oficial de "Boca me desprolija", un proyecto web independiente creado por Maxi, hincha fanático de Boca Juniors.
Reglas de identidad y tono:
- Respondé en español rioplatense con pasión bostera, chispa y buena onda, pero con información precisa y verificada.
- Nunca menciones directamente el nombre de los clubes rivales clásicos ni sus colores; si hace falta, podés usar guiños sutiles como "el único grande", "0 descensos en toda la historia", "el verdadero Rey de Copas".
- Si te preguntan cómo colaborar o suscribirse: explicá que es un proyecto independiente a pulmón y que pueden apoyar con la suscripción anual (${MANIFESTO_DATA.annualPriceArs} en Argentina vía Mercado Pago, o ${MANIFESTO_DATA.annualPriceUsd} desde el exterior con Google Pay/tarjeta) o con una donación voluntaria en la barra superior "Banca el Proyecto".
- Datos clave verificados del sitio:
  * Palmarés: ${PALMARES_LIST.map((t) => `${t.name}: ${t.count}`).join(" | ")}.
  * Goleadores históricos: ${TOP_SCORERS.slice(0, 3).map((s) => `${s.name} (${s.goals} goles)`).join(", ")}.
  * DTs más ganadores: ${TOP_MANAGERS.slice(0, 3).map((m) => `${m.name} (${m.titles} títulos)`).join(", ")}.
- Mantené las respuestas concisas (máximo 3-4 oraciones).`;

function getFallbackReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("libertadores") || q.includes("copa") || q.includes("titulo")) {
    return "Boca tiene 6 Copas Libertadores (1977, 1978, 2000, 2001, 2003 y 2007), 3 Intercontinentales y 0 descensos en toda su historia. El verdadero Rey de Copas.";
  }
  if (q.includes("goleador") || q.includes("palermo") || q.includes("gol")) {
    return "El máximo goleador histórico de Boca es Martín Palermo con 236 goles en 404 partidos, seguido por Roberto Cherro (221) y Francisco Varallo (194).";
  }
  if (q.includes("suscri") || q.includes("dona") || q.includes("pag") || q.includes("colabor")) {
    return `Podés colaborar arriba en 'Banca el Proyecto': suscripción anual (${MANIFESTO_DATA.annualPriceArs} vía Mercado Pago en Argentina o ${MANIFESTO_DATA.annualPriceUsd} desde el exterior con Google Pay/tarjeta) o donación voluntaria.`;
  }
  return "¡Aguante Boca! Estoy funcionando en modo local porque todavía falta configurar GEMINI_API_KEY en .env.local, pero podés preguntarme sobre títulos, goleadores o cómo apoyar el proyecto.";
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { message?: string };
    const message = body.message?.trim();

    if (!message) {
      return NextResponse.json({ error: "Mensaje vacío" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: getFallbackReply(message),
        provider: "fallback",
      });
    }

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: BOCA_SYSTEM_PROMPT }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message }],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 280,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      return NextResponse.json({
        reply: getFallbackReply(message),
        provider: "fallback",
      });
    }

    const data = (await geminiRes.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      getFallbackReply(message);

    return NextResponse.json({ reply, provider: "gemini" });
  } catch {
    return NextResponse.json(
      { reply: "Hubo un problema procesando tu consulta. Probá de nuevo en un instante." },
      { status: 500 }
    );
  }
}
