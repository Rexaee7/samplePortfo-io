import { supabase } from "@/lib/supabase";
import ResponsiveNav from "@/components/ResponsiveNav";
import VideoCarousel from "@/components/VideoCarousel";
import ProjectCarousel from "@/components/ProjectCarousel";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import Pricing from "@/components/Pricing";
import ClientReviews from "@/components/ClientReviews";
import FAQSection from "@/components/FAQSection";
import BookingGateway from "@/components/BookingGateway";
import FooterContact from "@/components/FooterContact";
import HeroSection from "@/components/HeroSection";
import TechMarquee from "@/components/TechMarquee";
import RevealEngine from "@/components/RevealEngine"; 
export const revalidate = 0;

export default async function HomePage() {
  const [ 
    { data: settings },      
    { data: siteContent }, 
    { data: aboutContent },
    { data: services },    
    { data: processes },   
    { data: plans },       
    { data: faqs }         
  ] = await Promise.all([
    supabase.from('Settings').select('*').single(),
    supabase.from('SiteContent').select('*').single(),
    supabase.from('AboutContent').select('*').single(),
    supabase.from('Service').select('*').order('orderIndex', { ascending: true }),
    supabase.from('ProcessStep').select('*').order('orderIndex', { ascending: true }),
    supabase.from('Plan').select('*').order('orderIndex', { ascending: true }),
    supabase.from('FAQ').select('*').order('orderIndex', { ascending: true })
  ]);

  return (
    <main className="min-h-screen relative overflow-hidden selection:bg-foreground selection:text-background">
      
      {/* Pass settings to Nav so it can hide links */}
      <ResponsiveNav settings={settings} />

      <div id="home">
        <HeroSection siteContent={siteContent} />
      </div>

      {/* Conditionally render each block based on the toggle! */}
      
      {settings?.showTechMarquee !== false && (
        <RevealEngine delay={0.1}>
          <TechMarquee />
        </RevealEngine>
      )}

      {settings?.showAbout !== false && (
        <div id="about">
          <RevealEngine delay={0.1}>
            <AboutSection aboutData={aboutContent} />
          </RevealEngine>
        </div>
      )}

      {settings?.showProjects !== false && (
        <div id="projects">
          <RevealEngine delay={0.1}>
            <ProjectCarousel />
          </RevealEngine>
        </div>
      )}

      {settings?.showServices !== false && (
        <div id="services">
          <RevealEngine delay={0.1}>
            <ServicesSection services={services || []} />
          </RevealEngine>
        </div>
      )}

      {settings?.showProcess !== false && (
        <div id="process">
          <RevealEngine delay={0.1}>
            <ProcessSection processes={processes || []}/>
          </RevealEngine>
        </div>
      )}

      {settings?.showReviews !== false && (
        <div id="reviews">
          <RevealEngine delay={0.1}>
            <ClientReviews />
          </RevealEngine>
        </div>
      )}

      {settings?.showPlans !== false && (
        <div id="plans">
          <RevealEngine delay={0.1}>
            <Pricing plans={plans || []} />
          </RevealEngine>
        </div>
      )}

      <div className="relative z-20">
        {settings?.showFaq !== false && (
          <RevealEngine delay={0.1}>
            <FAQSection faqs={faqs || []} />
          </RevealEngine>
        )}
        
        <div id="booking">
          <RevealEngine delay={0.1}>
            <BookingGateway plans={plans || []} />
          </RevealEngine>
        </div>
        
        <RevealEngine delay={0.2}>
          <FooterContact settings={settings}/>
        </RevealEngine>
      </div>
    </main>
  );
}