import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import portraitImage from "@assets/ChatGPT_Image_Dec_26,_2025,_09_54_21_PM_1777133505320.png";

export function Hero() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 500], [1, 0.6]);
  const y = useTransform(scrollY, [0, 500], [0, 100]);
  
  const [subtitle, setSubtitle] = useState("");
  const fullSubtitle = "Full-Stack MERN Developer • Aspiring Defense Officer • Systems Specialist";

  useEffect(() => {
    // Start typing after preloader finishes (approx 2.5s)
    const timeout = setTimeout(() => {
      let i = 0;
      const timer = setInterval(() => {
        setSubtitle(fullSubtitle.slice(0, i));
        i++;
        if (i > fullSubtitle.length) clearInterval(timer);
      }, 50);
      return () => clearInterval(timer);
    }, 2500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 px-6">
      <motion.div 
        style={{ scale, y }}
        className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden mb-12 border border-white/10 relative z-10"
      >
        <img 
          src={portraitImage} 
          alt="Piyush Choudhary" 
          className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000"
        />
      </motion.div>

      <div className="text-center z-10 relative">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.8 }}
          className="font-serif text-5xl md:text-8xl lg:text-9xl tracking-tighter uppercase mb-6"
        >
          Piyush<br />Choudhary
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3 }}
          className="font-mono text-xs md:text-sm tracking-widest text-muted-foreground uppercase h-6"
        >
          {subtitle}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-1.5 h-3 bg-muted-foreground ml-1 align-middle"
          />
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />
    </section>
  );
}
