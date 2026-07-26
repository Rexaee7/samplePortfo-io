"use client";

import { motion } from "framer-motion";
import { Database, LayoutTemplate, Zap, Shield, Code2 } from "lucide-react";

export default function TechMarquee() {
  return (
    <section className="relative w-full py-10 border-y  glass overflow-hidden flex">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        className="flex whitespace-nowrap gap-16 px-8 items-center"
      >
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-16 items-center">
            <span className="flex items-center gap-3 text-xl font-medium uppercase tracking-widest"><Zap size={24} className="text-blue-500"/> Next.js 15 App Router</span>
            <span className="flex items-center gap-3 text-xl font-medium uppercase tracking-widest"><Database size={24} className="text-cyan-500"/> Custom CMS Architecture</span>
            <span className="flex items-center gap-3 text-xl font-medium uppercase tracking-widest"><Shield size={24} className="text-blue-500"/> Web3 / DeFi Integration</span>
            <span className="flex items-center gap-3 text-xl font-medium uppercase tracking-widest"><LayoutTemplate size={24} className="text-cyan-500"/> Premium UI/UX Design</span>
            <span className="flex items-center gap-3 text-xl font-medium uppercase tracking-widest"><Code2 size={24} className="text-blue-500"/> Scalable Backends</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}