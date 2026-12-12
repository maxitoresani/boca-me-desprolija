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

export async function sendTelegramFixtureAlert(params: {
  proposalKey: string;
  rival: string;
  competition: string;
  stadium: string;
  isoDate: string;
  sourceName: string;
}) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
  if (!token || !chatId) return;

  const dateStr = new Date(params.isoDate).toLocaleString("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
    dateStyle: "full",
    timeStyle: "short",
  });

  const text =
    `⚽ Posible próximo partido confirmado (${params.sourceName})\n\n` +
    `🔵🟡 Boca vs. ${params.rival}\n` +
    `📅 ${dateStr}\n` +
    `🏆 ${params.competition}\n` +
    `🏟️ ${params.stadium}\n\n` +
    `¿Querés cargarlo al fixture y a la cuenta regresiva?`;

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
              { text: "✅ Cargar al Fixture", callback_data: `fixture_ok:${params.proposalKey}` },
              { text: "❌ Ignorar", callback_data: `fixture_no:${params.proposalKey}` },
            ],
          ],
        },
      }),
    });
  } catch {
    // ignore telegram network error
  }
}
