"use client";

import { motion } from "framer-motion";

export default function Aurora() {
  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      {/* Blue */}
      <motion.div
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-120px] top-20 h-96 w-96 rounded-full bg-blue-500/30 blur-[140px]"
      />

      {/* Cyan */}
      <motion.div
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 60, -40, 0],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-120px] top-52 h-96 w-96 rounded-full bg-cyan-500/30 blur-[140px]"
      />

      {/* Purple */}
      <motion.div
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -60, 30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-120px] left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-purple-500/30 blur-[160px]"
      />
    </div>
  );
}