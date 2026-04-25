import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "@studio-freight/lenis";
import { Preloader } from "@/components/Preloader";
import { Cursor } from "@/components/Cursor";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";

function Home() {
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleHeadlightsFlash = useCallback(() => {
    setContentReady(true);
  }, []);

  return (
    <main className="relative text-foreground selection:bg-foreground selection:text-background" style={{ background: "transparent" }}>
      <Preloader />
      <Cursor />
      <AnimatedBackground onHeadlightsFlash={handleHeadlightsFlash} />

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
        animate={
          contentReady
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 24, filter: "blur(10px)" }
        }
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Footer />
      </motion.div>
    </main>
  );
}

export default Home;
