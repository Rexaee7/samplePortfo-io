"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Palette, Code2, ArrowRight, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

// Custom Bulletproof SVGs for Brand Icons
const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

const FigmaIcon = ({ size = 18 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"></path>
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"></path>
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"></path>
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"></path>
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"></path>
  </svg>
);

const MOCKUPS = [
  {
    id: "m1",
    title: "AI Tool Architecture",
    description: "Modern AI SaaS landing page focusing on dynamic feature showcases, conversion-optimized layouts, and high-performance rendering.",
    image: "/mcp1.jpg",
    technologies: ["Next.js", "Tailwind CSS", "React"],
    liveUrl: "https://ai-tool.nextjstemplates.com/",
  },
  {
    id: "m2",
    title: "Appline Mobile Showcase",
    description: "Clean, high-conversion mobile application showcase with responsive grid systems, fluid transitions, and sleek typography.",
    image: "/mcp2.jpg",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
    liveUrl: "https://appline.demo.nextjstemplates.com/",
  },
  {
    id: "m3",
    title: "Crypto / Web3 Protocol",
    description: "Decentralized finance (DeFi) landing page featuring a native dark mode, high-contrast gradients, and futuristic UI elements.",
    image: "/mcp3.jpg",
    technologies: ["Next.js", "React", "Web3 UI"],
    liveUrl: "https://crypto.demo.nextjstemplates.com/",
  },
  {
    id: "m4",
    title: "AI Starter Kit Interface",
    description: "Comprehensive AI dashboard and boilerplate interface engineered for complex data routing and user authentication flows.",
    image: "/mcp4.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://demo.aistarterkit.nextjstemplates.com/",
  },
  {
    id: "m5",
    title: "Minimalist Dev Portfolio",
    description: "Stripped-back developer portfolio demonstrating smooth scroll mechanics, component-driven architecture, and clean spacing.",
    image: "/mcp5.jpg",
    technologies: ["React", "CSS Modules", "Vite"],
    liveUrl: "https://react-portfolio-template.netlify.app/",
  },
  {
    id: "m6",
    title: "Premium Digital Agency",
    description: "High-end digital agency website utilizing bold typography, expansive whitespace, and engaging case study layouts.",
    image: "/mcp6.jpg",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
    liveUrl: "https://agency.demo.nextjstemplates.com/",
  },
  {
    id: "m7",
    title: "Go Startup Product",
    description: "Startup landing page engineered for absolute speed, clear value propositions, and seamless user onboarding experiences.",
    image: "/mcp7.jpg",
    technologies: ["Next.js", "React Components", "Tailwind CSS"],
    liveUrl: "https://go.demo.nextjstemplates.com/",
  },
  {
    id: "m8",
    title: "Enterprise SaaS UI",
    description: "B2B SaaS marketing page utilizing advanced UI components, modular design systems, and rigorous accessibility standards.",
    image: "/mcp8.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://saas-ui-nextjs-landing-page.netlify.app/",
  },
  {
    id: "m9",
    title: "Dopefolio Brutalism",
    description: "High-impact, single-page developer portfolio with brutalist undertones, bold color blocking, and instant load times.",
    image: "/mcp9.jpg",
    technologies: ["HTML5", "SASS", "Vanilla JS"],
    liveUrl: "https://dopefolio.netlify.app/index.html",
  },
  {
    id: "m10",
    title: "Open-Source DevFolio",
    description: "Software engineer portfolio featuring automated GitHub data fetching, skill matrices, and tech stack visualizers.",
    image: "/mcp10.jpg",
    technologies: ["React", "GraphQL", "Styled Components"],
    liveUrl: "https://developerfolio.js.org/",
  },
  {
    id: "m11",
    title: "Spherule Ecosystem",
    description: "Avant-garde web experience built with modern UI components, featuring micro-interactions and strict grid alignments.",
    image: "/mcp11.jpg",
    technologies: ["Next.js", "Shadcn UI", "Tailwind CSS"],
    liveUrl: "https://spherule.shadcn.io/",
  },
  {
    id: "m12",
    title: "Personal Architect Portfolio",
    description: "Bespoke digital architect portfolio with interactive project galleries, smooth layout transitions, and clean frontend engineering.",
    image: "/mcp12.jpg",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
    liveUrl: "https://mdtaquiimam.vercel.app/",
  },
  {
    id: "m13",
    title: "Solaris Minimalist",
    description: "Minimalist UI concept leveraging modern component libraries for an ultra-clean, editorially-driven user experience.",
    image: "/mcp13.jpg",
    technologies: ["Next.js", "Shadcn UI", "TypeScript"],
    liveUrl: "https://solaris.shadcn.io/",
  },
  {
    id: "m14",
    title: "Max Studio Hub",
    description: "High-end studio template focusing on massive typography, fluid page transitions, and uncompromising visual performance.",
    image: "/mcp14.jpg",
    technologies: ["Next.js", "Framer Motion", "Shadcn UI"],
    liveUrl: "https://max.shadcn.io/",
  },
  {
    id: "m15",
    title: "Arete Creative",
    description: "Creative portfolio architecture demonstrating absolute mastery over spatial layouts and the modern frontend ecosystem.",
    image: "/mcp15.jpg",
    technologies: ["Next.js", "Tailwind CSS", "Shadcn UI"],
    liveUrl: "https://arete.shadcn.io/",
  }
];

export default function ArchivePage() {
  const [activeTab, setActiveTab] = useState<"projects" | "mockups">("projects");
  const [deployments, setDeployments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch dynamic projects from Supabase
  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      const { data, error } = await supabase.from('Project').select('*').order('createdAt', { ascending: false });
      if (data && !error) {
        setDeployments(data);
      }
      setIsLoading(false);
    };
    fetchProjects();
  }, []);

  const displayedItems = activeTab === "projects" ? deployments : MOCKUPS;

  return (
    <main className="min-h-screen pt-32 pb-24 py-5 px-6 max-w-7xl mx-auto relative z-10">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col items-center text-center mb-16 md:mb-24">
        <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-mono uppercase tracking-widest text-foreground/60 hover:text-foreground mb-8 transition-colors group">
          <ArrowRight size={14} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
          Return to Main System
        </Link>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight mb-6 text-foreground">
          The <span className="text-foreground/40">Archive.</span>
        </h1>
        <p className="text-zinc-500 font-light text-lg md:text-xl max-w-2xl leading-relaxed">
          A comprehensive collection of my engineering deployments and conceptual UI/UX designs.
        </p>
      </div>

      {/* FLOATING STICKY TAB BAR */}
      <div className="sticky top-6 md:top-8 z-50 flex justify-center mb-16">
        <div className="glass p-1.5 rounded-full flex items-center gap-1 shadow-2xl shadow-black/5 dark:shadow-white/5 backdrop-blur-2xl">
          <button
            onClick={() => setActiveTab("projects")}
            className={`relative px-6 md:px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-colors ${
              activeTab === "projects" ? "text-background" : "text-foreground/60 hover:text-foreground"
            }`}
          >
            {activeTab === "projects" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute inset-0 bg-foreground rounded-full -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Code2 size={16} /> Deployments
            </span>
          </button>
          
          <button
            onClick={() => setActiveTab("mockups")}
            className={`relative px-6 md:px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-colors ${
              activeTab === "mockups" ? "text-background" : "text-foreground/60 hover:text-foreground"
            }`}
          >
            {activeTab === "mockups" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute inset-0 bg-foreground rounded-full -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Palette size={16} /> Concepts
            </span>
          </button>
        </div>
      </div>

      {/* DYNAMIC GRID SECTION */}
      {isLoading && activeTab === "projects" ? (
        <div className="w-full flex justify-center py-20 text-zinc-500">
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                key={`${activeTab}-${item.id}`}
                className="group flex flex-col glass p-2 rounded-[2rem]"
              >
                {/* IMAGE CONTAINER */}
                <div className="glass rounded-[2rem] p-3 md:p-4 mb-6 relative overflow-hidden transition-all duration-500 group-hover:border-foreground/30 shadow-lg">
                  <div className="relative w-full aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden bg-black/5 dark:bg-white/5">
                    <Image 
                      src={item.image || "/placeholder.jpg"} 
                      alt={item.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 dark:group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
                      <div className="px-6 py-3 bg-white text-black font-bold rounded-full font-mono text-xs uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        View Details
                      </div>
                    </div>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="px-2 flex flex-col flex-1">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
                      {item.title}
                    </h2>
                    
                    {/* Action Links */}
                    <div className="flex gap-2 shrink-0">
                      {'githubUrl' in item && item.githubUrl && (
                        <a href={item.githubUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-all">
                          <GithubIcon size={18} />
                        </a>
                      )}
                      {'liveUrl' in item && item.liveUrl && (
                        <a href={item.liveUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all">
                          <ExternalLink size={18} />
                        </a>
                      )}
                      {'figma' in item && item.figma && (
                        <a href={item.figma} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:bg-[#F24E1E] hover:text-white hover:border-[#F24E1E] transition-all">
                          <FigmaIcon size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-zinc-500 font-light leading-relaxed mb-6 flex-1">
                    {item.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {item.technologies?.map((t: string) => (
                      <span key={t} className="px-3 py-1.5 rounded-lg glass text-[10px] md:text-xs font-mono uppercase tracking-widest text-foreground/70 font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Empty State */}
            {!isLoading && displayedItems.length === 0 && (
              <div className="col-span-1 lg:col-span-2 py-20 text-center text-zinc-500 font-mono text-sm border border-dashed border-foreground/10 rounded-[2rem]">
                No items found in this category.
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

    </main>
  );
}