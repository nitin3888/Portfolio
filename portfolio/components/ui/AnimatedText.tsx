"use client";

import { TypeAnimation } from "react-type-animation";

export default function AnimatedText() {
  return (
    <TypeAnimation
      sequence={[
        "AI & Machine Learning Developer",
        2000,
        "Python Developer",
        2000,
        "Frontend Developer",
        2000,
        "Problem Solver",
        2000,
      ]}
      wrapper="span"
      speed={50}
      repeat={Infinity}
      className="text-xl md:text-3xl font-semibold text-blue-400"
    />
  );
}