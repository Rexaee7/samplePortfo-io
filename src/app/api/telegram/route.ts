import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  // SECURITY LAYER 1: Verify Token
  const secretToken = req.headers.get("x-telegram-bot-api-secret-token");
  if (secretToken !== process.env.TELEGRAM_SECRET_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();
  const callbackQuery = body.callback_query;

  if (!callbackQuery) return NextResponse.json({ ok: true });

  // SECURITY LAYER 2: Verify User
  if (callbackQuery.from.id.toString() !== process.env.TELEGRAM_ADMIN_ID) {
    return NextResponse.json({ error: "Unauthorized User" }, { status: 403 });
  }

  const data = callbackQuery.data; 
  const chatId = callbackQuery.message.chat.id;
  const messageId = callbackQuery.message.message_id;
  const callbackQueryId = callbackQuery.id; // Needed for the Toast!

  let responseText = "";
  let toastMessage = "";

  try {
    // Handle the database actions
    if (data.startsWith('app_')) {
      const reviewId = data.replace('app_', '');
      const { error } = await supabase.from('Review').update({ isVerified: true }).eq('id', reviewId);
      if (error) throw error;
      
      responseText = "✅ Review Approved & Published.";
      toastMessage = "Published to portfolio! 🚀";
    } else if (data.startsWith('del_')) {
      const reviewId = data.replace('del_', '');
      const { error } = await supabase.from('Review').delete().eq('id', reviewId);
      if (error) throw error;
      
      responseText = "❌ Review Deleted.";
      toastMessage = "Deleted successfully. 🗑️";
    }

    // 1. Edit the Telegram message to remove buttons
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/editMessageText`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        message_id: messageId,
        text: callbackQuery.message.text + `\n\n<b>Status:</b> ${responseText}`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [] } 
      })
    });

    // 2. Trigger the Success Toast Notification
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        callback_query_id: callbackQueryId,
        text: toastMessage,
        show_alert: false // false = Toast at the top. true = Popup modal in the center.
      })
    });

  } catch (error: any) {
    console.error("Webhook Error:", error);
    
    // Trigger the Error Toast Notification
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        callback_query_id: callbackQueryId,
        text: "Database Error: " + error.message,
        show_alert: true // Uses a popup modal so you definitely see the error
      })
    });
  }

  return NextResponse.json({ ok: true });
}