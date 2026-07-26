"use client";

export default function FooterContact({ settings }: { settings: any }) {
  return (
    <footer id="contact" className="relative glass rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-8">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-background border border-black/10 dark:border-white/10 text-xs font-mono uppercase tracking-widest text-foreground/70 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Available for Deployment
          </div>
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] mb-12 text-foreground">
            Let's build <br className="hidden md:block" />
            <span className="text-foreground/50">the future.</span>
          </h2>
          
          <p className="text-xs font-mono text-foreground/60 uppercase tracking-widest mb-4">Direct Encrypted Line</p>
          <a href="mailto:Amirreza.Rezaeian.Dev@gmail.com" className="text-1xl md:text-3xl font-medium text-foreground hover:text-blue-500 transition-colors">
            Amirreza.Rezaeian.Dev@gmail.com
          </a>
        </div>

        <div className="flex justify-center border-t border-black/10 dark:border-white/10 pt-10 pb-4 overflow-hidden relative">
          {/* DYNAMIC SIGNATURE (from Settings) */}
          <h1 className="text-[14vw] font-black tracking-tighter leading-none text-foreground/5 select-none text-center uppercase">
            {settings?.developerName || "AMIREZA"}
          </h1>
          
          <div className="absolute bottom-4 left-0 right-0 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs font-mono uppercase tracking-widest text-foreground/60">
            
            {/* DYNAMIC COPYRIGHT (from Settings) */}
            <p>{settings?.copyrightText || `© ${new Date().getFullYear()} Amireza Rezaeeyan.`}</p>
            
            <div className="flex gap-4 md:gap-6 mt-4 md:mt-0">
              <a href="https://t.me/RexaeeDev" className="hover:text-foreground transition-colors">Telegram</a>
              <a href="https://www.linkedin.com/in/rexaeedev?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="hover:text-foreground transition-colors">LinkedIn</a>
              <a href="https://github.com/Rexaee7" className="hover:text-foreground transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}