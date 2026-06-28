import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

const EASE = [0.76, 0, 0.24, 1] as const;

// Curtain — drops on exit, hidden on enter
const curtainVariants = {
  initial: { scaleY: 0 },
  animate: { scaleY: 0 },
  exit: {
    scaleY: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

// Outer page wrapper — slight scale + fade
const pageVariants = {
  initial: {
    opacity: 0,
    scale: 0.96,
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: EASE,
    },
  },
  exit: {
    opacity: 0,
    scale: 1.02,
    filter: "blur(4px)",
    transition: {
      duration: 0.3,
      ease: EASE,
    },
  },
};

// Sliding line that sweeps across the top on enter
const lineVariants = {
  initial: { scaleX: 0, originX: 0 },
  animate: {
    scaleX: [0, 1, 1, 0],
    originX: [0, 0, 1, 1],
    transition: {
      duration: 0.8,
      ease: EASE,
      times: [0, 0.4, 0.6, 1],
    },
  },
  exit: { scaleX: 0 },
};

// Word-by-word stagger for any h1 on the page (optional utility)
export const AnimatedHeading = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const words = text.split(" ");
  return (
    <h1 className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: EASE }}
          style={{ display: "inline-block", marginRight: "0.25em" }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
};

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        style={{ position: "relative", overflow: "hidden" }}
      >
        {/* Top sweep line */}
        <motion.div
          variants={lineVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: "#4285F4",
            zIndex: 10000,
            pointerEvents: "none",
            transformOrigin: "left",
          }}
        />

        {/* Page content with scale + blur reveal */}
        <motion.div
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>

        {/* Black curtain — drops on exit only */}
        <motion.div
          variants={curtainVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{
            position: "fixed",
            inset: 0,
            background: "#0B1121",
            zIndex: 9999,
            pointerEvents: "none",
            transformOrigin: "top",
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
};
