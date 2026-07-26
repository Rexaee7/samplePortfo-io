export async function sendTelegramNotification(message: string, reviewId?: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) return;

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  const body: any = {
    chat_id: chatId,
    text: message,
    parse_mode: "HTML",
  };

  // If a reviewId is passed, attach the Approve/Delete buttons
  if (reviewId) {
    body.reply_markup = {
      inline_keyboard: [
        [
          // Using short prefixes to stay under Telegram's 64-byte limit
          { text: "✅ Approve", callback_data: `app_${reviewId}` },
          { text: "❌ Delete", callback_data: `del_${reviewId}` }
        ]
      ]
    };
  }

  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (error) {
    console.error("Telegram notification failed:", error);
  }
}