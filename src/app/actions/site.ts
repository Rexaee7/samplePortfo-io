"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function updateHeroContent(formData: FormData) {
  const statusText = formData.get("statusText") as string;
  const heroTitle = formData.get("heroTitle") as string;
  const heroSubtitle = formData.get("heroSubtitle") as string;

  const { error } = await supabase
    .from('SiteContent')
    .update({ 
      statusText, 
      heroTitle, 
      heroSubtitle 
    })
    .eq('id', 1);

  if (error) {
    console.error("Hero content update error:", error);
    return { success: false, error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath('/', 'layout');
  
  return { success: true };
}