import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const update = (await req.json()) as {
      callback_query?: {
        id: string;
        data?: string;
        message?: { chat?: { id?: number }; message_id?: number };
      };
    };

    const cq = update.callback_query;
    if (!cq?.data || !supabaseUrl || !serviceKey) {
      return NextResponse.json({ ok: true });
    }

    const [action, itemId] = cq.data.split(":");
    if (!itemId || (action !== "approve" && action !== "reject")) {
      return NextResponse.json({ ok: true });
    }

    const nextStatus = action === "approve" ? "approved" : "rejected";
    const supabaseAdmin = createClient(supabaseUrl, serviceKey);

    await supabaseAdmin
      .from("curated_items")
      .update({ status: nextStatus })
      .eq("id", itemId);

    if (token) {
      await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          callback_query_id: cq.id,
          text: nextStatus === "approved" ? "¡Publicado en la web!" : "Descartado.",
        }),
      });
    }

    return NextResponse.json({ ok: true, status: nextStatus });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
