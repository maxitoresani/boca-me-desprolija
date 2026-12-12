import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { CommunityPoll, computeProdePoints, DEFAULT_POLL, ProdeMatch } from "@/lib/communityTypes";

async function verifyAdminRequest(req: NextRequest): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "").toLowerCase();

  if (!url || !anonKey || !adminEmail) return false;

  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token) return false;

  const supabase = createClient(url, anonKey);
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user?.email) return false;

  return data.user.email.toLowerCase() === adminEmail;
}

export async function POST(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return NextResponse.json({ error: "Supabase no configurado" }, { status: 500 });
  }

  const isAuthorized = await verifyAdminRequest(req);
  if (!isAuthorized) {
    return NextResponse.json(
      { error: "No autorizado. Iniciá sesión con Google como administrador." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      action:
        | "save_settings"
        | "add_source"
        | "toggle_source"
        | "delete_source"
        | "add_curated"
        | "update_curated_status"
        | "create_poll"
        | "close_poll"
        | "create_prode_match"
        | "score_prode_match";
      payload: Record<string, unknown>;
    };

    const supabaseAdmin = createClient(url, serviceKey);

    if (body.action === "save_settings") {
      let payload = { ...body.payload };
      if (payload.modules_config && typeof payload.modules_config === "object") {
        const { data: current } = await supabaseAdmin
          .from("site_settings")
          .select("modules_config")
          .eq("id", 1)
          .maybeSingle();
        const existingModules =
          current?.modules_config && typeof current.modules_config === "object"
            ? (current.modules_config as Record<string, unknown>)
            : {};
        payload = {
          ...payload,
          modules_config: {
            ...existingModules,
            ...(payload.modules_config as Record<string, unknown>),
          },
        };
      }
      const { error } = await supabaseAdmin.from("site_settings").upsert({
        id: 1,
        ...payload,
        updated_at: new Date().toISOString(),
      });
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    if (body.action === "add_source") {
      const { data, error } = await supabaseAdmin
        .from("approved_sources")
        .insert(body.payload)
        .select()
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true, data });
    }

    if (body.action === "toggle_source") {
      const { id, is_active } = body.payload as { id: string; is_active: boolean };
      const { error } = await supabaseAdmin
        .from("approved_sources")
        .update({ is_active })
        .eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    if (body.action === "delete_source") {
      const { id } = body.payload as { id: string };
      const { error } = await supabaseAdmin.from("approved_sources").delete().eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    if (body.action === "add_curated") {
      const { data, error } = await supabaseAdmin
        .from("curated_items")
        .insert(body.payload)
        .select()
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true, data });
    }

    if (body.action === "update_curated_status") {
      const { id, status } = body.payload as { id: string; status: string };
      const { error } = await supabaseAdmin
        .from("curated_items")
        .update({ status })
        .eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    if (
      body.action === "create_poll" ||
      body.action === "close_poll" ||
      body.action === "create_prode_match" ||
      body.action === "score_prode_match"
    ) {
      const { data: current } = await supabaseAdmin
        .from("site_settings")
        .select("modules_config")
        .eq("id", 1)
        .maybeSingle();
      const mc =
        current?.modules_config && typeof current.modules_config === "object"
          ? (current.modules_config as Record<string, unknown>)
          : {};

      if (body.action === "create_poll") {
        const { question, options, subscribersOnly } = body.payload as {
          question: string;
          options: string[];
          subscribersOnly?: boolean;
        };
        const existingPolls: CommunityPoll[] = Array.isArray(mc.communityPolls)
          ? (mc.communityPolls as CommunityPoll[])
          : [DEFAULT_POLL];
        const newPoll: CommunityPoll = {
          id: `poll-${Date.now()}`,
          question: question.trim(),
          subscribersOnly: Boolean(subscribersOnly),
          closed: false,
          createdAt: new Date().toISOString(),
          options: options
            .map((o) => o.trim())
            .filter(Boolean)
            .map((label, i) => ({ id: `opt-${Date.now()}-${i}`, label, votes: 0 })),
          voterIds: [],
        };
        const updatedPolls = [newPoll, ...existingPolls];
        await supabaseAdmin.from("site_settings").upsert({
          id: 1,
          modules_config: { ...mc, communityPolls: updatedPolls },
          updated_at: new Date().toISOString(),
        });
        return NextResponse.json({ ok: true, polls: updatedPolls });
      }

      if (body.action === "close_poll") {
        const { pollId } = body.payload as { pollId: string };
        const existingPolls: CommunityPoll[] = Array.isArray(mc.communityPolls)
          ? (mc.communityPolls as CommunityPoll[])
          : [DEFAULT_POLL];
        const updatedPolls = existingPolls.map((p) =>
          p.id === pollId ? { ...p, closed: true } : p
        );
        await supabaseAdmin.from("site_settings").upsert({
          id: 1,
          modules_config: { ...mc, communityPolls: updatedPolls },
          updated_at: new Date().toISOString(),
        });
        const closed = updatedPolls.find((p) => p.id === pollId);
        const token = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
        if (closed && token && chatId) {
          const total = closed.options.reduce((s, o) => s + o.votes, 0);
          const lines = closed.options
            .map((o) => `• ${o.label}: ${o.votes} votos (${Math.round((o.votes / Math.max(total, 1)) * 100)}%)`)
            .join("\n");
          await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text: `📊 Encuesta cerrada: ${closed.question}\nTotal: ${total} votos\n\n${lines}`,
            }),
          }).catch(() => {});
        }
        return NextResponse.json({ ok: true, polls: updatedPolls });
      }

      if (body.action === "create_prode_match") {
        const { rival, competition, isoDate } = body.payload as {
          rival: string;
          competition: string;
          isoDate: string;
        };
        const existingMatches: ProdeMatch[] = Array.isArray(mc.prodeMatches)
          ? (mc.prodeMatches as ProdeMatch[])
          : [];
        const newMatch: ProdeMatch = {
          id: `prode-${Date.now()}`,
          rival: rival.trim(),
          competition: competition.trim() || "Liga Profesional",
          isoDate,
          status: "open",
          predictions: [],
        };
        const updatedMatches = [newMatch, ...existingMatches];
        await supabaseAdmin.from("site_settings").upsert({
          id: 1,
          modules_config: { ...mc, prodeMatches: updatedMatches },
          updated_at: new Date().toISOString(),
        });
        return NextResponse.json({ ok: true, prodeMatches: updatedMatches });
      }

      if (body.action === "score_prode_match") {
        const { matchId, realBocaGoals, realRivalGoals } = body.payload as {
          matchId: string;
          realBocaGoals: number;
          realRivalGoals: number;
        };
        const existingMatches: ProdeMatch[] = Array.isArray(mc.prodeMatches)
          ? (mc.prodeMatches as ProdeMatch[])
          : [];
        const updatedMatches = existingMatches.map((m) =>
          m.id !== matchId
            ? m
            : {
                ...m,
                status: "scored" as const,
                realBocaGoals,
                realRivalGoals,
                predictions: m.predictions.map((p) => ({
                  ...p,
                  points: computeProdePoints(
                    p.bocaGoals,
                    p.rivalGoals,
                    realBocaGoals,
                    realRivalGoals
                  ),
                })),
              }
        );
        await supabaseAdmin.from("site_settings").upsert({
          id: 1,
          modules_config: { ...mc, prodeMatches: updatedMatches },
          updated_at: new Date().toISOString(),
        });
        return NextResponse.json({ ok: true, prodeMatches: updatedMatches });
      }
    }

    return NextResponse.json({ error: "Acción inválida" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Error en el servidor" }, { status: 500 });
  }
}
