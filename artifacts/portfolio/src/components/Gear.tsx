import { motion } from "framer-motion";

export function Gear() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 overflow-hidden bg-background border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="font-mono text-sm tracking-widest text-muted-foreground uppercase mb-12"
        >
          // 04. Technical Specs & Gear
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-white/10 p-8 rounded-xl bg-white/[0.02]"
            >
              <h3 className="font-serif text-2xl mb-6 border-b border-white/10 pb-4">Hardware Profile</h3>
              <ul className="space-y-4 font-mono text-sm">
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Processor</span>
                  <span>Intel Core i3 10th Gen</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Memory</span>
                  <span>DDR4 RAM</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Architecture</span>
                  <span>x64 / Optimized</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-green-500">Operational</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
            >
              <img src="/images/thar.png" alt="Thar 4x4 Tactical" className="w-full h-full object-cover" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[4/5] rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 md:-mt-12"
            >
              <img src="/images/bmw.png" alt="BMW Cinematic" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
