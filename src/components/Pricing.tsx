"use client";

import { useState, useEffect } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


export default function Pricing({ plans = [] }: { plans: any[] }) {
  // Find the index of the highlighted plan to start on it, otherwise default to index 1 or 0 safely
  const initialIndex = plans.findIndex(p => p.highlight) >= 0 ? plans.findIndex(p => p.highlight) : (plans.length > 1 ? 1 : 0);
  const [activeIndex, setActiveIndex] = useState(initialIndex); 
  const [isHovered, setIsHovered] = useState(false);

  // --- MOBILE CAROUSEL MATH (BUTTONS & AUTO-PLAY) ---
  const next = () => setActiveIndex((prev) => (prev + 1) % plans.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + plans.length) % plans.length);

  useEffect(() => {
    if (plans.length <= 1 || isHovered) return;
    const timer = setInterval(() => {
      next();
    }, 5000); // Auto-rotates every 5 seconds
    return () => clearInterval(timer);
  }, [activeIndex, plans.length, isHovered]);

  const handleSelectPlan = (planId: string) => {
    window.dispatchEvent(new CustomEvent("planSelected", { detail: planId }));
    const target = document.getElementById("booking");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  if (plans.length === 0) return null; // Safety check if no plans are deployed yet

  // Separate the data for Desktop rendering
  const standardPlans = plans.filter(p => !p.highlight);
  const premiumPlan = plans.find(p => p.highlight);

  return (
    <section className="py-24 bg-background overflow-hidden relative selection:bg-foreground selection:text-background z-0">
      {/* 3D Ambient Glows */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-blue-500/10 dark:bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10 transform-gpu" />
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10 transform-gpu" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">Investment Plans.</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-lg">No templates. Just pure, scalable architecture tailored to your digital dominance.</p>
        </div>

        {/* =========================================
            DESKTOP ARCHITECTURE (Hidden on Mobile)
            ========================================= */}
        <div className="hidden lg:flex flex-col gap-6">
          
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`}>
            {standardPlans.map((plan) => (
              <div key={plan.id} className="glass shadow-2xl p-8 rounded-[2rem] flex flex-col hover:scale-[1.01] transition-transform transform-gpu">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm h-10 mb-6">{plan.description}</p>
                <div className="flex items-baseline gap-2 mb-8 border-b border-black/5 dark:border-white/5 pb-6">
                  <span className="text-4xl font-black text-foreground tracking-tighter">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-sm font-mono text-zinc-500 uppercase">/ Build</span>}
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature: string) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-foreground/80 font-medium">
                      <Check size={18} className="shrink-0 mt-0.5 text-zinc-400" />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => handleSelectPlan(plan.id)} className="w-full py-4 rounded-xl font-bold transition-all mt-auto bg-foreground text-background hover:opacity-90">
                  Select Blueprint
                </button>
              </div>
            ))}
          </div>

          {/* Highlighted Card */}
          {premiumPlan && (
            <div className="w-full relative p-10 rounded-[2.5rem] glass !border-blue-500/30 !bg-blue-500/5 shadow-2xl shadow-blue-500/10 flex flex-col md:flex-row gap-12 items-center transform-gpu">
              <div className="absolute top-0 left-10 -translate-y-1/2 px-4 py-1.5 bg-blue-600 dark:bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                The Most Popular Engine
              </div>
              <div className="w-full md:w-1/3 flex flex-col">
                <h3 className="text-3xl font-extrabold text-foreground mb-3">{premiumPlan.name}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6 leading-relaxed">{premiumPlan.description}</p>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-black text-foreground tracking-tighter">{premiumPlan.price}</span>
                  <span className="text-sm font-mono text-zinc-500 uppercase">/ Build</span>
                </div>
                <button onClick={() => handleSelectPlan(premiumPlan.id)} className="w-full py-4 rounded-xl font-bold transition-all bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                  Initiate Full Protocol
                </button>
              </div>
              <div className="w-full md:w-2/3 border-t md:border-t-0 md:border-l border-black/10 dark:border-white/10 pt-8 md:pt-0 md:pl-12">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-5">
                  {premiumPlan.features.map((feature: string) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-foreground/90 font-medium">
                      <Check size={18} className="shrink-0 mt-0.5 text-blue-600 dark:text-blue-500" />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* =========================================
            MOBILE CAROUSEL (Buttons + Auto-Play)
            ========================================= */}
        <div 
          className="lg:hidden w-full max-w-md mx-auto mt-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {/* Controls */}
          <div className="flex justify-between items-center mb-6 px-2">
            <button onClick={prev} className="w-10 h-10 glass rounded-xl flex items-center justify-center text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <ChevronLeft size={20} />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {plans.map((_, idx) => (
                <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === idx ? "w-6 bg-foreground" : "w-2 bg-foreground/20"}`} />
              ))}
            </div>

            <button onClick={next} className="w-10 h-10 glass rounded-xl flex items-center justify-center text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>

          {/* The Active Card */}
          <div className="relative min-h-[580px] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className={`absolute inset-0 p-8 rounded-[2rem] flex flex-col glass shadow-2xl ${plans[activeIndex].highlight ? '!border-blue-500/30 !bg-blue-500/5' : ''}`}
              >
                <div className="mb-6">
                  <div className="h-6 mb-2">
                    {plans[activeIndex].highlight && (
                      <span className="inline-block px-3 py-1 bg-blue-600 dark:bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plans[activeIndex].name}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm h-10 leading-relaxed">{plans[activeIndex].description}</p>
                </div>
                
                <div className="flex items-baseline gap-2 mb-8 border-b border-black/5 dark:border-white/5 pb-6">
                  <span className="text-4xl font-black text-foreground tracking-tighter">{plans[activeIndex].price}</span>
                  {plans[activeIndex].price !== "Custom" && <span className="text-sm font-mono text-zinc-500 uppercase">/ Build</span>}
                </div>
                
                <ul className="space-y-4 mb-10 flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden pr-2">
                  {plans[activeIndex].features.map((feature: string) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-foreground/80 font-medium">
                      <Check size={18} className={`shrink-0 mt-0.5 ${plans[activeIndex].highlight ? 'text-blue-600 dark:text-blue-500' : 'text-zinc-400'}`} />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  onClick={(e) => { e.stopPropagation(); handleSelectPlan(plans[activeIndex].id); }}
                  className={`w-full py-4 rounded-xl font-bold transition-all mt-auto ${plans[activeIndex].highlight ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]' : 'bg-foreground text-background hover:opacity-90'}`}
                >
                  Initiate Protocol
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}