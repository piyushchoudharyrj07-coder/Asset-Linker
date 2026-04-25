import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const tharPath =
  "M10 60 L25 60 L35 42 L70 38 L120 36 L165 38 L190 42 L210 60 L240 60 L240 72 L228 72 C226 80 218 86 210 86 C202 86 194 80 192 72 L60 72 C58 80 50 86 42 86 C34 86 26 80 24 72 L10 72 Z M40 60 L60 44 L120 42 L168 44 L185 60 Z M105 42 L105 60 M135 42 L135 60";

const bmwPath =
  "M5 55 L20 55 L40 32 L90 26 L160 24 L210 28 L235 38 L255 55 L268 55 L268 66 L256 66 C254 74 246 80 238 80 C230 80 222 74 220 66 L60 66 C58 74 50 80 42 80 C34 80 26 74 24 66 L5 66 Z M48 52 L70 34 L150 30 L200 32 L222 52 Z M95 30 L95 52 M135 30 L135 52 M175 30 L175 52";

const triumphPath =
  "M15 70 L40 70 L55 55 L75 45 L100 38 L130 35 L155 38 L180 45 L195 55 L215 65 L240 70 L240 78 L220 78 C218 86 210 92 202 92 C194 92 186 86 184 78 L80 78 C78 86 70 92 62 92 C54 92 46 86 44 78 L15 78 Z M70 55 L100 42 L150 40 L185 50 L155 65 L95 65 Z M120 42 L130 65 M105 60 L155 60";

interface VehicleProps {
  d: string;
  width: number;
  height: number;
  baseX: number;
  baseY: number;
  parallax: number;
  rotateRange: number;
  delay: number;
  duration: number;
  mouseX: any;
  mouseY: any;
  label: string;
  scale: number;
}

function Vehicle({
  d,
  width,
  height,
  baseX,
  baseY,
  parallax,
  rotateRange,
  delay,
  duration,
  mouseX,
  mouseY,
  label,
  scale,
}: VehicleProps) {
  const tx = useTransform(mouseX, (v: number) => -v * parallax);
  const ty = useTransform(mouseY, (v: number) => -v * parallax * 0.6);
  const rot = useTransform(mouseX, (v: number) => -v * rotateRange);

  const sx = useSpring(tx, { stiffness: 40, damping: 18, mass: 1.2 });
  const sy = useSpring(ty, { stiffness: 35, damping: 20, mass: 1.4 });
  const srot = useSpring(rot, { stiffness: 25, damping: 22, mass: 1.6 });

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${baseX}%`,
        top: `${baseY}%`,
        x: sx,
        y: sy,
        rotate: srot,
        width,
        height,
      }}
      initial={{ opacity: 0, filter: "blur(8px)" }}
      animate={{
        opacity: [0, 0.18, 0.06, 0.22, 0.1, 0.2],
        filter: [
          "blur(8px)",
          "blur(0.4px)",
          "blur(2px)",
          "blur(0.6px)",
          "blur(1.5px)",
          "blur(0.8px)",
        ],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    >
      <svg
        viewBox="0 0 280 100"
        width="100%"
        height="100%"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-foreground/70"
        style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
      >
        <path d={d} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute -bottom-3 left-0 font-mono text-[8px] tracking-[0.3em] uppercase text-foreground/30 whitespace-nowrap">
        {label}
      </div>
    </motion.div>
  );
}

export function AnimatedBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx * 100);
      mouseY.set(ny * 100);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          color: "hsl(var(--foreground))",
        }}
      />

      {/* Scanline shimmer */}
      <motion.div
        className="absolute inset-x-0 h-px bg-foreground/10"
        initial={{ top: "0%" }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />

      {/* Vehicles */}
      <Vehicle
        d={tharPath}
        width={420}
        height={150}
        baseX={8}
        baseY={18}
        parallax={1.4}
        rotateRange={0.04}
        delay={0}
        duration={5.2}
        mouseX={mouseX}
        mouseY={mouseY}
        label="MAHINDRA · THAR · 4X4"
        scale={1}
      />

      <Vehicle
        d={bmwPath}
        width={520}
        height={180}
        baseX={55}
        baseY={62}
        parallax={2.2}
        rotateRange={0.06}
        delay={1.1}
        duration={6.8}
        mouseX={mouseX}
        mouseY={mouseY}
        label="BMW · M3 · GTR"
        scale={1.1}
      />

      <Vehicle
        d={triumphPath}
        width={360}
        height={140}
        baseX={68}
        baseY={12}
        parallax={1.7}
        rotateRange={0.05}
        delay={2.4}
        duration={5.8}
        mouseX={mouseX}
        mouseY={mouseY}
        label="TRIUMPH · ROCKET · 3"
        scale={0.95}
      />

      <Vehicle
        d={tharPath}
        width={300}
        height={110}
        baseX={28}
        baseY={78}
        parallax={2.6}
        rotateRange={0.08}
        delay={3.2}
        duration={7.4}
        mouseX={mouseX}
        mouseY={mouseY}
        label="ALPHA · 01"
        scale={0.85}
      />

      <Vehicle
        d={bmwPath}
        width={280}
        height={100}
        baseX={78}
        baseY={84}
        parallax={3.1}
        rotateRange={0.07}
        delay={4.5}
        duration={6.2}
        mouseX={mouseX}
        mouseY={mouseY}
        label="GTR · NIGHT · OPS"
        scale={0.8}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_85%)]" />
    </div>
  );
}
