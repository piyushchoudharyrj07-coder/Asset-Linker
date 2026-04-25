import { motion } from "framer-motion";
import { Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-32 px-6 md:px-12 lg:px-24 overflow-hidden bg-[#020202] relative min-h-screen flex flex-col justify-end">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto w-full flex flex-col items-center z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: "spring" }}
          className="font-serif text-6xl md:text-[8rem] lg:text-[10rem] tracking-tighter uppercase leading-none text-center mb-12 hover:text-white/80 transition-colors"
        >
          Let's Build
        </motion.h2>

        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-12">
          <div className="font-mono text-sm text-muted-foreground uppercase tracking-widest text-center md:text-left">
            <p>Location</p>
            <p className="text-foreground mt-1">Jodhpur, Rajasthan, India</p>
          </div>

          <div className="flex gap-6">
            <a 
              href="https://instagram.com/piyushchoudhary084" 
              target="_blank" 
              rel="noreferrer"
              className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors cursor-none group"
            >
              <Instagram className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>
            <a 
              href="https://x.com/piyush007084" 
              target="_blank" 
              rel="noreferrer"
              className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors cursor-none group"
            >
              <Twitter className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>
          </div>

          <div className="font-mono text-xs text-muted-foreground text-center md:text-right uppercase">
            <p>© {new Date().getFullYear()} Piyush Choudhary</p>
            <p className="mt-1">All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
