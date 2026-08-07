"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

import personal from "@/data/personal";

import AnimatedText from "./ui/AnimatedText";
import SocialLinks from "./ui/SocialLinks";
import StatCard from "./ui/StatCard";
import Button from "./ui/Button";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-28 pb-20">
        <div className="grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-lg font-medium text-blue-400">
              👋 Hello, I'm
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              {personal.name}
            </h1>

            <div className="mt-6">
              <AnimatedText />
            </div>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              {personal.subtitle}
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="#projects">
                🚀 View Projects
              </Button>

              <Button
                href="/resume.pdf"
                variant="secondary"
                download
              >
                <FaDownload className="mr-2 inline-block" />
                Download Resume
              </Button>
            </div>

            <SocialLinks />
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-3xl" />

              {/* Image */}
              <div className="relative h-80 w-80 overflow-hidden rounded-full border-4 border-blue-500 shadow-2xl md:h-96 md:w-96">
                <Image
                   src={personal.image}
                   alt={personal.name}
                   fill
                   priority
                   sizes="(max-width: 768px) 320px, 384px"
                   className="object-cover"
                />
              </div>

              {/* Floating Tech Badges */}
              <div className="absolute -top-5 -left-10 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
                Python
              </div>

              <div className="absolute top-8 -right-10 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
                React
              </div>

              <div className="absolute bottom-16 -left-12 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
                Machine Learning
              </div>

              <div className="absolute bottom-3 right-0 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
                Next.js
              </div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <StatCard title="CGPA" value="8.45" />
          <StatCard title="Projects" value="2+" />
          <StatCard title="Certifications" value="3+" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="pb-8 text-center text-gray-400 animate-bounce">
        ↓ Scroll
      </div>
    </section>
  );
}