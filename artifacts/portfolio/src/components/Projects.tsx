import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React from "react";

const TiltCard = ({ title, desc, tag }: { title: string, desc: string, tag: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
      className="relative h-[400px] w-full rounded-xl glass border border-white/5 cursor-none"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-0 p-8 flex flex-col justify-between"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{tag}</span>
        <div>
          <h3 className="font-serif text-3xl mb-4">{title}</h3>
          <p className="text-muted-foreground">{desc}</p>
        </div>
      </div>
    </motion.div>
  );
};

export function Projects() {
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
          // 03. Selected Operations
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 [perspective:1000px]">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <TiltCard 
              title="Real-Time MERN Chat Application" 
              desc="Engineered a high-performance, low-latency communication system utilizing Socket.io for instantaneous message delivery and robust architecture." 
              tag="Web Socket" 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:mt-24"
          >
            <TiltCard 
              title="Hardware Valuation Engine" 
              desc="A complex system for analyzing and pricing hardware components, evaluating bottlenecks and performance metrics." 
              tag="System Design" 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
