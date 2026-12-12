import { NextRequest, NextResponse } from "next/server";

interface ExtractedQuote {
  id: string;
  kind: "Noticia" | "Cita X/IG";
  authorOrSpeaker: string;
  content: string;
  sourceUrl: string;
  status: "pending";
}

function stripHtml(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRssItems(xml: string, sourceName: string): ExtractedQuote[] {
  const items: ExtractedQuote[] = [];
  const itemMatches = xml.match(/<(item|entry)[\s\S]*?<\/\1>/gi) ?? [];

  for (const raw of itemMatches.slice(0, 4)) {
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
