import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { PALMARES_LIST, TOP_SCORERS } from "@/data/statsData";
import { sendTelegramFixtureAlert } from "@/lib/telegram";

const OFFICIAL_CLUB_URLS = [
  "https://www.bocajuniors.com.ar/titulos",
  "https://www.bocajuniors.com.ar/historias",
  "https://www.bocajuniors.com.ar/",
];

const ESPN_FIXTURE_URLS = [
  "https://site.api.espn.com/apis/site/v2/sports/soccer/arg.1/teams/5/schedule?fixture=true",
  "https://site.api.espn.com/apis/site/v2/sports/soccer/conmebol.libertadores/teams/5/schedule?fixture=true",
  "https://site.api.espn.com/apis/site/v2/sports/soccer/arg.copa/teams/5/schedule?fixture=true",
];

interface DetectedFixture {
  proposalKey: string;
  rival: string;
  competition: string;
  stadium: string;
  isoDate: string;
  sourceName: string;
}

async function detectNextMatchFromEspn(): Promise<DetectedFixture | null> {
  const now = Date.now();
  const candidates: Array<DetectedFixture & { ts: number }> = [];

  for (const url of ESPN_FIXTURE_URLS) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) continue;
      const data = (await res.json()) as {
        events?: Array<{
          id?: string;
          date?: string;
          season?: { displayName?: string };
          competitions?: Array<{
            venue?: { fullName?: string };
            status?: { type?: { state?: string } };
            competitors?: Array<{ team?: { id?: string; displayName?: string } }>;
          }>;
        }>;
      };

      for (const ev of data.events ?? []) {
        if (!ev.date) continue;
        const ts = new Date(ev.date).getTime();
        if (!Number.isFinite(ts) || ts <= now) continue;
        const comp = ev.competitions?.[0];
        if (comp?.status?.type?.state && comp.status.type.state !== "pre") continue;

        const rivalTeam = comp?.competitors?.find((c) => c.team?.id !== "5")?.team?.displayName;
        if (!rivalTeam) continue;

        candidates.push({
          proposalKey: `espn-${ev.id || ts}`,
          rival: rivalTeam,
          competition: ev.season?.displayName || "Liga Profesional / AFA",
          stadium: comp?.venue?.fullName || "A confirmar",
          isoDate: ev.date,
          sourceName: "ESPN",
          ts,
        });
      }
    } catch {
      // continuar con la siguiente competencia
    }
  }

  candidates.sort((a, b) => a.ts - b.ts);
  if (!candidates.length) return null;
  const { ts: _ts, ...best } = candidates[0];
  return best;
}

export async function GET() {
  const localTitlesCount = PALMARES_LIST.reduce((sum, item) => sum + item.count, 0);

  let officialSynced = false;
  let pageTitle = "Club Atlético Boca Juniors";
  let officialStarsCount: number | null = null;
  try {
    const res = await fetch(OFFICIAL_CLUB_URLS[0], {
      headers: {
        "User-Agent": "BocaMeDesprolijaOfficialSync/1.0",
        Accept: "text/html",
      },
      signal: AbortSignal.timeout(7000),
    });
    if (res.ok) {
      officialSynced = true;
      const html = await res.text();
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (titleMatch) pageTitle = titleMatch[1].trim();
      const starsMatch = html.match(/(\d{2,3})\s*estrellas/i);
      if (starsMatch) officialStarsCount = Number(starsMatch[1]);
    }
  } catch {
    // sitio oficial no respondió; seguimos con ESPN para el fixture
  }

  const detectedFixture = await detectNextMatchFromEspn();
  let fixtureProposed = false;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (detectedFixture && supabaseUrl && serviceKey) {
    try {
      const supabaseAdmin = createClient(supabaseUrl, serviceKey);
      const { data: settings } = await supabaseAdmin
        .from("site_settings")
        .select("modules_config")
        .eq("id", 1)
        .maybeSingle();

      const mc =
        settings?.modules_config && typeof settings.modules_config === "object"
          ? (settings.modules_config as Record<string, unknown>)
          : {};

      const currentMatch = mc.nextMatch as { rival?: string; isoDate?: string } | undefined;
      const alreadyLoaded =
        currentMatch?.rival === detectedFixture.rival &&
        currentMatch?.isoDate === detectedFixture.isoDate;
      const alreadyProposed = mc.lastProposedMatchKey === detectedFixture.proposalKey;

      if (!alreadyLoaded && !alreadyProposed) {
        await supabaseAdmin.from("site_settings").upsert({
          id: 1,
          modules_config: {
            ...mc,
            lastProposedMatchKey: detectedFixture.proposalKey,
            pendingNextMatch: {
              confirmed: true,
              rival: detectedFixture.rival,
              competition: detectedFixture.competition,
              stadium: detectedFixture.stadium,
              isoDate: detectedFixture.isoDate,
            },
          },
          updated_at: new Date().toISOString(),
        });

        await sendTelegramFixtureAlert(detectedFixture);
        fixtureProposed = true;
      }
    } catch {
      // ignore db/telegram error
    }
  }

  return NextResponse.json({
    synced: officialSynced,
    primarySource: "https://www.bocajuniors.com.ar/titulos",
    fixtureFallbackSource: "ESPN API (arg.1, Libertadores, Copa Argentina)",
    checkedUrls: OFFICIAL_CLUB_URLS,
    checkedAt: new Date().toISOString(),
    pageTitle,
    localTitlesCount,
    officialStarsCount,
    topScorer: TOP_SCORERS[0],
    detectedFixture,
    fixtureProposed,
  });
}
