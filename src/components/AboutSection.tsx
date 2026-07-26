"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Exact SVG paths for real brand icons
const BrandIcons = {
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
  ),
  Telegram: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.539.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.223-.548.223l.188-2.85 5.18-4.676c.223-.2.054-.31-.15-.17l-6.406 4.02-2.76-.86c-.6-.188-.614-.6.126-.89l10.81-4.17c.5-.186.953.11.81 1.05z"/></svg>
  ),
  GitHub: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.022A9.606 9.606 0 0112 6.82c.85.004 1.705.114 2.504.336 1.909-1.29 2.747-1.022 2.747-1.022.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
  ),
};

export default function AboutSection({ aboutData }: { aboutData: any }) {
  if (!aboutData) return null;

  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto ">
      
      {/* 1. TOP SECTION (Current Data) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="lg:col-span-5 relative aspect-[3/4] rounded-[2rem] overflow-hidden glass"
        >
          <Image 
            src={aboutData.imagePath} 
            alt="Amireza Rezaeeyan" 
            fill 
            className="object-cover hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl flex justify-between items-center glass">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-foreground/60">Location</p>
              <p className="font-medium text-foreground">{aboutData.location}</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse border-2 border-background" />
          </div>
        </motion.div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.h2 
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 text-foreground"
            dangerouslySetInnerHTML={{ __html: aboutData.h1 }}
          />

          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="space-y-6 text-lg text-foreground/70 font-light leading-relaxed mb-12"
          >
            {aboutData.paragraphs?.map((p: string, idx: number) => (
              <p key={idx}>{p}</p>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-4"
          >
            {aboutData.socials?.map((social: any) => {
              const Icon = BrandIcons[social.iconKey as keyof typeof BrandIcons];
              return (
                <a 
                  key={social.label} href={social.link} target="_blank" rel="noopener noreferrer"
                  className="flex glass flex-col items-center justify-center p-6 rounded-2xl hover:bg-black/10 dark:hover:bg-white/10 transition-colors group"
                >
                  <div className="mb-3 text-foreground/50 group-hover:text-foreground transition-colors">
                    {Icon ? <Icon /> : <span className="w-6 h-6 block bg-foreground/20 rounded-full" />}
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest font-medium text-foreground">{social.label}</span>
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* 2. NEW CAREER PATH TIMELINE */}
      {aboutData.careerPath && aboutData.careerPath.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-32 pt-16 border-t border-border-glass"
        >
          <div className="flex flex-col md:flex-row justify-between items-start mb-16">
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter text-foreground mb-4 md:mb-0">Career Path.</h3>
            <p className="text-foreground/60 font-mono text-sm max-w-sm md:text-right">A chronological journey of professional experience and architectural milestones.</p>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border-glass before:to-transparent">
            {aboutData.careerPath.map((career: any, index: number) => (
              <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                {/* Timeline Dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-blue-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10" />
                
                {/* Content Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-3xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                    <h4 className="font-bold text-xl text-foreground">{career.role}</h4>
                    <span className="text-xs font-mono text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full whitespace-nowrap">{career.year}</span>
                  </div>
                  <p className="text-sm font-mono text-foreground/50 uppercase tracking-widest mb-4">{career.company}</p>
                  <p className="text-foreground/70 text-sm leading-relaxed">{career.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
}