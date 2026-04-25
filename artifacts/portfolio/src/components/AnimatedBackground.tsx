import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import { interpolate } from "flubber";

const PANTHER_D =
  "M40 240 C70 215, 115 200, 165 198 L195 168 L210 182 L228 172 L246 184 L275 196 C345 180, 440 180, 545 200 C595 208, 645 226, 685 244 L760 222 Q795 215 778 252 L702 254 C685 282, 670 302, 660 318 L620 318 L640 258 L490 254 L512 318 L472 318 L450 258 C390 252, 320 252, 282 258 L268 318 L228 318 L248 256 C175 250, 100 240, 50 232 Z";

const BMW_D =
  "M40 300 L100 300 C108 278, 130 258, 170 250 L240 240 L300 208 L440 200 L555 210 L645 232 L725 252 L770 270 L778 295 L778 320 L702 320 C700 304, 686 292, 670 292 C654 292, 640 304, 638 320 L228 320 C226 304, 212 292, 196 292 C180 292, 166 304, 164 320 L40 320 Z";

interface BackgroundAnimationProps {
  onHeadlightsFlash?: () => void;
  startDelay?: number;
}

export function AnimatedBackground({
  onHeadlightsFlash,
  startDelay = 2.6,
}: BackgroundAnimationProps) {
  const morph = useMotionValue(0);
  const tx = useMotionValue(-720);
  const ty = useMotionValue(-30);
  const rot = useMotionValue(-6);
  const scale = useMotionValue(0.85);
  const strokeOpacity = useMotionValue(0);
  const fillOpacity = useMotionValue(0);
  const finalOpacity = useMotionValue(1);
  const headlights = useMotionValue(0);
  const flashOverlay = useMotionValue(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useTransform(mouseX, (v) => -v * 22);
  const parallaxY = useTransform(mouseY, (v) => -v * 14);
  const parallaxRot = useTransform(mouseX, (v) => -v * 0.6);
  const sParallaxX = useSpring(parallaxX, { stiffness: 35, damping: 18, mass: 1.2 });
  const sParallaxY = useSpring(parallaxY, { stiffness: 35, damping: 18, mass: 1.2 });
  const sParallaxRot = useSpring(parallaxRot, { stiffness: 25, damping: 22 });

  const [introDone, setIntroDone] = useState(false);

  const interpolator = useMemo(
    () => interpolate(PANTHER_D, BMW_D, { maxSegmentLength: 3 }),
    []
  );
  const d = useTransform(morph, (v) => interpolator(v));

  const bmwOnlyOpacity = useTransform(morph, [0, 0.6, 1], [0, 0.4, 1]);
  const headlightLeftOpacity = useTransform(
    [headlights, finalOpacity] as any,
    ([h, f]: any) => h * (introDone ? f : 1)
  );

  const flashOverlayBg = useTransform(
    flashOverlay,
    (v) => `radial-gradient(ellipse at 78% 60%, rgba(180,220,255,${v * 0.55}) 0%, rgba(180,220,255,${v * 0.18}) 25%, transparent 60%)`
  );

  const sequenceRanRef = useRef(false);
  const flashedRef = useRef(false);

  useEffect(() => {
    if (sequenceRanRef.current) return;
    sequenceRanRef.current = true;

    const controls: any[] = [];
    let cancelled = false;

    const run = async () => {
      await new Promise((r) => setTimeout(r, startDelay * 1000));
      if (cancelled) return;

      // Phase 1: The Predator — panther sprints in from the left
      controls.push(animate(strokeOpacity, 0.85, { duration: 0.4, ease: "easeOut" }));
      controls.push(animate(fillOpacity, 0.06, { duration: 0.4, ease: "easeOut" }));
      controls.push(animate(scale, 1, { duration: 0.6, ease: "easeOut" }));
      await animate(tx, -120, { duration: 1.1, ease: [0.16, 1, 0.3, 1] }).then();
      if (cancelled) return;

      // Phase 2: The Drift & Morph — sideways leap arcs while morphing
      const driftX = animate(tx, [-120, 80, 60], { duration: 1.1, ease: "easeInOut" });
      const driftY = animate(ty, [-30, -110, 60], { duration: 1.1, ease: "easeInOut" });
      const driftRot = animate(rot, [-6, 14, 4], { duration: 1.1, ease: "easeInOut" });
      const driftScale = animate(scale, [1, 1.08, 1.02], { duration: 1.1, ease: "easeInOut" });
      const morphAnim = animate(morph, 1, { duration: 0.95, ease: [0.7, 0, 0.3, 1], delay: 0.1 });
      controls.push(driftX, driftY, driftRot, driftScale, morphAnim);
      await Promise.all([driftX, driftY, driftRot, driftScale, morphAnim]);
      if (cancelled) return;

      // Phase 3: The Arrival — heavy spring landing
      const landX = animate(tx, 0, { type: "spring", stiffness: 220, damping: 14, mass: 1.6 });
      const landY = animate(ty, 0, { type: "spring", stiffness: 260, damping: 11, mass: 1.8 });
      const landRot = animate(rot, 0, { type: "spring", stiffness: 200, damping: 18 });
      const landScale = animate(scale, 1, { type: "spring", stiffness: 200, damping: 18 });
      controls.push(landX, landY, landRot, landScale);
      await Promise.all([landY]);
      if (cancelled) return;

      // Headlights flash
      if (!flashedRef.current) {
        flashedRef.current = true;
        onHeadlightsFlash?.();
      }
      const flashCar = animate(headlights, [0, 1, 0.85, 0.2], { duration: 0.65, ease: "easeOut" });
      const flashScreen = animate(flashOverlay, [0, 1, 0.4, 0], { duration: 0.7, ease: "easeOut" });
      controls.push(flashCar, flashScreen);
      await Promise.all([flashCar, flashScreen]);
      if (cancelled) return;

      // Fade BMW down to a 10% watermark
      const fadeCar = animate(finalOpacity, 0.1, { duration: 1.3, ease: "easeInOut" });
      const fadeStroke = animate(strokeOpacity, 0.18, { duration: 1.3, ease: "easeInOut" });
      const fadeFill = animate(fillOpacity, 0.025, { duration: 1.3, ease: "easeInOut" });
      controls.push(fadeCar, fadeStroke, fadeFill);
      await Promise.all([fadeCar, fadeStroke, fadeFill]);
      if (cancelled) return;

      setIntroDone(true);
    };

    run();

    return () => {
      cancelled = true;
      controls.forEach((c) => c?.stop?.());
    };
  }, [
    startDelay,
    onHeadlightsFlash,
    morph,
    tx,
    ty,
    rot,
    scale,
    strokeOpacity,
    fillOpacity,
    finalOpacity,
    headlights,
    flashOverlay,
  ]);

  // Mouse parallax tracking (always listening; only applied after intro done)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  const combinedX = useTransform(
    [tx, sParallaxX] as any,
    ([t, p]: any) => t + (introDone ? p : 0)
  );
  const combinedY = useTransform(
    [ty, sParallaxY] as any,
    ([t, p]: any) => t + (introDone ? p : 0)
  );
  const combinedRot = useTransform(
    [rot, sParallaxRot] as any,
    ([r, p]: any) => r + (introDone ? p : 0)
  );

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0, background: "#050505" }}
    >
      {/* Faint tactical grid */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.05,
          backgroundImage:
            "linear-gradient(to right, rgba(220,235,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,235,255,0.6) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />

      {/* Scanline */}
      <motion.div
        className="absolute inset-x-0 h-px"
        style={{ background: "rgba(200,220,255,0.08)" }}
        initial={{ top: "0%" }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
      />

      {/* Vehicle / Predator silhouette */}
      <motion.div
        className="absolute"
        style={{
          left: "50%",
          top: "50%",
          width: 920,
          height: 460,
          marginLeft: -460,
          marginTop: -230,
          x: combinedX,
          y: combinedY,
          rotate: combinedRot,
          scale,
          opacity: finalOpacity,
        }}
      >
        <svg
          viewBox="0 0 820 360"
          width="100%"
          height="100%"
          fill="none"
          style={{ overflow: "visible" }}
        >
          <defs>
            <filter id="bgGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="silverFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#dfeaff" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#90a8c8" stopOpacity="0.1" />
            </linearGradient>
            <radialGradient id="headlightGrad" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#e8f4ff" stopOpacity="1" />
              <stop offset="40%" stopColor="#a8d4ff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#3a78ff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer glow stroke */}
          <motion.path
            d={d}
            stroke="#dfeaff"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity={strokeOpacity}
            fill="url(#silverFill)"
            fillOpacity={fillOpacity}
            filter="url(#bgGlow)"
            vectorEffect="non-scaling-stroke"
          />
          {/* Inner crisp stroke */}
          <motion.path
            d={d}
            stroke="#ffffff"
            strokeWidth={0.9}
            strokeOpacity={strokeOpacity}
            fill="none"
            vectorEffect="non-scaling-stroke"
          />

          {/* Headlights — only meaningful once morphed to BMW */}
          <motion.circle
            cx={715}
            cy={258}
            r={28}
            fill="url(#headlightGrad)"
            style={{ opacity: headlightLeftOpacity, mixBlendMode: "screen" }}
          />
          <motion.circle
            cx={690}
            cy={252}
            r={20}
            fill="url(#headlightGrad)"
            style={{ opacity: headlightLeftOpacity, mixBlendMode: "screen" }}
          />
          {/* Subtle BMW detail lines that appear with the morph */}
          <motion.g style={{ opacity: bmwOnlyOpacity }}>
            <line x1={300} y1={208} x2={300} y2={290} stroke="#dfeaff" strokeOpacity="0.35" strokeWidth={0.6} vectorEffect="non-scaling-stroke" />
            <line x1={440} y1={200} x2={440} y2={290} stroke="#dfeaff" strokeOpacity="0.35" strokeWidth={0.6} vectorEffect="non-scaling-stroke" />
            <line x1={555} y1={210} x2={555} y2={290} stroke="#dfeaff" strokeOpacity="0.35" strokeWidth={0.6} vectorEffect="non-scaling-stroke" />
          </motion.g>
        </svg>

        {/* Callsign label */}
        <motion.div
          className="absolute font-mono text-[9px] tracking-[0.4em] uppercase"
          style={{
            top: "calc(100% - 18px)",
            left: "8%",
            color: "rgba(220,235,255,0.45)",
            opacity: useTransform(morph, [0.7, 1], [0, 1]),
          }}
        >
          BMW · M3 · GTR — STANDBY
        </motion.div>
      </motion.div>

      {/* Headlight flash overlay across screen */}
      <motion.div
        className="absolute inset-0"
        style={{ background: flashOverlayBg, mixBlendMode: "screen" }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(5,5,5,0.6) 70%, rgba(5,5,5,0.95) 100%)",
        }}
      />
    </div>
  );
}
