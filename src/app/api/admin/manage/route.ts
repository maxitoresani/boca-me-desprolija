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
        | "score_prode_match"
        | "list_users_and_payments"
        | "toggle_user_subscriber"
        | "sync_mercadopago_payments";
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

    if (body.action === "list_users_and_payments") {
      const [{ data: profiles }, { data: settings }] = await Promise.all([
        supabaseAdmin
          .from("profiles")
          .select("id, email, full_name, is_subscriber, subscription_expires_at, created_at")
          .order("created_at", { ascending: false })
          .limit(100),
        supabaseAdmin.from("site_settings").select("modules_config").eq("id", 1).maybeSingle(),
      ]);

      const mc =
        settings?.modules_config && typeof settings.modules_config === "object"
          ? (settings.modules_config as Record<string, unknown>)
          : {};

      const mpPayments = Array.isArray(mc.mpPayments) ? mc.mpPayments : [];
      const vipEmails = Array.isArray(mc.vipEmails) ? mc.vipEmails : [];

      return NextResponse.json({
        ok: true,
        users: profiles ?? [],
        mpPayments,
        vipEmails,
        hasMpToken: Boolean(process.env.MERCADOPAGO_ACCESS_TOKEN),
      });
    }

    if (body.action === "toggle_user_subscriber") {
      const { userId, email, enable } = body.payload as {
        userId?: string;
        email?: string;
        enable: boolean;
      };
      const cleanEmail = (email || "").trim().toLowerCase();

      if (userId) {
        const nextYear = new Date();
        nextYear.setFullYear(nextYear.getFullYear() + 1);
        await supabaseAdmin
          .from("profiles")
          .update({
            is_subscriber: enable,
            subscription_expires_at: enable ? nextYear.toISOString() : null,
          })
          .eq("id", userId);
      }

      if (cleanEmail) {
        const { data: settings } = await supabaseAdmin
          .from("site_settings")
          .select("modules_config")
          .eq("id", 1)
          .maybeSingle();
        const mc =
          settings?.modules_config && typeof settings.modules_config === "object"
            ? (settings.modules_config as Record<string, unknown>)
            : {};
        const prevVip = Array.isArray(mc.vipEmails) ? (mc.vipEmails as string[]) : [];
        const updatedVip = enable
          ? Array.from(new Set([...prevVip, cleanEmail]))
          : prevVip.filter((e) => e.toLowerCase() !== cleanEmail);
        await supabaseAdmin.from("site_settings").upsert({
          id: 1,
          modules_config: { ...mc, vipEmails: updatedVip },
          updated_at: new Date().toISOString(),
        });
      }

      return NextResponse.json({ ok: true });
    }

    if (body.action === "sync_mercadopago_payments") {
      const mpToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
      if (!mpToken) {
        return NextResponse.json(
          {
            error:
              "Falta configurar MERCADOPAGO_ACCESS_TOKEN en Vercel para consultar tus cobros automáticamente.",
          },
          { status: 400 }
        );
      }

      const mpRes = await fetch(
        "https://api.mercadopago.com/v1/payments/search?sort=date_created&criteria=desc&limit=25",
        { headers: { Authorization: `Bearer ${mpToken}` } }
      );
      if (!mpRes.ok) {
        return NextResponse.json(
          { error: `Mercado Pago respondió HTTP ${mpRes.status}.` },
          { status: 502 }
        );
      }

      const mpData = (await mpRes.json()) as {
        results?: Array<{
          id?: number | string;
          status?: string;
          transaction_amount?: number;
          description?: string;
          date_approved?: string;
          date_created?: string;
          payer?: { email?: string; first_name?: string; last_name?: string };
          metadata?: {
            payment_type?: string;
            unlocks_subscriber?: boolean;
            user_email?: string;
          };
        }>;
      };

      const { data: settings } = await supabaseAdmin
        .from("site_settings")
        .select("modules_config")
        .eq("id", 1)
        .maybeSingle();
      const mc =
        settings?.modules_config && typeof settings.modules_config === "object"
          ? (settings.modules_config as Record<string, unknown>)
          : {};

      const prevPayments = Array.isArray(mc.mpPayments)
        ? (mc.mpPayments as Array<Record<string, unknown>>)
        : [];
      let updatedVip = Array.isArray(mc.vipEmails) ? [...(mc.vipEmails as string[])] : [];

      const incoming = (mpData.results ?? [])
        .filter((p) => p.status === "approved")
        .map((p) => {
          const amount = Number(p.transaction_amount ?? 0);
          const email = (p.metadata?.user_email || p.payer?.email || "")
            .trim()
            .toLowerCase();
          const shouldUnlock =
            Boolean(p.metadata?.unlocks_subscriber) || amount >= 18000;
          if (shouldUnlock && email && !updatedVip.includes(email)) {
            updatedVip.push(email);
          }
          return {
            id: String(p.id),
            email: email || "Sin correo informado",
            payerName:
              [p.payer?.first_name, p.payer?.last_name]
                .filter(Boolean)
                .join(" ")
                .trim() ||
              email ||
              "Pagador Mercado Pago",
            amount,
            type:
              p.metadata?.payment_type ||
              (amount >= 18000 ? "subscription" : "donation"),
            description: p.description || "",
            status: p.status || "approved",
            createdAt: p.date_approved || p.date_created || new Date().toISOString(),
          };
        });

      const merged = [
        ...incoming,
        ...prevPayments.filter((old) => !incoming.some((n) => n.id === String(old.id))),
      ].slice(0, 100);

      await supabaseAdmin.from("site_settings").upsert({
        id: 1,
        modules_config: { ...mc, mpPayments: merged, vipEmails: updatedVip },
        updated_at: new Date().toISOString(),
      });

      const nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      for (const item of incoming) {
        if ((item.type === "subscription" || item.amount >= 18000) && item.email.includes("@")) {
          await supabaseAdmin
            .from("profiles")
            .update({
              is_subscriber: true,
              subscription_expires_at: nextYear.toISOString(),
            })
            .eq("email", item.email);
        }
      }

      return NextResponse.json({
        ok: true,
        mpPayments: merged,
        vipEmails: updatedVip,
        syncedCount: incoming.length,
      });
    }

    return NextResponse.json({ error: "Acción inválida" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Error en el servidor" }, { status: 500 });
  }
}
