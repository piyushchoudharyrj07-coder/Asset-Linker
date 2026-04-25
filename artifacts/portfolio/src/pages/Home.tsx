import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { Preloader } from "@/components/Preloader";
import { Cursor } from "@/components/Cursor";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Gear } from "@/components/Gear";
import { Footer } from "@/components/Footer";

function Home() {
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

  return (
    <main className="bg-background text-foreground selection:bg-foreground selection:text-background">
      <Preloader />
      <Cursor />
      
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Gear />
      <Footer />
    </main>
  );
}

export default Home;
