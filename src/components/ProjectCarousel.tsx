"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Link from "next/link"; // IMPORT NEXT LINK

export default function ProjectCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data } = await supabase
        .from('Project')
        .select('*')
        .eq('isFeatured', true) // <--- ONLY FETCH FEATURED
        .order('createdAt', { ascending: false });

      if (data && data.length > 0) setProjects(data);
      setIsLoading(false);
    };
    fetchProjects();
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % projects.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  useEffect(() => {
    if (projects.length <= 1 || isHovered) return;
    const timer = setInterval(() => { next(); }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex, projects.length, isHovered]);

  if (isLoading) return <div className="py-24 text-center text-zinc-500 font-mono text-sm">Initializing ecosystem...</div>;
  if (projects.length === 0) return null;

  return (
    <section className="py-24 relative overflow-hidden bg-background transition-colors duration-300">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER WITH VIEW ALL BUTTON */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-sm font-mono text-blue-600 dark:text-blue-500 uppercase tracking-widest mb-2">Featured Architecture</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">Recent Deployments.</h3>
          </div>
          
          <div className="flex items-center gap-4">
            <Link href="/projects" className="hidden md:flex items-center gap-2 text-sm font-bold bg-foreground text-background px-6 py-3 rounded-full hover:scale-105 transition-transform">
              View Full Archive <ArrowRight size={16} />
            </Link>
            <div className="hidden md:flex gap-4 items-center">
              <button onClick={prev} className="glass w-12 h-12 rounded-full flex items-center justify-center text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button onClick={next} className="glass w-12 h-12 rounded-full flex items-center justify-center text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-2xl dark:shadow-none glass" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
          <AnimatePresence mode="wait">
            <motion.div key={currentIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: "easeOut" }} className="flex flex-col lg:flex-row w-full">
              
              <div className="w-full lg:w-1/2 p-6 md:p-8 flex items-center justify-center bg-black/5 dark:bg-white/[0.02]">
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-zinc-200 dark:border-white/5 relative bg-zinc-100 dark:bg-zinc-900">
                  <img src={projects[currentIndex].image || "/project-1.jpg"} alt={projects[currentIndex].title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                </div>
              </div>

              <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative bg-transparent">
                <span className="text-xs font-mono tracking-widest text-blue-600 dark:text-blue-400 uppercase mb-4 block font-bold">{projects[currentIndex].category}</span>
                <h4 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6 leading-tight tracking-tight">{projects[currentIndex].title}</h4>
                <p className="text-foreground/70 leading-relaxed mb-10 text-lg">{projects[currentIndex].description}</p>
                <div className="flex flex-wrap gap-2 mb-12">
                  {projects[currentIndex].technologies?.map((t: string) => (
                    <span key={t} className="px-4 py-1.5 rounded-full glass text-xs text-foreground/80 font-mono">{t}</span>
                  ))}
                </div>
                {projects[currentIndex].liveUrl && (
                  <a href={projects[currentIndex].liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-bold text-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors w-fit group/btn mt-auto">
                    Launch Application 
                    <span className="bg-foreground text-background p-1.5 rounded-full group-hover/btn:bg-blue-600 dark:group-hover/btn:bg-blue-400 transition-colors"><ExternalLink size={14} /></span>
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 flex md:hidden justify-center w-full">
          <Link href="/projects" className="w-full flex justify-center items-center gap-2 text-sm font-bold bg-foreground text-background px-6 py-4 rounded-xl shadow-lg">
            View Full Archive <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}