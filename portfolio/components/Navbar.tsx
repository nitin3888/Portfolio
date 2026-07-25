"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import personal from "@/data/personal";
import useActiveSection from "@/hooks/useActiveSection";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const activeSection = useActiveSection();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-black/40 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#home"
          className="text-2xl font-bold tracking-tight"
        >
          <span className="text-blue-500">
            {personal.name.split(" ")[0]}
          </span>
          .
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const id = link.href.replace("#", "");

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative transition-all duration-300 ${
                  activeSection === id
                    ? "text-blue-400"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.name}

                {activeSection === id && (
                  <span className="absolute left-0 -bottom-2 h-[2px] w-full rounded-full bg-blue-500" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Resume */}
        <Link
          href={personal.resume}
          className="hidden md:inline-flex rounded-full bg-blue-600 px-5 py-2 font-medium transition hover:bg-blue-700"
        >
          Resume
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-black/90 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-5 p-6">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg hover:text-blue-400"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href={personal.resume}
              className="rounded-full bg-blue-600 px-5 py-2 text-center"
            >
              Resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}