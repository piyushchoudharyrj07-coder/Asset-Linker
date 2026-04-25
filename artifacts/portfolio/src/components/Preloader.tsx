import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [text, setText] = useState("");
  const fullText = "Initiating Protocol: PIYUSH_CHOUDHARY...";
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(timer);
        setTimeout(() => setIsVisible(false), 800);
      }
    }, 40);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background text-foreground"
        >
          <div className="font-mono text-sm tracking-wider text-muted-foreground flex items-center">
            {text}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-2 h-4 bg-foreground ml-1"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
