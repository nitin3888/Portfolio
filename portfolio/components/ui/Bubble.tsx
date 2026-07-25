"use client";

import { motion } from "framer-motion";

const bubbles = [
  { size: 80, left: "10%", duration: 12, delay: 0 },
  { size: 50, left: "25%", duration: 18, delay: 2 },
  { size: 120, left: "45%", duration: 20, delay: 4 },
  { size: 70, left: "65%", duration: 15, delay: 1 },
  { size: 90, left: "82%", duration: 22, delay: 3 },
  { size: 60, left: "92%", duration: 16, delay: 5 },
];

export default function Bubbles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {bubbles.map((bubble, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full bg-blue-400/20 backdrop-blur-md"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.left,
            bottom: "-120px",
          }}
          animate={{
            y: [-50, -900],
            x: [0, 40, -30, 20, 0],
            opacity: [0, 0.7, 0.4, 0],
            scale: [0.8, 1.1, 1],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            delay: bubble.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}