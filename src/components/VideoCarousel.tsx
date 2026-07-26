"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Play } from "lucide-react";

const VIDEOS = [
  { id: 1, title: "Personal Introduction", category: "About Me", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop" },
  { id: 2, title: "Saman DeFi Architecture", category: "Web3 Project", image: "https://images.unsplash.com/photo-1639762681485-074b7f4ec674?q=80&w=2000&auto=format&fit=crop" },
  { id: 3, title: "Custom CMS Walkthrough", category: "Engineering", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop" },
  { id: 4, title: "Neon DB & Prisma", category: "Backend", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop" },
];

export default function VideoCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  return (
    <section className="py-32 overflow-hidden border-b border-zinc-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Featured Media</h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light max-w-md">Swipe through deep dives into my architecture, Web3 logic, and engineering process.</p>
        </div>
        <div className="hidden md:block text-xs font-mono tracking-widest uppercase text-zinc-400">
          [ Drag to Explore ]
        </div>
      </div>

      <motion.div ref={carouselRef} className="cursor-grab active:cursor-grabbing overflow-hidden pl-6 md:pl-12 lg:pl-[max(1.5rem,calc((100vw-80rem)/2))]">
        <motion.div 
          drag="x" 
          dragConstraints={{ right: 0, left: -width }} 
          className="flex gap-6 w-max pr-6"
        >
          {VIDEOS.map((video) => (
            <motion.div 
              key={video.id}
              className="relative w-[300px] md:w-[450px] aspect-[4/5] md:aspect-video rounded-3xl overflow-hidden group bg-zinc-100 dark:bg-zinc-900"
            >
              <img 
                src={video.image} 
                alt={video.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
                draggable="false"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-16 h-16 glass rounded-full flex items-center justify-center text-white backdrop-blur-md bg-white/10">
                  <Play fill="white" size={24} className="ml-1" />
                </div>
              </div>

              {/* Text Info */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-mono uppercase tracking-wider mb-3 border border-white/10">
                  {video.category}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">{video.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}