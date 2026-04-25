import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { Preloader } from "@/components/Preloader";
import { Cursor } from "@/components/Cursor";
import { VideoBackground } from "@/components/VideoBackground";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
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
    <main
      className="relative text-foreground selection:bg-foreground selection:text-background"
      style={{ background: "transparent" }}
    >
      <VideoBackground />
      <Preloader />
      <Cursor />

      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Footer />
      </div>
    </main>
  );
}

export default Home;
