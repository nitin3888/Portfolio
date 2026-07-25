"use client";

import { AuroraBackground } from "@/components/ui/aurora-background";
import { Spotlight } from "@/components/ui/spotlight";
import { ShootingStars } from "@/components/ui/shooting-stars";
import Aurora from "@/components/ui/Aurora";
export default function Background() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      {/* Aurora */}
      <AuroraBackground
        className="absolute inset-0 h-screen w-screen bg-[#020617]"
        showRadialGradient={true}
      >
        <></>
      </AuroraBackground>

      {/* Left Spotlight */}
      <Spotlight
        className="-top-40 left-0 md:left-60"
        fill="#2563eb"
      />

      {/* Right Spotlight */}
      <Spotlight
        className="top-10 right-0 rotate-180"
        fill="#06b6d4"
      />

      {/* Shooting Stars */}
      <ShootingStars
        minSpeed={15}
        maxSpeed={35}
        starColor="#ffffff"
        trailColor="#3b82f6"
        className="absolute inset-0"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
}