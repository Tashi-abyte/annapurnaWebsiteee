import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const LoadingScreen = ({ children }: { children?: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Standard 2.5s delay to ensure assets are "ready" visually
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              filter: "blur(10px)",
              transition: { duration: 0.8, ease: "easeInOut" },
            }}
            className="fixed inset-0 z-9999 flex items-center justify-center bg-neutral-950"
          >
            <div className="relative flex flex-col items-center">
              {/* Central Brand Name */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-6xl font-heading font-bold text-white tracking-tighter"
              >
                Annapurna<span className="text-blue-500">Byte</span>
              </motion.div>

              {/* Minimal Progress Bar */}
              <div className="mt-6 w-48 h-0.5 bg-white/5 overflow-hidden rounded-full">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  className="h-full w-full bg-linear-to-r from-blue-600 to-blue-400"
                />
              </div>

              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="mt-4 text-[10px] uppercase tracking-[0.4em] text-white/90 font-medium"
              >
                Scaling Excellence
              </motion.p>
            </div>

            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-75 h-75 bg-blue-600/10 blur-[100px] rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* The rest of the website content */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {children}
        </motion.div>
      )}

      {/* If you want the content to be present but hidden while loading */}
      {isLoading && <div className="opacity-0">{children}</div>}
    </>
  );
};
