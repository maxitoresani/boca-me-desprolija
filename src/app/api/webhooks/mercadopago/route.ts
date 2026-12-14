import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const mpToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    const payload = (await req.json()) as {
      type?: string;
      data?: { id?: string };
    };

    const paymentId = payload.data?.id;
    if (!mpToken || !paymentId || payload.type !== "payment") {
      return NextResponse.json({ received: true });
    }

    const paymentRes = await fetch(
      `https://api.mercadopago.com/v1/payments/${encodeURIComponent(paymentId)}`,
      {
        headers: { Authorization: `Bearer ${mpToken}` },
      }
    );

    if (!paymentRes.ok) {
      return NextResponse.json({ received: true });
    }

    const payment = (await paymentRes.json()) as {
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
    };

    const isApproved = payment.status === "approved";
    const amount = Number(payment.transaction_amount ?? 0);
    const shouldUnlock =
      Boolean(payment.metadata?.unlocks_subscriber) || amount >= 18000;
    const email = (payment.metadata?.user_email || payment.payer?.email || "")
      .trim()
      .toLowerCase();

    if (isApproved && supabaseUrl && serviceKey) {
      const supabaseAdmin = createClient(supabaseUrl, serviceKey);

      const { data: settingsRow } = await supabaseAdmin
        .from("site_settings")
        .select("modules_config")
        .eq("id", 1)
        .maybeSingle();

      const mc =
        settingsRow?.modules_config && typeof settingsRow.modules_config === "object"
          ? (settingsRow.modules_config as Record<string, unknown>)
          : {};

      const prevPayments = Array.isArray(mc.mpPayments)
        ? (mc.mpPayments as Array<Record<string, unknown>>)
        : [];
      const prevVip = Array.isArray(mc.vipEmails)
        ? (mc.vipEmails as string[])
        : [];

      const mpRecord = {
        id: String(payment.id || paymentId),
        email: email || "Sin correo informado",
        payerName:
          [payment.payer?.first_name, payment.payer?.last_name]
            .filter(Boolean)
            .join(" ")
            .trim() ||
          email ||
          "Pagador Mercado Pago",
        amount,
        type:
          payment.metadata?.payment_type ||
          (amount >= 18000 ? "subscription" : "donation"),
        description: payment.description || "",
        status: payment.status || "approved",
        createdAt:
          payment.date_approved ||
          payment.date_created ||
          new Date().toISOString(),
      };

      const mergedPayments = [
        mpRecord,
        ...prevPayments.filter((p) => String(p.id) !== mpRecord.id),
      ].slice(0, 100);

      const updatedVip =
        shouldUnlock && email && !prevVip.includes(email)
          ? [...prevVip, email]
          : prevVip;

      await supabaseAdmin.from("site_settings").upsert({
        id: 1,
        modules_config: {
          ...mc,
          mpPayments: mergedPayments,
          vipEmails: updatedVip,
        },
        updated_at: new Date().toISOString(),
      });

      if (shouldUnlock && email) {
        const nextYear = new Date();
        nextYear.setFullYear(nextYear.getFullYear() + 1);

        await supabaseAdmin
          .from("profiles")
          .update({
            is_subscriber: true,
            subscription_expires_at: nextYear.toISOString(),
          })
          .eq("email", email);
      }
    }

    return NextResponse.json({ received: true, unlocked: isApproved && shouldUnlock });
  } catch {
    return NextResponse.json({ received: true });
  }
}
