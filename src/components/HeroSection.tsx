"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export default function HeroSection({ siteContent }: { siteContent?: any }) {
  const containerRef = useRef(null);
  
  // Track the scroll position
  const { scrollY } = useScroll();
  
  // Parallax Math: As user scrolls from 0 to 500px...
  // 1. Text moves UP slightly and fades out
  const textY = useTransform(scrollY, [0, 500], [0, -100]);
  const textOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  // 2. Background glows move DOWN to create depth
  const backgroundY = useTransform(scrollY, [0, 500], [0, 200]);

  // Intercept the click and glide smoothly to the target
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Prevent crash if data is loading
  if (!siteContent) return null;

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20 pb-20">
      
      {/* Structural Grid - Static */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Ambient Glows - PARALLAX LINKED */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 pointer-events-none flex justify-center items-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-500/10 dark:bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-400/10 dark:bg-cyan-500/10 blur-[150px] rounded-full" />
      </motion.div>

      {/* Main Content - PARALLAX LINKED */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center mt-12"
      >
        {/* DYNAMIC: Availability Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-300 mb-8 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          {siteContent.statusText}
        </motion.div>

        {/* STATIC: Hardcoded H1 to preserve perfect Tailwind compilation */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl lg:text-[8rem] font-black tracking-tighter leading-[0.85] mb-8"
        >
          Web3 <span className="text-zinc-400 dark:text-zinc-500 font-light tracking-tight">Architect</span> <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 dark:from-blue-500 dark:via-cyan-400 dark:to-blue-500">
            & Digital
          </span> <br /> 
          Experience.
        </motion.h1>

        {/* DYNAMIC: Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl font-light mb-12 leading-relaxed"
        >
          {siteContent.heroSubtitle}
        </motion.p>

        {/* STATIC: CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a 
            href="#projects" 
            onClick={(e) => scrollToSection(e, "projects")}
            className="flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform group"
          >
            View Architecture <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#booking" 
            onClick={(e) => scrollToSection(e, "booking")}
            className="flex items-center glass justify-center gap-2 border-zinc-200 dark:border-white/10 px-8 py-4 rounded-full font-bold hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            Initiate Protocol
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}