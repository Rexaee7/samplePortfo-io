"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import { sendTelegramNotification } from "@/lib/telegram";

export async function sendClientMessage(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const content = formData.get("content") as string;

  if (!name || !email || !content) {
    return { success: false, error: "All primary fields are required." };
  }

  const { error } = await supabase
    .from('Message')
    .insert([{ name, email, subject: "Portfolio Form Submission", content, isRead: false }]);

  if (error) {
    return { success: false, error: error.message };
  }

  await sendTelegramNotification(
    `<b>🚀 New Project Brief Received</b>\n\n` +
    `<b>Client:</b> ${name}\n` +
    `<b>Email:</b> ${email}\n\n` +
    `<b>Blueprint:</b>\n${content}`
  );

  revalidatePath('/admin');
  return { success: true };
}

// Ensure the export keyword is clearly here
export async function markMessageRead(id: string) {
  const { error } = await supabase
    .from('Message')
    .update({ isRead: true })
    .eq('id', id);
    
  if (error) return { success: false, error: error.message };
  
  revalidatePath('/admin');
  return { success: true };
}

export async function deleteMessage(id: string) {
  const { error } = await supabase.from('Message').delete().eq('id', id);
  
  if (error) return { success: false, error: error.message };
  
  revalidatePath('/admin');
  return { success: true };
}