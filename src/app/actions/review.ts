"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import { sendTelegramNotification } from "@/lib/telegram";

export async function submitClientReview(formData: FormData) {
  const name = formData.get("name") as string;
  const role = formData.get("role") as string;
  const content = formData.get("content") as string;
  const rating = parseInt(formData.get("rating") as string) || 5;

  if (!name || !role || !content) {
    return { success: false, error: "All fields are required." };
  }

  // Add .select().single() to get the ID of the new review
  const { data, error } = await supabase
    .from('Review')
    .insert([{ name, role, content, rating, isVerified: false }])
    .select()
    .single();

  if (error) {
    console.error("Supabase error:", error.message);
    return { success: false, error: error.message };
  }

  // Pass the data.id to generate the buttons
  await sendTelegramNotification(
    `<b>⭐️ New Review Submitted</b>\n\n` +
    `<b>Name:</b> ${name}\n` +
    `<b>Role:</b> ${role}\n` +
    `<b>Rating:</b> ${rating}/5\n\n` +
    `<b>Content:</b>\n${content}`,
    data.id 
  );

  return { success: true };
}

// Admin Action: Toggle Verification
export async function toggleReviewVerification(id: string, currentStatus: boolean) {
  const { error } = await supabase.from('Review').update({ isVerified: !currentStatus }).eq('id', id);
  if (error) return { success: false, error: error.message };
  
  revalidatePath('/admin');
  revalidatePath('/');
  return { success: true };
}

export async function deleteReview(id: string) {
  const { error } = await supabase.from('Review').delete().eq('id', id);
  
  if (error) return { success: false, error: error.message };
  
  revalidatePath('/admin');
  revalidatePath('/'); // Refresh homepage so it disappears there too
  return { success: true };
}