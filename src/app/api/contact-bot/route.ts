import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;

  try {
    const body = (await req.json()) as {
      name?: string;
      contact?: string;
      topic?: "Sponsor" | "Contacto" | "Sugerencia";
      message?: string;
    };

    const name = body.name?.trim();
    const contact = body.contact?.trim();
    const topic = body.topic || "Contacto";
    const message = body.message?.trim();

    if (!name || !contact || !message) {
      return NextResponse.json(
        { error: "Completá tu nombre, contacto (email/WhatsApp) y mensaje." },
        { status: 400 }
      );
    }

    if (token && chatId) {
      const telegramText =
        `📢 *Nuevo mensaje desde la web (${topic})*\n` +
        `👤 *Nombre / Marca:* ${name}\n` +
        `📞 *Contacto:* ${contact}\n\n` +
        `💬 *Mensaje:*\n${message}\n\n` +
        `_Respondé directo por WhatsApp o Email usando el contacto de arriba._`;

      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramText,
          parse_mode: "Markdown",
        }),
      });
    }

    return NextResponse.json({
      ok: true,
      message: "¡Mensaje enviado! Maxi lo recibió al instante en su Telegram y te va a responder.",
    });
  } catch {
    return NextResponse.json(
      { error: "No se pudo enviar el mensaje en este momento." },
      { status: 500 }
    );
  }
}
