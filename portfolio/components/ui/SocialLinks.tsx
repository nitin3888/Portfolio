"use client";

import { FaGithub, FaLinkedin, FaLaptopCode } from "react-icons/fa";
import social from "@/data/social";

export default function SocialLinks() {
  return (
    <div className="flex gap-5 mt-8 text-2xl">
      <a
        href={social.github}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-400 transition"
      >
        <FaGithub />
      </a>

      <a
        href={social.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-400 transition"
      >
        <FaLinkedin />
      </a>

      <a
        href={social.leetcode}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-400 transition"
      >
        <FaLaptopCode />
      </a>
    </div>
  );
}