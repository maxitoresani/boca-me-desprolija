export async function sendTelegramModerationAlert(params: {
  id: string;
  source: string;
  content: string;
  sourceUrl: string;
}) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
  if (!token || !chatId) return;

  const text = `💙💛 Nueva noticia/cita pendiente\nFuente: ${params.source}\n\n${params.content}\n\n🔗 ${params.sourceUrl}`;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        reply_markup: {
          inline_keyboard: [
            [
              { text: "✅ Aprobar", callback_data: `approve:${params.id}` },
              { text: "❌ Rechazar", callback_data: `reject:${params.id}` },
            ],
          ],
        },
      }),
    });
  } catch {
    // ignore telegram network error
  }
}
