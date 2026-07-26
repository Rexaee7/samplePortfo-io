"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShieldCheck, Quote, Plus, X, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { toast } from "sonner";
import { submitClientReview } from "@/app/actions/review";
import { supabase } from "@/lib/supabase";

export default function ClientReviews() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rating, setRating] = useState(5);
  const [realReviews, setRealReviews] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);
  
  // The Pagination Engine
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    setMounted(true);
    const fetchReviews = async () => {
      const { data } = await supabase
        .from('Review')
        .select('*')
        .eq('isVerified', true)
        .order('createdAt', { ascending: false });
      if (data) setRealReviews(data);
    };
    fetchReviews();
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => { 
      document.documentElement.style.overflow = '';
      document.body.style.overflow = ''; 
    };
  }, [isModalOpen]);

  async function handleReviewSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await submitClientReview(formData);
    
    setIsLoading(false);

    if (result.success) {
      toast.success("Endorsement submitted for verification.");
      setIsModalOpen(false);
      setRating(5);
      (e.target as HTMLFormElement).reset();
    } else {
      toast.error(result.error || "Transmission failed.");
    }
  }

  // Slice the array based on visible state
  const displayedReviews = realReviews.slice(0, visibleCount);

  return (
    <section className="py-24 relative overflow-hidden bg-background transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/[0.02] mb-6">
              <ShieldCheck size={16} className="text-blue-600 dark:text-blue-500" />
              <span className="text-xs font-mono tracking-widest text-foreground/70 uppercase">Verified Deployments</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">Client Endorsements.</h2>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex glass items-center gap-2 px-6 py-3 text-foreground hover:bg-black/10 dark:hover:bg-white/[0.05] rounded-xl transition-colors font-medium text-sm shrink-0"
          >
            <Plus size={16} /> Submit Endorsement
          </button>
        </div>

        {/* ADDED layout TO SMOOTHLY ANIMATE THE GRID CONTAINER HEIGHT */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {realReviews.length === 0 ? (
            <p className="text-foreground/50 col-span-3">No verified endorsements yet. Be the first.</p>
          ) : (
            /* ADDED ANIMATE PRESENCE HERE */
            <AnimatePresence>
              {displayedReviews.map((review, i) => (
                <motion.div 
                  layout /* ANIMATES POSITION CHANGES */
                  key={review.id} 
                  initial={{ opacity: 0, y: 20, scale: 0.95 }} 
                  animate={{ opacity: 1, y: 0, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }} /* ANIMATES DELETION / COLLAPSING */
                  transition={{ duration: 0.4 }} 
                  className="glass p-8 rounded-[2rem] relative group transition-colors flex flex-col shadow-lg dark:shadow-none backdrop-blur-xl"
                >
                  <Quote size={40} className="absolute top-6 right-6 text-foreground/5 group-hover:text-blue-500/10 transition-colors" />
                  <div className="flex gap-1 mb-6">
                    {[...Array(review.rating)].map((_, index) => <Star key={index} size={16} className="fill-blue-600 text-blue-600 dark:fill-blue-500 dark:text-blue-500" />)}
                  </div>
                  <p className="text-foreground/80 text-sm leading-relaxed mb-8 flex-1">"{review.content}"</p>
                  <div>
                    <h4 className="font-bold text-foreground tracking-tight">{review.name}</h4>
                    <p className="text-xs font-mono text-foreground/50 uppercase tracking-widest">{review.role}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </motion.div>

        {/* The Sleek Pagination Controls */}
        {realReviews.length > 3 && (
          <motion.div layout className="mt-12 flex justify-center">
            {visibleCount < realReviews.length ? (
              <button 
                onClick={() => setVisibleCount(prev => prev + 3)}
                className="flex items-center gap-2 px-8 py-4 rounded-full border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 transition-colors font-bold text-sm"
              >
                Load More <ChevronDown size={18} />
              </button>
            ) : (
              <button 
                onClick={() => setVisibleCount(3)}
                className="flex items-center gap-2 px-8 py-4 rounded-full border border-zinc-500/30 text-zinc-500 hover:bg-zinc-500/10 transition-colors font-bold text-sm"
              >
                Collapse List <ChevronUp size={18} />
              </button>
            )}
          </motion.div>
        )}
      </div>

      {mounted && createPortal(
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="glass relative w-full max-w-lg bg-background border border-border rounded-[2rem] p-8 shadow-2xl">
                <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-foreground/50 hover:text-foreground transition-colors"><X size={20} /></button>
                <h3 className="text-2xl font-bold text-foreground mb-2">Submit Endorsement</h3>
                <p className="text-foreground/60 text-sm mb-8">Your review will be published upon verification.</p>
                
                <form className="space-y-4" onSubmit={handleReviewSubmit}>
                  <div>
                    <label className="text-xs font-mono uppercase text-blue-600 dark:text-blue-400 pl-1 font-bold block mb-2">Project Rating</label>
                    <div className="flex gap-2 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={24} onClick={() => setRating(star)} className={`cursor-pointer transition-colors ${rating >= star ? 'fill-blue-600 text-blue-600 dark:fill-blue-500 dark:text-blue-500' : 'text-foreground/20 dark:text-white/20'}`} />
                      ))}
                    </div>
                    <input type="hidden" name="rating" value={rating} />
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase text-blue-600 dark:text-blue-400 pl-1 font-bold block mb-2">Name / Company</label>
                    <input type="text" name="name" required className="w-full glass rounded-xl px-4 py-4 focus:outline-none focus:border-blue-500 text-foreground font-mono text-sm" />
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase text-blue-600 dark:text-blue-400 pl-1 font-bold block mb-2">Project Role</label>
                    <input type="text" name="role" required className="w-full glass rounded-xl px-4 py-4 focus:outline-none focus:border-blue-500 text-foreground font-mono text-sm" />
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase text-blue-600 dark:text-blue-400 pl-1 font-bold block mb-2">Endorsement</label>
                    <textarea rows={4} name="content" required className="w-full glass rounded-xl px-4 py-4 focus:outline-none focus:border-blue-500 text-foreground resize-none font-mono text-sm" />
                  </div>
                  <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl mt-4 transition-colors disabled:opacity-50 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                    {isLoading ? <Loader2 size={20} className="animate-spin" /> : "Submit to Queue"}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}