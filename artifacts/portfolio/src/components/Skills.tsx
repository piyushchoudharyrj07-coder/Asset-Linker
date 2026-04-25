import { motion } from "framer-motion";

export function Skills() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 overflow-hidden bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="font-mono text-sm tracking-widest text-muted-foreground uppercase mb-12"
        >
          // 02. Core Competencies
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="glass rounded-2xl p-8 flex flex-col justify-between md:col-span-2 group"
          >
            <div className="font-mono text-xs text-muted-foreground">01</div>
            <div>
              <h3 className="font-serif text-3xl mb-4">Web Engineering</h3>
              <p className="text-muted-foreground font-sans">MERN Stack, React, Node.js, Socket.io</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="glass rounded-2xl p-8 flex flex-col justify-between"
          >
            <div className="font-mono text-xs text-muted-foreground">02</div>
            <div>
              <h3 className="font-serif text-2xl mb-4">Cybersecurity</h3>
              <p className="text-muted-foreground font-sans">OpSec, Secure Authentication</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass rounded-2xl p-8 flex flex-col justify-between md:col-span-3"
          >
            <div className="font-mono text-xs text-muted-foreground">03</div>
            <div>
              <h3 className="font-serif text-3xl mb-4">Hardware Architecture</h3>
              <p className="text-muted-foreground font-sans">PC Building, Bottleneck Optimization</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
