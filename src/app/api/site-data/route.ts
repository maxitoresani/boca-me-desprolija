import { NextResponse } from "next/server";
import { connection } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  await connection();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return NextResponse.json({ connected: false });
  }

  try {
    const supabase = createClient(url, anonKey, {
      global: {
        fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
      },
    });

    const [settingsRes, sourcesRes, itemsRes] = await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("approved_sources").select("*").order("created_at", { ascending: false }),
      supabase
        .from("curated_items")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(30),
    ]);

    return NextResponse.json(
      {
        connected: true,
        settings: settingsRes.data ?? null,
        sources: sourcesRes.data ?? [],
        curatedItems: itemsRes.data ?? [],
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch {
    return NextResponse.json({ connected: false });
  }
}
