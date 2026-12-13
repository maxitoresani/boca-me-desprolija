import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { FIXTURE_MATCHES } from "@/data/clubData";
import {
  CommunityPoll,
  CommunityRankings,
  DEFAULT_POLL,
  DEFAULT_RANKINGS,
  ProdeMatch,
} from "@/lib/communityTypes";

async function isAuthorizedSubscriber(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabaseAdmin: any,
  mc: Record<string, unknown>,
  authHeader: string | null,
  vipFlag?: boolean
): Promise<{ ok: boolean; email?: string }> {
  if (vipFlag) return { ok: true };
  if (!authHeader?.startsWith("Bearer ")) return { ok: false };
  const token = authHeader.slice(7).trim();
  const { data } = await supabaseAdmin.auth.getUser(token);
  const email = data.user?.email?.toLowerCase();
  if (!email) return { ok: false };

  const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "maxitoresani@gmail.com").toLowerCase();
  if (email === adminEmail) return { ok: true, email };

  const vipEmails = Array.isArray(mc.vipEmails)
    ? (mc.vipEmails as string[]).map((e) => e.toLowerCase().trim())
    : [];
  if (vipEmails.includes(email)) return { ok: true, email };

  const { data: profile } = await supabaseAdmin
    .from("profiles")
    .select("is_subscriber, manual_override")
    .eq("email", email)
    .maybeSingle();

  const row = profile as { is_subscriber?: boolean; manual_override?: boolean } | null;
  if (row?.is_subscriber || row?.manual_override) return { ok: true, email };
  return { ok: false, email };
}

export async function POST(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return NextResponse.json({ error: "Supabase no configurado" }, { status: 500 });
  }

  const supabaseAdmin = createClient(url, serviceKey);

  try {
    const body = (await req.json()) as {
      action: "vote_poll" | "vote_ranking" | "submit_prode";
      pollId?: string;
      optionId?: string;
      kind?: "idols" | "dts";
      voterId?: string;
      matchId?: string;
      displayName?: string;
      bocaGoals?: number;
      rivalGoals?: number;
      hasLocalVip?: boolean;
    };

    const voterId = (body.voterId || "").trim().slice(0, 80);
    if (!voterId) {
      return NextResponse.json({ error: "Falta identificador de voto" }, { status: 400 });
    }

    const { data: settings } = await supabaseAdmin
      .from("site_settings")
      .select("modules_config")
      .eq("id", 1)
      .maybeSingle();

    const mc =
      settings?.modules_config && typeof settings.modules_config === "object"
        ? (settings.modules_config as Record<string, unknown>)
        : {};

    const authHeader = req.headers.get("authorization");

    if (body.action === "vote_poll") {
      const polls: CommunityPoll[] = Array.isArray(mc.communityPolls) && mc.communityPolls.length > 0
        ? (mc.communityPolls as CommunityPoll[])
        : [DEFAULT_POLL];

      const idx = polls.findIndex((p) => p.id === body.pollId);
      if (idx === -1) return NextResponse.json({ error: "Encuesta no encontrada" }, { status: 404 });

      const poll = polls[idx];
      if (poll.closed) {
        return NextResponse.json({ error: "Esta encuesta ya cerró" }, { status: 400 });
      }
      if (poll.subscribersOnly) {
        const sub = await isAuthorizedSubscriber(supabaseAdmin, mc, authHeader, body.hasLocalVip);
        if (!sub.ok) {
          return NextResponse.json(
            { error: "Encuesta exclusiva para suscriptores y cercanos." },
            { status: 403 }
          );
        }
      }
      if (poll.voterIds.includes(voterId)) {
        return NextResponse.json({ error: "Ya votaste en esta encuesta" }, { status: 409 });
      }

      const updatedPoll: CommunityPoll = {
        ...poll,
        voterIds: [...poll.voterIds, voterId],
        options: poll.options.map((o) =>
          o.id === body.optionId ? { ...o, votes: o.votes + 1 } : o
        ),
      };
      const updatedPolls = [...polls];
      updatedPolls[idx] = updatedPoll;

      await supabaseAdmin.from("site_settings").upsert({
        id: 1,
        modules_config: { ...mc, communityPolls: updatedPolls },
        updated_at: new Date().toISOString(),
      });

      return NextResponse.json({ ok: true, polls: updatedPolls });
    }

    if (body.action === "vote_ranking") {
      const rankings: CommunityRankings =
        mc.communityRankings && typeof mc.communityRankings === "object"
          ? (mc.communityRankings as CommunityRankings)
          : DEFAULT_RANKINGS;

      const isIdols = body.kind === "idols";
      const voters = isIdols ? rankings.idolVoterIds : rankings.dtVoterIds;
      if (voters.includes(voterId)) {
        return NextResponse.json({ error: "Ya votaste en este ranking" }, { status: 409 });
      }

      const updatedRankings: CommunityRankings = isIdols
        ? {
            ...rankings,
            idolVoterIds: [...rankings.idolVoterIds, voterId],
            idols: rankings.idols.map((r) =>
              r.id === body.optionId ? { ...r, votes: r.votes + 1 } : r
            ),
          }
        : {
            ...rankings,
            dtVoterIds: [...rankings.dtVoterIds, voterId],
            dts: rankings.dts.map((r) =>
              r.id === body.optionId ? { ...r, votes: r.votes + 1 } : r
            ),
          };

      await supabaseAdmin.from("site_settings").upsert({
        id: 1,
        modules_config: { ...mc, communityRankings: updatedRankings },
        updated_at: new Date().toISOString(),
      });

      return NextResponse.json({ ok: true, rankings: updatedRankings });
    }

    if (body.action === "submit_prode") {
      const sub = await isAuthorizedSubscriber(supabaseAdmin, mc, authHeader, body.hasLocalVip);
      if (!sub.ok) {
        return NextResponse.json(
          { error: "El Prode Xeneize es exclusivo para suscriptores." },
          { status: 403 }
        );
      }

      const matches: ProdeMatch[] = Array.isArray(mc.prodeMatches)
        ? (mc.prodeMatches as ProdeMatch[])
        : [];
      let mIdx = matches.findIndex((m) => m.id === body.matchId);
      if (mIdx === -1 && body.matchId) {
        const fixtureMatch = FIXTURE_MATCHES.find(
          (f) => f.id === body.matchId && f.status === "upcoming"
        );
        const nextMatch = mc.nextMatch as
          | { confirmed?: boolean; rival?: string; competition?: string; isoDate?: string }
          | undefined;

        if (fixtureMatch) {
          matches.unshift({
            id: fixtureMatch.id,
            rival:
              fixtureMatch.awayTeam === "Boca Juniors"
                ? fixtureMatch.homeTeam
                : fixtureMatch.awayTeam,
            competition: fixtureMatch.competition,
            isoDate: "",
            status: "open",
            predictions: [],
          });
          mIdx = 0;
        } else if (nextMatch?.confirmed && nextMatch.rival) {
          matches.unshift({
            id: body.matchId,
            rival: nextMatch.rival,
            competition: nextMatch.competition || "Liga Profesional",
            isoDate: nextMatch.isoDate || "",
            status: "open",
            predictions: [],
          });
          mIdx = 0;
        }
      }
      if (mIdx === -1) {
        return NextResponse.json({ error: "Partido de Prode no encontrado" }, { status: 404 });
      }

      const match = matches[mIdx];
      if (match.status !== "open") {
        return NextResponse.json({ error: "El Prode para este partido está cerrado" }, { status: 400 });
      }
      const kickoffMs = match.isoDate ? new Date(match.isoDate).getTime() : 0;
      if (kickoffMs && Date.now() >= kickoffMs - 15 * 60 * 1000) {
        return NextResponse.json(
          { error: "Cerró la recepción de pronósticos (15 min antes del inicio)" },
          { status: 400 }
        );
      }

      const bocaGoals = Math.max(0, Math.min(20, Number(body.bocaGoals ?? 0)));
      const rivalGoals = Math.max(0, Math.min(20, Number(body.rivalGoals ?? 0)));
      const userId = sub.email || voterId;
      const displayName =
        (body.displayName || "").trim().slice(0, 32) ||
        (sub.email ? sub.email.split("@")[0] : "Hincha VIP");

      const existingIdx = match.predictions.findIndex((p) => p.userId === userId);
      const nextPred = {
        userId,
        displayName,
        bocaGoals,
        rivalGoals,
        updatedAt: new Date().toISOString(),
      };
      const nextPredictions = [...match.predictions];
      if (existingIdx >= 0) {
        nextPredictions[existingIdx] = nextPred;
      } else {
        nextPredictions.push(nextPred);
      }

      const updatedMatches = [...matches];
      updatedMatches[mIdx] = { ...match, predictions: nextPredictions };

      await supabaseAdmin.from("site_settings").upsert({
        id: 1,
        modules_config: { ...mc, prodeMatches: updatedMatches },
        updated_at: new Date().toISOString(),
      });

      return NextResponse.json({ ok: true, prodeMatches: updatedMatches });
    }

    return NextResponse.json({ error: "Acción desconocida" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Error procesando acción comunitaria" }, { status: 500 });
  }
}
