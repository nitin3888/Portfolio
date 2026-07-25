"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#050816]"
    >
      <div className="text-center">
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-7xl font-extrabold text-transparent"
        >
          KN
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 180 }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
          }}
          className="mx-auto mt-8 h-1 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-5 text-gray-400 tracking-[0.4em]"
        >
          LOADING...
        </motion.p>
      </div>
    </motion.div>
  );
}