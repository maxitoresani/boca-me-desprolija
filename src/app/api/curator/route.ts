import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { sendTelegramModerationAlert } from "@/lib/telegram";

interface ExtractedQuote {
  id: string;
  kind: "Noticia" | "Cita X/IG";
  authorOrSpeaker: string;
  content: string;
  sourceUrl: string;
  status: "pending";
}

const BOCA_KEYWORDS = [
  "boca",
  "xeneize",
  "bombonera",
  "ezeiza",
  "riquelme",
  "la 12",
  "azul y oro",
  "cabj",
  "brandsen",
];

function stripHtml(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesBocaKeywords(text: string): boolean {
  const lower = text.toLowerCase();
  return BOCA_KEYWORDS.some((kw) => lower.includes(kw));
}

async function isRelevantWithGemini(text: string): Promise<boolean> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return true;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `¿El siguiente texto trata principalmente sobre el Club Atlético Boca Juniors (fútbol, plantel, club o actualidad)? Respondé únicamente SI o NO.\n\nTexto: "${text}"`,
                },
              ],
            },
          ],
          generationConfig: { temperature: 0, maxOutputTokens: 5 },
        }),
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) return true;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim().toUpperCase() || "SI";
    return answer.startsWith("SI");
  } catch {
    return true;
  }
}

function parseRssItems(xml: string, sourceName: string): ExtractedQuote[] {
  const items: ExtractedQuote[] = [];
  const itemMatches = xml.match(/<(item|entry)[\s\S]*?<\/\1>/gi) ?? [];

  for (const raw of itemMatches.slice(0, 6)) {
    const titleMatch = raw.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const linkMatch =
      raw.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i) ||
      raw.match(/<link[^>]*>([\s\S]*?)<\/link>/i);
    const descMatch =
      raw.match(/<description[^>]*>([\s\S]*?)<\/description>/i) ||
      raw.match(/<media:description[^>]*>([\s\S]*?)<\/media:description>/i) ||
      raw.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i);

    const title = titleMatch ? stripHtml(titleMatch[1]) : "";
    const link = linkMatch ? stripHtml(linkMatch[1]) : "";
    const desc = descMatch ? stripHtml(descMatch[1]) : "";

    const combined = desc ? `${title} — ${desc.slice(0, 140)}...` : title;
    if (!combined || !link) continue;
    if (!matchesBocaKeywords(combined)) continue;

    items.push({
      id: `cur-${Date.now()}-${items.length}`,
      kind: "Noticia",
      authorOrSpeaker: sourceName,
      content: combined,
      sourceUrl: link,
      status: "pending",
    });
  }

  return items;
}

// Cron automático cada 15 minutos (GitHub Actions)
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return NextResponse.json({
      ok: true,
      inserted: 0,
      message: "Supabase no configurado; cron en espera.",
    });
  }

  const supabaseAdmin = createClient(url, serviceKey);
  const { data: sources } = await supabaseAdmin
    .from("approved_sources")
    .select("*")
    .eq("is_active", true)
    .in("platform", ["RSS", "YouTube"]);

  if (!sources || sources.length === 0) {
    return NextResponse.json({
      ok: true,
      inserted: 0,
      message: "Sin fuentes RSS/YouTube activas todavía.",
    });
  }

  let inserted = 0;
  let telegramSent = 0;
  const MAX_NEW_PER_RUN = 8;

  const feedResults = await Promise.allSettled(
    sources.map(async (src) => {
      const feedUrl = String(src.url_or_handle || "");
      if (!feedUrl.startsWith("http")) return [];
      const res = await fetch(feedUrl, {
        headers: { "User-Agent": "BocaMeDesprolijaCurator/1.0" },
        signal: AbortSignal.timeout(4500),
      });
      if (!res.ok) return [];
      const xml = await res.text();
      return parseRssItems(xml, String(src.name || "Fuente Aprobada")).map((item) => ({
        item,
        platform: String(src.platform || "RSS"),
      }));
    })
  );

  const allCandidates = feedResults.flatMap((r) => (r.status === "fulfilled" ? r.value : []));

  for (const { item, platform } of allCandidates) {
    if (inserted >= MAX_NEW_PER_RUN) break;
    try {
      const { data: existing } = await supabaseAdmin
        .from("curated_items")
        .select("id")
        .eq("source_url", item.sourceUrl)
        .maybeSingle();

      if (existing) continue;

      const relevant = await isRelevantWithGemini(item.content);
      if (!relevant) continue;

      const { data: created } = await supabaseAdmin
        .from("curated_items")
        .insert({
          item_type: "news",
          body: item.content,
          author_or_source: item.authorOrSpeaker,
          platform,
          source_url: item.sourceUrl,
          status: "pending",
        })
        .select("id")
        .single();

      if (created?.id && telegramSent < 5) {
        await sendTelegramModerationAlert({
          id: created.id,
          source: item.authorOrSpeaker,
          content: item.content,
          sourceUrl: item.sourceUrl,
        });
        telegramSent++;
      }
      inserted++;
    } catch {
      // continuar con el siguiente ítem
    }
  }

  return NextResponse.json({
    ok: true,
    checkedAt: new Date().toISOString(),
    sourcesChecked: sources.length,
    inserted,
    telegramSent,
  });
}

// Prueba manual desde /admin
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      feedUrl?: string;
      sourceName?: string;
    };

    const feedUrl = body.feedUrl?.trim();
    const sourceName = body.sourceName?.trim() || "Fuente Aprobada";

    if (!feedUrl) {
      return NextResponse.json(
        { error: "Indicá una URL de RSS o feed de YouTube para curar." },
        { status: 400 }
      );
    }

    const res = await fetch(feedUrl, {
      headers: { "User-Agent": "BocaMeDesprolijaCurator/1.0" },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `No se pudo leer el feed (${res.status}).` },
        { status: 502 }
      );
    }

    const xml = await res.text();
    const items = parseRssItems(xml, sourceName);

    return NextResponse.json({
      count: items.length,
      items,
    });
  } catch {
    return NextResponse.json(
      { error: "Error de conexión al leer la fuente RSS/YouTube." },
      { status: 500 }
    );
  }
}
