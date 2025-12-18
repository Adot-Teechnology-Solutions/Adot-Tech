"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Page Load Animation Overlay */}
        <motion.div
          className="fixed inset-0 z-[100] bg-midnight-950 pointer-events-none"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 1, ease: [0.87, 0, 0.13, 1], delay: 0.2 }}
          style={{ transformOrigin: "top" }}
        />

        {/* Radiant accent line */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 z-[101] bg-gradient-to-r from-radiant-400 via-nurture-500 to-growth-400 pointer-events-none"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{
            duration: 1.5,
            ease: [0.16, 1, 0.3, 1],
            times: [0, 0.4, 0.6, 1],
          }}
          style={{ transformOrigin: "left" }}
        />

        {children}
      </motion.div>
    </AnimatePresence>
  );
}

