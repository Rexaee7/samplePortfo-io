"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function updateSettings(formData: FormData) {
  // Capture SEO & Footer text
  const siteTitle = formData.get("siteTitle") as string;
  const siteDescription = formData.get("siteDescription") as string;
  const copyrightText = formData.get("copyrightText") as string;
  const developerName = formData.get("developerName") as string;
  const language = formData.get("language") as string;
  const currency = formData.get("currency") as string;
  const timezone = formData.get("timezone") as string;

  // Capture Toggles (Checkboxes only send data if checked, so we check for 'true')
  const showAbout = formData.get("showAbout") === "true";
  const showServices = formData.get("showServices") === "true";
  const showProjects = formData.get("showProjects") === "true";
  const showPlans = formData.get("showPlans") === "true";
  const showFaq = formData.get("showFaq") === "true";
  const showReviews = formData.get("showReviews") === "true";
  const showProcess = formData.get("showProcess") === "true";
  const showTechMarquee = formData.get("showTechMarquee") === "true";

  const { error } = await supabase
    .from('Settings')
    .update({ 
      siteTitle, siteDescription, copyrightText, developerName,
      showAbout, showServices, showProjects, showPlans, 
      showFaq, showReviews, showProcess, showTechMarquee,
      language, currency, timezone
    })
    .eq('id', 1);

  if (error) {
    console.error("Settings update error:", error);
    return { success: false, error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath('/', 'layout');
  
  return { success: true };
}