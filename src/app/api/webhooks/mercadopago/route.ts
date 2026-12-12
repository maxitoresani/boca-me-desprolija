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
      status?: string;
      transaction_amount?: number;
      payer?: { email?: string };
      metadata?: { unlocks_subscriber?: boolean; user_email?: string };
    };

    const isApproved = payment.status === "approved";
    const shouldUnlock =
      Boolean(payment.metadata?.unlocks_subscriber) ||
      (payment.transaction_amount ?? 0) >= 18000;
    const email = payment.metadata?.user_email || payment.payer?.email;

    if (isApproved && shouldUnlock && email && supabaseUrl && serviceKey) {
      const supabaseAdmin = createClient(supabaseUrl, serviceKey);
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

    return NextResponse.json({ received: true, unlocked: isApproved && shouldUnlock });
  } catch {
    return NextResponse.json({ received: true });
  }
}
