import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export interface AnalyticsSummary {
  totalViews: number;
  dailyViews: Record<string, number>;
  devices: { mobile: number; desktop: number };
  countries: Record<string, number>;
  sources: Record<string, number>;
  events: {
    whatsappAudioShare: number;
    aiQuestions: number;
    supportClicks: number;
    pollVotes: number;
    audioPlays?: number;
    triviaPlays?: number;
  };
  updatedAt: string;
}

const DEFAULT_ANALYTICS: AnalyticsSummary = {
  totalViews: 0,
  dailyViews: {},
  devices: { mobile: 0, desktop: 0 },
  countries: {},
  sources: {},
  events: {
    whatsappAudioShare: 0,
    aiQuestions: 0,
    supportClicks: 0,
    pollVotes: 0,
    audioPlays: 0,
    triviaPlays: 0,
  },
  updatedAt: new Date().toISOString(),
};

function classifySource(referrer: string): string {
  const r = referrer.toLowerCase();
  if (!r) return "Directo / WhatsApp";
  if (r.includes("t.co") || r.includes("twitter.com") || r.includes("x.com")) return "X (Twitter)";
  if (r.includes("instagram.com") || r.includes("l.instagram")) return "Instagram";
  if (r.includes("google.")) return "Google";
  if (r.includes("youtube.com") || r.includes("youtu.be")) return "YouTube";
  return "Otro enlace";
}

export async function POST(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return NextResponse.json({ ok: false });
  }

  try {
    const body = (await req.json().catch(() => ({}))) as {
      type?: "pageview" | "whatsapp_audio" | "ai_question" | "support_click" | "poll_vote" | "audio_play" | "trivia_play";
      referrer?: string;
    };

    const supabaseAdmin = createClient(url, serviceKey);
    const { data: settings } = await supabaseAdmin
      .from("site_settings")
      .select("modules_config")
      .eq("id", 1)
      .maybeSingle();

    const mc =
      settings?.modules_config && typeof settings.modules_config === "object"
        ? (settings.modules_config as Record<string, unknown>)
        : {};

    const prev: AnalyticsSummary =
      mc.analyticsSummary && typeof mc.analyticsSummary === "object"
        ? {
            ...DEFAULT_ANALYTICS,
            ...(mc.analyticsSummary as Partial<AnalyticsSummary>),
            devices: {
              ...DEFAULT_ANALYTICS.devices,
              ...((mc.analyticsSummary as AnalyticsSummary).devices || {}),
            },
            events: {
              ...DEFAULT_ANALYTICS.events,
              ...((mc.analyticsSummary as AnalyticsSummary).events || {}),
            },
          }
        : { ...DEFAULT_ANALYTICS };

    const kind = body.type || "pageview";
    if (kind === "pageview") {
      const todayKey = new Date().toISOString().slice(0, 10);
      const ua = req.headers.get("user-agent") || "";
      const isMobile = /android|iphone|ipad|ipod|mobile/i.test(ua);
      const country = req.headers.get("x-vercel-ip-country") || "AR/Local";
      const source = classifySource(body.referrer || "");

      prev.totalViews += 1;
      prev.dailyViews = {
        ...prev.dailyViews,
        [todayKey]: (prev.dailyViews[todayKey] || 0) + 1,
      };
      // Conservar últimos 30 días
      const keys = Object.keys(prev.dailyViews).sort().slice(-30);
      const trimmedDaily: Record<string, number> = {};
      for (const k of keys) trimmedDaily[k] = prev.dailyViews[k];
      prev.dailyViews = trimmedDaily;

      if (isMobile) prev.devices.mobile += 1;
      else prev.devices.desktop += 1;

      prev.countries = {
        ...prev.countries,
        [country]: (prev.countries[country] || 0) + 1,
      };
      prev.sources = {
        ...prev.sources,
        [source]: (prev.sources[source] || 0) + 1,
      };
    } else if (kind === "whatsapp_audio") {
      prev.events.whatsappAudioShare += 1;
    } else if (kind === "ai_question") {
      prev.events.aiQuestions += 1;
    } else if (kind === "support_click") {
      prev.events.supportClicks += 1;
    } else if (kind === "poll_vote") {
      prev.events.pollVotes += 1;
    } else if (kind === "audio_play") {
      prev.events.audioPlays = (prev.events.audioPlays || 0) + 1;
    } else if (kind === "trivia_play") {
      prev.events.triviaPlays = (prev.events.triviaPlays || 0) + 1;
    }

    prev.updatedAt = new Date().toISOString();

    await supabaseAdmin.from("site_settings").upsert({
      id: 1,
      modules_config: { ...mc, analyticsSummary: prev },
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
