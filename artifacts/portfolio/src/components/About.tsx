import { motion } from "framer-motion";
import armyVideo from "@assets/Special_Forces_Motivation_(HD)_480p_1777136393095.mp4";

export function About() {
  return (
    <section className="relative overflow-hidden isolate py-32 px-6 md:px-12 lg:px-24">
      <video
        src={armyVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[5px] -z-[5]" />

      <div className="max-w-4xl mx-auto relative">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="font-mono text-sm tracking-widest text-muted-foreground uppercase mb-12"
        >
          // 01. The Story
        </motion.h2>

        <div className="space-y-8 font-serif text-2xl md:text-3xl lg:text-4xl leading-relaxed text-foreground/90">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            I combine military-grade discipline with a passion for writing clean, efficient code and a deep understanding of hardware architecture.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-muted-foreground"
          >
            Currently preparing for the NDA, I approach engineering with the same tactical mindset required for defense—deliberate, strategic, and resilient under pressure. Every system I build is designed not just to function, but to endure.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground"
          >
            Based in Jodhpur, Rajasthan, my work spans the full MERN stack to hardware optimization, ensuring that software and systems operate in perfect synthesis.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
