"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutTemplate, Hexagon, ArrowRight, Zap, Rocket, Building2 } from "lucide-react";

// Map strings from the DB to actual Lucide components
const IconMap: Record<string, any> = {
  Zap, Rocket, Building2, LayoutTemplate, Hexagon
};

export default function ServicesSection({ services = [] }: { services: any[] }) {
  const [activeService, setActiveService] = useState<string | null>(services[0]?.id || null);

  if (services.length === 0) return null;

  return (
    <section id="services" className="py-32 px-6 max-w-7xl mx-auto border-t border-zinc-200 dark:border-white/5">
      <div className="mb-20">
        <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-6 block">02 — Capabilities</span>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground">
          The architectures <br className="hidden md:block" /> you can rely on.
        </h2>
      </div>

      <div className="flex flex-col w-full border-t border-black/10 dark:border-white/10">
        {services.map((s, index) => {
          const isActive = activeService === s.id;
          const Icon = IconMap[s.iconKey] || Zap; // Fallback icon
          const displayNum = `0${index + 1}`.slice(-2); // Generates 01, 02, etc.

          return (
            <div 
              key={s.id}
              onMouseEnter={() => setActiveService(s.id)}
              className="group border-b border-black/10 dark:border-white/10 overflow-hidden cursor-pointer"
            >
              <div className={`py-8 md:py-12 transition-colors duration-500 ${isActive ? 'text-foreground' : 'text-zinc-400 dark:text-zinc-600'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-8 md:gap-16">
                    <span className="font-mono text-sm md:text-base hidden md:block">{displayNum}</span>
                    <h3 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter transition-transform duration-500 origin-left group-hover:scale-[1.02]">
                      {s.title}
                    </h3>
                  </div>
                  <motion.div animate={{ rotate: isActive ? -45 : 0 }} className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-current flex items-center justify-center shrink-0 ml-4">
                    <ArrowRight size={20} />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8 pb-4 flex flex-col md:flex-row gap-6 md:gap-16 md:pl-[6.5rem]">
                        <Icon size={32} className="text-blue-600 dark:text-blue-500 shrink-0" />
                        <p className="max-w-2xl text-base md:text-xl font-medium leading-relaxed text-foreground opacity-80">
                          {s.desc}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}