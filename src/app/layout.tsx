import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";
import { Toaster } from "sonner";
import { supabase } from "@/lib/supabase";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await supabase.from('Settings').select('*').single();

  return {
    title: settings?.siteTitle || "Amireza Rezaeeyan | Digital Architect",
    description: settings?.siteDescription || "High-performance digital experiences.",
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning is MANDATORY for next-themes to work properly on refresh
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Toaster 
            position="bottom-right" 
            richColors 
            theme="dark" 
            expand={true}
          />
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}