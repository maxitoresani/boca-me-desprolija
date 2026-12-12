import { NextRequest, NextResponse } from "next/server";

const ANNUAL_SUBSCRIPTION_ARS = 18000;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      region?: "ar" | "intl";
      type?: "subscription" | "donation";
      amount?: number;
      email?: string;
    };

    const region = body.region ?? "ar";
    const type = body.type ?? "subscription";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    if (region === "intl") {
      const kofiUrl =
        process.env.NEXT_PUBLIC_KOFI_LINK || "https://ko-fi.com/bocamedesprolija";

      return NextResponse.json({ mode: "live", checkoutUrl: kofiUrl });
    }

    // Argentina: Mercado Pago (API automática con token, o links directos diferenciados)
    const mpToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
    const mpSubLink =
      process.env.NEXT_PUBLIC_MERCADOPAGO_SUBSCRIPTION_LINK ||
      "https://mpago.li/1pAwLor";
    const mpDonationLink =
      process.env.NEXT_PUBLIC_MERCADOPAGO_LINK ||
      "https://link.mercadopago.com.ar/bocamedesprolija";
    const unitPrice =
      type === "subscription"
        ? ANNUAL_SUBSCRIPTION_ARS
        : Math.max(500, Number(body.amount || 5000));

    if (!mpToken) {
      return NextResponse.json({
        mode: "live",
        checkoutUrl: type === "subscription" ? mpSubLink : mpDonationLink,
      });
    }

    const mpRes = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${mpToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: [
          {
            title:
              type === "subscription"
                ? "Boca me desprolija — Suscripción Anual"
                : "Boca me desprolija — Donación Voluntaria",
            quantity: 1,
            currency_id: "ARS",
            unit_price: unitPrice,
          },
        ],
        payer: body.email ? { email: body.email } : undefined,
        metadata: {
          payment_type: type,
          unlocks_subscriber: type === "subscription" || unitPrice >= ANNUAL_SUBSCRIPTION_ARS,
          user_email: body.email ?? null,
        },
        back_urls: {
          success: `${siteUrl}/?pago=ok`,
          failure: `${siteUrl}/?pago=error`,
          pending: `${siteUrl}/?pago=pendiente`,
        },
        auto_return: "approved",
        notification_url: `${siteUrl}/api/webhooks/mercadopago`,
      }),
    });

    if (!mpRes.ok) {
      return NextResponse.json(
        { error: "No se pudo crear la preferencia en Mercado Pago." },
        { status: 502 }
      );
    }

    const mpData = (await mpRes.json()) as { init_point?: string };
    return NextResponse.json({ mode: "live", checkoutUrl: mpData.init_point });
  } catch {
    return NextResponse.json(
      { error: "Error procesando la solicitud de pago." },
      { status: 500 }
    );
  }
}
