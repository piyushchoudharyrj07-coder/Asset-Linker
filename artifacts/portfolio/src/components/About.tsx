import { motion } from "framer-motion";

export function About() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 overflow-hidden bg-background">
      <div className="max-w-4xl mx-auto">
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
