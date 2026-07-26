"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ProcessSection({ processes = [] }: { processes: any[] }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (processes.length === 0) return null;

  return (
    <section id="process" ref={containerRef} className="py-32 px-6 max-w-7xl mx-auto border-t border-zinc-200 dark:border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        
        <div className="md:sticky md:top-32 h-fit">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-6 block">03 — Methodology</span>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 text-foreground">
            The execution <br /> workflow.
          </h2>
          <p className="text-zinc-500 font-light text-lg max-w-sm">
            Methodical. Transparent. High-Velocity. A proven system to take your project from concept to live production.
          </p>
        </div>

        <div className="relative pt-8 pb-16">
          <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-black/5 dark:bg-white/5" />
          <div className="absolute left-[11px] top-0 bottom-0 w-[2px] overflow-hidden">
            <motion.div style={{ height }} className="w-full bg-blue-500 origin-top" />
          </div>
          
          <div className="space-y-20 relative z-10">
            {processes.map((step) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="pl-12 relative group"
              >
                <div className="absolute -left-[1px] top-1.5 w-6 h-6 rounded-full bg-background border-[2px] border-black/10 dark:border-white/10 group-hover:border-blue-500 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <span className="text-blue-500 font-mono text-sm tracking-widest font-bold mb-2 block">{step.num}</span>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-foreground">{step.title}</h3>
                <p className="text-zinc-500 font-light leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}