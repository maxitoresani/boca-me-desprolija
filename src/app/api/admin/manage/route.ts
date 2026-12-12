import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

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
        | "update_curated_status";
      payload: Record<string, unknown>;
    };

    const supabaseAdmin = createClient(url, serviceKey);

    if (body.action === "save_settings") {
      const { error } = await supabaseAdmin.from("site_settings").upsert({
        id: 1,
        ...body.payload,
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

    return NextResponse.json({ error: "Acción inválida" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Error en el servidor" }, { status: 500 });
  }
}
