"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function RevealEngine({ 
  children, 
  delay = 0 
}: { 
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }} // Triggers right before it enters the screen
      transition={{ 
        duration: 0.8, 
        delay: delay,
        ease: [0.22, 1, 0.36, 1] // Custom Apple-style fluid easing curve
      }}
      className="w-full relative z-10"
    >
      {children}
    </motion.div>
  );
}