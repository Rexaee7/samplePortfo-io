"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { sendClientMessage } from "@/app/actions/contact";
import { toast } from "sonner";

// Accept the dynamic plans array as a prop
export default function BookingGateway({ plans = [] }: { plans: any[] }) {
  const [isLoading, setIsLoading] = useState(false);
  
  // Default to the highlighted plan, or the first plan if none is highlighted
  const defaultPlanId = plans.find(p => p.highlight)?.id || plans[0]?.id || "";
  const [selectedPlan, setSelectedPlan] = useState(defaultPlanId);

  useEffect(() => {
    const handlePlanSelected = (e: any) => setSelectedPlan(e.detail);
    window.addEventListener("planSelected", handlePlanSelected);
    return () => window.removeEventListener("planSelected", handlePlanSelected);
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const planId = formData.get("plan");
    const originalContent = formData.get("content");
    
    // Find the actual name of the plan to send in the email, rather than the UUID
    const planName = plans.find(p => p.id === planId)?.name || "Unknown Plan";

    formData.set("content", `[Plan Selected: ${planName}]\n\n${originalContent}`);

    const result = await sendClientMessage(formData);
    setIsLoading(false);

    if (result.success) {
      toast.success("Architecture brief transmitted securely.");
      (event.target as HTMLFormElement).reset();
    } else {
      toast.error(result.error || "Transmission failed.");
    }
  }

  return (
    <section id="booking" className="py-24 relative border-t border-black/10 dark:border-zinc-800 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-zinc-800 mb-6">
            <Lock size={14} className="text-blue-500" />
            <span className="text-xs font-mono tracking-widest text-foreground/70 uppercase">Encrypted Channel</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">Initiate Protocol.</h2>
          <p className="text-foreground/60 text-sm max-w-lg mx-auto">Submit your project architecture brief. Only high-end deployments and serious inquiries will be reviewed.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass relative w-full rounded-[2rem] p-8 md:p-12"
        >
          <form className="space-y-8 max-w-2xl mx-auto w-full" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-mono uppercase tracking-widest text-foreground/60 block">Name / Organization</label>
                <input type="text" name="name" required className="w-full glass rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all text-foreground" />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-mono uppercase tracking-widest text-foreground/60 block">Direct Email</label>
                <input type="email" name="email" required className="w-full glass rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all text-foreground" />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-widest text-foreground/60 block">Target Architecture</label>
              <select 
                name="plan" 
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="w-full glass rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all text-foreground appearance-none cursor-pointer"
              >
                {/* Dynamically render options from the database */}
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id} className="bg-black text-white">
                    {plan.name} ({plan.price})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-widest text-foreground/60 block">Project Blueprint</label>
              <textarea name="content" rows={5} required placeholder="Detail your logic, required stack, and timeline..." className="w-full glass rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all text-foreground resize-none" />
            </div>
            
            <button type="submit" disabled={isLoading} className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white py-5 rounded-xl font-bold hover:bg-blue-500 transition-transform hover:scale-[1.02] group disabled:opacity-50">
              {isLoading ? <Loader2 size={20} className="animate-spin" /> : <>Transmit Application <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}