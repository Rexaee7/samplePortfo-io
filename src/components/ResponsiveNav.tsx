"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, PhoneCall, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import Image from "next/image";

export default function ResponsiveNav({ settings }: { settings?: any }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  const handleScroll = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false); 
    
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  // DYNAMICALLY FILTER LINKS based on settings
  const NAV_LINKS = [
    ...(settings?.showAbout !== false ? [{ label: "About", id: "about" }] : []),
    ...(settings?.showProjects !== false ? [{ label: "Projects", id: "projects" }] : []),
    ...(settings?.showServices !== false ? [{ label: "Services", id: "services" }] : []),
    ...(settings?.showProcess !== false ? [{ label: "Process", id: "process" }] : []),
    ...(settings?.showReviews !== false ? [{ label: "Reviews", id: "reviews" }] : []),
    ...(settings?.showPlans !== false ? [{ label: "Plans", id: "plans" }] : []),
  ];

  return (
    <>
      <motion.div 
        initial={{ y: -100 }} animate={{ y: 0 }}
        className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 w-[95%] md:w-[90%] max-w-6xl glass rounded-full px-4 md:px-6 py-3 flex items-center justify-between z-[60] shadow-2xl"
      >
        <div onClick={(e) => handleScroll(e, "home")} className="flex items-center gap-3 md:gap-4 cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center overflow-hidden border border-white/10 relative shrink-0 group-hover:scale-105 transition-transform">
            <Image src="/profile.jpg" alt="Amireza Rezaeeyan" fill className="object-cover" />
          </div>
          <span className="font-bold tracking-tight text-base md:text-lg uppercase group-hover:text-blue-500 transition-colors">
            Amireza
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-6 font-mono text-sm tracking-widest uppercase">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={(e) => handleScroll(e, link.id)} className="hover:text-blue-500 transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {/* THEME TOGGLE BUTTON */}
          <button 
            onClick={toggleTheme} 
            className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors cursor-pointer w-9 h-9 flex items-center justify-center"
          >
            {mounted && (resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />)}
          </button>
          <a 
            href="#booking" 
            onClick={(e) => handleScroll(e, "booking")} 
            className="flex items-center gap-2 bg-foreground text-background px-5 py-2 rounded-full font-medium hover:scale-105 transition-transform cursor-pointer"
          >
            <PhoneCall size={16} /> Book Call
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          {/* MOBILE THEME TOGGLE BUTTON */}
          <button 
            onClick={toggleTheme} 
            className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors cursor-pointer w-9 h-9 flex items-center justify-center"
          >
            {mounted && (resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />)}
          </button>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="p-2 rounded-full bg-foreground text-background cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a 
                key={link.id} 
                href={`#${link.id}`} 
                onClick={(e) => handleScroll(e, link.id)}
                className="text-3xl font-extrabold tracking-tighter"
              >
                {link.label}
              </a>
            ))}
            <div className="w-12 h-[1px] bg-foreground/20 my-4" />
            <a 
              href="#booking" 
              onClick={(e) => handleScroll(e, "booking")} 
              className="flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-bold text-lg cursor-pointer"
            >
              <PhoneCall size={20} /> Book Call
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}