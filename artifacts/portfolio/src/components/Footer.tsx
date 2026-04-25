import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Twitter, Volume2, VolumeX } from "lucide-react";
import footerVideo from "@assets/When_She_s_Home_Alone_-_M4_F82_Illegal_Street_Drifting_720p_1777135896325.mp4";

export function Footer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      if (!isMuted) {
        videoRef.current.play().catch(() => {});
      }
    }
  }, [isMuted]);

  return (
    <footer className="relative isolate overflow-hidden py-32 px-6 md:px-12 lg:px-24 min-h-screen flex flex-col justify-end">
      <video
        ref={videoRef}
        src={footerVideo}
        autoPlay
        loop
        playsInline
        muted={isMuted}
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/50 -z-[5]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full flex flex-col items-center z-10 relative">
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

      <button
        type="button"
        onClick={() => setIsMuted((m) => !m)}
        aria-label={isMuted ? "Unmute background video" : "Mute background video"}
        className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-20 flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-foreground/90 hover:bg-white/10 hover:border-white/25 transition-all cursor-none shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
          {isMuted ? "Sound Off" : "Sound On"}
        </span>
      </button>
    </footer>
  );
}
