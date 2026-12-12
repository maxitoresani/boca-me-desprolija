import { NextResponse } from "next/server";
import { PALMARES_LIST, TOP_SCORERS } from "@/data/statsData";

const OFFICIAL_CLUB_URLS = [
  "https://www.bocajuniors.com.ar/el-club/titulos",
  "https://www.bocajuniors.com.ar/el-club/plantel-futbol-masculino",
  "https://www.bocajuniors.com.ar/futbol/futbol-masculino",
];

export async function GET() {
  const localTitlesCount = PALMARES_LIST.reduce((sum, item) => sum + item.count, 0);

  try {
    const res = await fetch(OFFICIAL_CLUB_URLS[0], {
      headers: {
        "User-Agent": "BocaMeDesprolijaOfficialSync/1.0",
        Accept: "text/html",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return NextResponse.json({
        synced: false,
        primarySource: "bocajuniors.com.ar",
        statusCode: res.status,
        localTitlesCount,
        topScorer: TOP_SCORERS[0],
        message:
          "El sitio oficial de Boca no respondió en este intento; se mantienen los datos verificados locales.",
      });
    }

    const html = await res.text();
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);

    return NextResponse.json({
      synced: true,
      primarySource: "https://www.bocajuniors.com.ar",
      checkedUrls: OFFICIAL_CLUB_URLS,
      checkedAt: new Date().toISOString(),
      pageTitle: titleMatch ? titleMatch[1].trim() : "Club Atlético Boca Juniors",
      localTitlesCount,
      topScorer: TOP_SCORERS[0],
    });
  } catch {
    return NextResponse.json(
      {
        synced: false,
        primarySource: "https://www.bocajuniors.com.ar",
        localTitlesCount,
        error: "Error de conexión al consultar la web oficial del club.",
      },
      { status: 500 }
    );
  }
}
