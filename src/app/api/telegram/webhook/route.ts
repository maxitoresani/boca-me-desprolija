import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

async function sendTelegramMessage(
  token: string,
  chatId: string | number,
  text: string,
  replyMarkup?: Record<string, unknown>
) {
  // Usar texto plano para evitar errores 400 de Markdown cuando hay URLs con "_" o caracteres especiales
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      ...(replyMarkup ? { reply_markup: replyMarkup } : {}),
    }),
  });
  return res.status;
}

function detectPlatform(url: string): "X" | "Instagram" | "YouTube" | "Sitio Oficial" {
  const lower = url.toLowerCase();
  if (lower.includes("x.com") || lower.includes("twitter.com")) return "X";
  if (lower.includes("instagram.com")) return "Instagram";
  if (lower.includes("youtube.com") || lower.includes("youtu.be")) return "YouTube";
  return "Sitio Oficial";
}

function extractSocialHandle(url: string, platform: string): string | null {
  try {
    const parsed = new URL(url);
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (platform === "X" && segments[0] && !["i", "search", "explore", "home"].includes(segments[0])) {
      return `@${segments[0].replace(/^@/, "")}`;
    }
    if (platform === "Instagram" && segments[0] && !["p", "reel", "reels", "stories", "explore"].includes(segments[0])) {
      return `@${segments[0].replace(/^@/, "")}`;
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchXPostDetails(
  url: string
): Promise<{ authorName?: string; text?: string } | null> {
  try {
    // 1. Endpoint oficial gratuito oEmbed de X/Twitter
    const oembedUrl = `https://publish.twitter.com/oembed?url=${encodeURIComponent(
      url.replace("x.com/", "twitter.com/")
    )}&omit_script=true`;
    const res = await fetch(oembedUrl, { signal: AbortSignal.timeout(4500) });
    if (res.ok) {
      const data = (await res.json()) as { author_name?: string; html?: string };
      const pMatch = data.html?.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      const cleanText = pMatch
        ? pMatch[1]
            .replace(/<a[^>]*>([\s\S]*?)<\/a>/gi, "$1")
            .replace(/<[^>]+>/g, " ")
            .replace(/&amp;/g, "&")
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/\s+/g, " ")
            .trim()
        : undefined;
      if (data.author_name || cleanText) {
        return { authorName: data.author_name, text: cleanText };
      }
    }
  } catch {
    // intentar fallback
  }

  try {
    // 2. Fallback público fxtwitter
    const parsed = new URL(url);
    const apiUrl = `https://api.fxtwitter.com${parsed.pathname}`;
    const res = await fetch(apiUrl, { signal: AbortSignal.timeout(4500) });
    if (res.ok) {
      const data = (await res.json()) as {
        tweet?: { text?: string; author?: { name?: string } };
      };
      if (data.tweet?.text || data.tweet?.author?.name) {
        return {
          authorName: data.tweet.author?.name,
          text: data.tweet.text,
        };
      }
    }
  } catch {
    // ignore
  }

  return null;
}

async function fetchPageTitle(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "BocaMeDesprolijaBot/1.0" },
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return "";
    const html = await res.text();
    const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    return match ? match[1].replace(/\s+/g, " ").trim().slice(0, 160) : "";
  } catch {
    return "";
  }
}

export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!token || !supabaseUrl || !serviceKey) {
    return NextResponse.json({
      ok: true,
      missingEnv: {
        token: !token,
        supabaseUrl: !supabaseUrl,
        serviceKey: !serviceKey,
      },
    });
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceKey);

  try {
    const update = (await req.json()) as {
      callback_query?: {
        id: string;
        from?: { id?: number };
        data?: string;
      };
      message?: {
        chat?: { id?: number };
        from?: { id?: number };
        text?: string;
        caption?: string;
      };
    };

    // 1. Manejo de botones inline (Aprobar / Rechazar / Cambiar tipo / Modo Web)
    if (update.callback_query?.data) {
      const cq = update.callback_query;
      const senderId = String(cq.from?.id || "");
      if (adminChatId && senderId !== adminChatId) {
        return NextResponse.json({ ok: true });
      }

      const [action, arg] = (cq.data || "").split(":");
      let feedback = "Listo.";

      if ((action === "approve" || action === "approve_quote" || action === "approve_news") && arg) {
        const updatePayload: Record<string, string> = { status: "approved" };
        if (action === "approve_quote") updatePayload.item_type = "quote";
        if (action === "approve_news") updatePayload.item_type = "news";

        await supabaseAdmin.from("curated_items").update(updatePayload).eq("id", arg);
        feedback =
          action === "approve_quote"
            ? "✅ Publicado en Panel de Citas"
            : "✅ Publicado en Noticias";
      } else if (action === "reject" && arg) {
        await supabaseAdmin.from("curated_items").update({ status: "rejected" }).eq("id", arg);
        feedback = "❌ Descartado.";
      } else if (action === "mode" && (arg === "public" || arg === "coming_soon")) {
        const isComingSoon = arg === "coming_soon";
        const { data: current } = await supabaseAdmin
          .from("site_settings")
          .select("modules_config")
          .eq("id", 1)
          .maybeSingle();
        const existingModules =
          current?.modules_config && typeof current.modules_config === "object"
            ? (current.modules_config as Record<string, unknown>)
            : {};
        await supabaseAdmin.from("site_settings").upsert({
          id: 1,
          modules_config: { ...existingModules, comingSoonMode: isComingSoon },
          updated_at: new Date().toISOString(),
        });
        feedback = isComingSoon ? "🔒 Modo Próximamente activado" : "🚀 Web Pública activada";
      } else if (action === "fixture_ok") {
        const { data: current } = await supabaseAdmin
          .from("site_settings")
          .select("modules_config")
          .eq("id", 1)
          .maybeSingle();
        const existingModules =
          current?.modules_config && typeof current.modules_config === "object"
            ? (current.modules_config as Record<string, unknown>)
            : {};
        if (existingModules.pendingNextMatch) {
          const { pendingNextMatch, ...rest } = existingModules;
          await supabaseAdmin.from("site_settings").upsert({
            id: 1,
            modules_config: { ...rest, nextMatch: pendingNextMatch },
            updated_at: new Date().toISOString(),
          });
          feedback = "✅ Próximo partido cargado en el fixture y la cuenta regresiva.";
        } else {
          feedback = "⚠️ No encontré un partido pendiente para cargar.";
        }
      } else if (action === "fixture_no") {
        const { data: current } = await supabaseAdmin
          .from("site_settings")
          .select("modules_config")
          .eq("id", 1)
          .maybeSingle();
        const existingModules =
          current?.modules_config && typeof current.modules_config === "object"
            ? (current.modules_config as Record<string, unknown>)
            : {};
        const { pendingNextMatch: _ignored, ...rest } = existingModules;
        await supabaseAdmin.from("site_settings").upsert({
          id: 1,
          modules_config: rest,
          updated_at: new Date().toISOString(),
        });
        feedback = "❌ Propuesta de próximo partido descartada.";
      } else if (action === "run_curator") {
        try {
          const curRes = await fetch(`${req.nextUrl.origin}/api/curator`, {
            method: "GET",
            signal: AbortSignal.timeout(20000),
          });
          if (curRes.ok) {
            const curData = (await curRes.json()) as {
              sourcesChecked?: number;
              inserted?: number;
              telegramSent?: number;
              message?: string;
            };
            feedback = curData.message
              ? `📰 ${curData.message}`
              : `📰 Revisé ${curData.sourcesChecked ?? 0} fuentes: ${curData.inserted ?? 0} novedades guardadas y ${curData.telegramSent ?? 0} alertas enviadas.`;
          } else {
            feedback = `⚠️ No pude ejecutar el curador (HTTP ${curRes.status}).`;
          }
        } catch {
          feedback = "⚠️ Tiempo agotado al consultar las fuentes RSS/YouTube.";
        }
      } else if (action === "add_src") {
        const [, plat, handle] = (cq.data || "").split(":");
        if (plat && handle) {
          await supabaseAdmin.from("approved_sources").insert({
            name: handle,
            platform: plat,
            url_or_handle: handle,
            is_active: true,
          });
          feedback = `✅ ${handle} (${plat}) agregado a Fuentes Aprobadas.`;
        }
      }

      await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ callback_query_id: cq.id, text: feedback }),
      });

      if (adminChatId) {
        await sendTelegramMessage(token, adminChatId, feedback);
      }
      return NextResponse.json({ ok: true });
    }

    // 2. Mensajes de texto o caption enviados por Maxi al bot
    const msg = update.message;
    const rawText = msg?.text || msg?.caption;
    if (!rawText || !msg?.chat?.id) {
      return NextResponse.json({ ok: true });
    }

    const chatId = String(msg.chat.id);
    if (adminChatId && chatId !== adminChatId) {
      await sendTelegramMessage(
        token,
        chatId,
        "Hola! Este bot es exclusivo de administración de Boca me desprolija."
      );
      return NextResponse.json({ ok: true });
    }

    const text = rawText.trim();

    // Comando /start o /ayuda o /menu
    if (text === "/start" || text === "/ayuda" || text === "/menu") {
      await sendTelegramMessage(
        token,
        chatId,
        `💙💛 Centro de Control — Boca me desprolija\n\n` +
          `Podés manejar todo desde acá:\n` +
          `• Compartime un link de X, Instagram o Noticia y elegí cómo publicarlo.\n` +
          `• /noticias — Buscar ahora noticias nuevas en RSS y YouTube.\n` +
          `• /alta Jugador | Detalle — Suma un refuerzo confirmado.\n` +
          `• /baja Jugador | Detalle — Suma una baja confirmada.\n` +
          `• /rumor Jugador | Detalle — Suma un rumor de mercado.\n` +
          `• /fuente Nombre | RSS o YouTube | https://... — Agrega una fuente.\n` +
          `• /estado — Ver pendientes y fuentes activas.\n`,
        {
          inline_keyboard: [
            [
              { text: "📰 Buscar noticias ahora", callback_data: "run_curator" },
            ],
            [
              { text: "🚀 Abrir Web Pública", callback_data: "mode:public" },
              { text: "🔒 Modo Próximamente", callback_data: "mode:coming_soon" },
            ],
          ],
        }
      );
      return NextResponse.json({ ok: true });
    }

    // Comandos Mercado de Pases: /alta, /baja, /rumor
    if (
      text.startsWith("/alta ") ||
      text.startsWith("/baja ") ||
      text.startsWith("/rumor ")
    ) {
      const kind = text.startsWith("/alta ")
        ? "Alta"
        : text.startsWith("/baja ")
        ? "Baja"
        : "Rumor";
      const raw = text.replace(/^\/(alta|baja|rumor)\s+/i, "");
      const [player, detail] = raw.split("|").map((s) => s.trim());

      if (!player) {
        await sendTelegramMessage(
          token,
          chatId,
          `Formato: /${kind.toLowerCase()} Nombre Jugador | Detalle u origen/destino`
        );
        return NextResponse.json({ ok: true });
      }

      const { data: settingsRow } = await supabaseAdmin
        .from("site_settings")
        .select("modules_config")
        .eq("id", 1)
        .maybeSingle();

      const currentConfig =
        (settingsRow?.modules_config as Record<string, unknown> | null) || {};
      const prevTransfers = Array.isArray(currentConfig.transfers)
        ? currentConfig.transfers
        : [];

      const newMove = {
        id: `tr-${Date.now()}`,
        kind,
        player,
        detail: detail || (kind === "Rumor" ? "En negociación" : "Confirmado"),
        confirmed: kind !== "Rumor",
        dateLabel: "Hoy",
      };

      await supabaseAdmin.from("site_settings").upsert({
        id: 1,
        modules_config: {
          ...currentConfig,
          transfers: [newMove, ...prevTransfers].slice(0, 30),
        },
        updated_at: new Date().toISOString(),
      });

      await sendTelegramMessage(
        token,
        chatId,
        `✅ Mercado de Pases actualizado:\n[${kind}] ${player} — ${newMove.detail}`
      );
      return NextResponse.json({ ok: true });
    }

    // Comando /noticias, /curar o /buscar
    if (text === "/noticias" || text === "/curar" || text === "/buscar") {
      await sendTelegramMessage(token, chatId, "🔎 Buscando noticias nuevas en RSS y YouTube...");
      try {
        const curRes = await fetch(`${req.nextUrl.origin}/api/curator`, {
          method: "GET",
          signal: AbortSignal.timeout(20000),
        });
        if (curRes.ok) {
          const curData = (await curRes.json()) as {
            sourcesChecked?: number;
            inserted?: number;
            telegramSent?: number;
            message?: string;
          };
          const summary = curData.message
            ? `📰 ${curData.message}`
            : `📰 Búsqueda terminada:\n• Fuentes revisadas: ${curData.sourcesChecked ?? 0}\n• Novedades guardadas: ${curData.inserted ?? 0}\n• Alertas enviadas: ${curData.telegramSent ?? 0}`;
          await sendTelegramMessage(token, chatId, summary);
        } else {
          await sendTelegramMessage(
            token,
            chatId,
            `⚠️ No pude ejecutar la búsqueda (HTTP ${curRes.status}).`
          );
        }
      } catch {
        await sendTelegramMessage(
          token,
          chatId,
          "⚠️ Se agotó el tiempo al consultar las fuentes RSS/YouTube. Intentá de nuevo en unos segundos."
        );
      }
      return NextResponse.json({ ok: true, action: "noticias" });
    }

    // Comando /estado
    if (text === "/estado") {
      const [{ count: pendingCount }, { count: sourcesCount }] = await Promise.all([
        supabaseAdmin
          .from("curated_items")
          .select("*", { count: "exact", head: true })
          .eq("status", "pending"),
        supabaseAdmin
          .from("approved_sources")
          .select("*", { count: "exact", head: true })
          .eq("is_active", true),
      ]);

      const tgStatus = await sendTelegramMessage(
        token,
        chatId,
        `📊 Estado actual en Supabase:\n• Fuentes activas: ${sourcesCount ?? 0}\n• Ítems pendientes de aprobar: ${pendingCount ?? 0}`
      );
      return NextResponse.json({ ok: true, action: "estado", tgStatus });
    }

    // Comando /fuente Nombre | Plataforma | URL
    if (text.startsWith("/fuente ")) {
      const parts = text
        .replace("/fuente ", "")
        .split("|")
        .map((p) => p.trim());

      if (parts.length < 3) {
        await sendTelegramMessage(
          token,
          chatId,
          "Formato: `/fuente Nombre | RSS o YouTube | https://...`"
        );
        return NextResponse.json({ ok: true });
      }

      const [name, platformRaw, urlOrHandle] = parts;
      const validPlatforms = ["Sitio Oficial", "RSS", "YouTube", "X", "Instagram", "Radio/TV"];
      const platform = validPlatforms.includes(platformRaw) ? platformRaw : "RSS";

      await supabaseAdmin.from("approved_sources").insert({
        name,
        platform,
        url_or_handle: urlOrHandle,
        is_active: true,
      });

      await sendTelegramMessage(
        token,
        chatId,
        `✅ Fuente agregada: *${name}* (${platform})\n${urlOrHandle}`
      );
      return NextResponse.json({ ok: true });
    }

    // Si Maxi comparte un link de X, Instagram, YouTube o Noticia
    const urlMatch = text.match(/https?:\/\/[^\s]+/i);
    if (urlMatch) {
      const sharedUrl = urlMatch[0];
      const platform = detectPlatform(sharedUrl);
      const handle = extractSocialHandle(sharedUrl, platform);
      const extraText = text.replace(sharedUrl, "").trim();
      const xDetails = platform === "X" ? await fetchXPostDetails(sharedUrl) : null;
      const fetchedTitle =
        !extraText && !xDetails?.text && (platform === "Sitio Oficial" || platform === "YouTube")
          ? await fetchPageTitle(sharedUrl)
          : "";

      const bodyContent =
        extraText ||
        xDetails?.text ||
        fetchedTitle ||
        (handle ? `Publicación de ${handle} en ${platform}` : `Publicación compartida desde ${platform}`);
      const defaultType = platform === "X" || platform === "Instagram" ? "quote" : "news";
      const authorLabel = xDetails?.authorName
        ? `${xDetails.authorName}${handle ? ` (${handle})` : ""}`
        : handle ||
          (platform === "X" || platform === "Instagram"
            ? `Redes (${platform})`
            : "Fuente compartida por Maxi");

      // Verificar si el influencer/periodista ya está en Fuentes Aprobadas
      let isKnownSource = true;
      if (handle) {
        const { data: existingSource } = await supabaseAdmin
          .from("approved_sources")
          .select("id")
          .ilike("url_or_handle", `%${handle.replace(/^@/, "")}%`)
          .maybeSingle();
        isKnownSource = Boolean(existingSource);
      }

      const { data: created, error: insertError } = await supabaseAdmin
        .from("curated_items")
        .insert({
          item_type: defaultType,
          body: bodyContent,
          author_or_source: authorLabel,
          platform,
          source_url: sharedUrl,
          status: "pending",
        })
        .select("id")
        .single();

      if (insertError || !created?.id) {
        await sendTelegramMessage(
          token,
          chatId,
          `⚠️ Recibí el link (${platform}), pero hubo un error al guardarlo en Supabase: ${insertError?.message || "desconocido"}`
        );
        return NextResponse.json({ ok: true });
      }

      const keyboard: Array<Array<{ text: string; callback_data: string }>> = [
        [
          { text: "💬 Publicar en Citas", callback_data: `approve_quote:${created.id}` },
          { text: "📰 Publicar en Noticias", callback_data: `approve_news:${created.id}` },
        ],
      ];

      if (handle && !isKnownSource) {
        keyboard.push([
          {
            text: `➕ Agregar ${handle} a Fuentes Aprobadas`,
            callback_data: `add_src:${platform}:${handle}`,
          },
        ]);
      }

      keyboard.push([{ text: "❌ Descartar", callback_data: `reject:${created.id}` }]);

      const unknownNote =
        handle && !isKnownSource
          ? `\n\n🔎 ${handle} todavía no está en tus Fuentes Aprobadas. ¿Querés agregarlo?`
          : "";

      const tgStatus = await sendTelegramMessage(
        token,
        chatId,
        `📥 Link recibido (${platform}${handle ? ` • ${handle}` : ""}):\n\n${bodyContent}\n\n🔗 ${sharedUrl}${unknownNote}\n\n¿Cómo lo querés publicar?`,
        { inline_keyboard: keyboard }
      );
      return NextResponse.json({ ok: true, action: "link_received", tgStatus });
    }

    await sendTelegramMessage(
      token,
      chatId,
      "Mandame un link de X, Instagram o una noticia para subirlo a la web, o escribí `/menu` para ver las opciones."
    );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
