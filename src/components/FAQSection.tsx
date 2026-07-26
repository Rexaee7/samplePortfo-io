"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

export default function FAQSection({ faqs = [] }: { faqs: any[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section className="py-32 px-6 max-w-3xl mx-auto border-t border-zinc-200 dark:border-white/5">
      <div className="text-center mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4 block">05 — Knowledge</span>
        <h2 className="text-4xl font-extrabold tracking-tighter">Common Questions</h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={faq.id} className="glass rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-6 py-6 flex items-center justify-between text-left"
            >
              <span className="font-bold pr-8">{faq.q}</span>
              <motion.div animate={{ rotate: openIndex === i ? 45 : 0 }} className="shrink-0 text-zinc-400">
                <Plus size={20} />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-zinc-500 font-light leading-relaxed border-t border-zinc-200 dark:border-white/5 pt-4">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}