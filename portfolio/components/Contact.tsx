"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin, FaLaptopCode } from "react-icons/fa";

import personal from "@/data/personal";
import social from "@/data/social";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#050816] py-28"
    >
      <div className="mx-auto max-w-6xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="uppercase tracking-[0.3em] text-blue-400 font-semibold">
            Contact
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Let's Connect
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded bg-blue-500" />

          <p className="mt-8 text-lg text-gray-400 max-w-2xl mx-auto">
            I'm always interested in discussing Artificial Intelligence,
            Machine Learning, software development, internships, and exciting
            opportunities.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >

          {/* Email */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center hover:border-blue-500 transition-all">

            <Mail
              size={36}
              className="mx-auto text-blue-400"
            />

            <h3 className="mt-5 text-xl font-semibold">
              Email
            </h3>

            <p className="mt-3 text-gray-400 break-all">
              {personal.email}
            </p>

          </div>

          {/* Phone */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center hover:border-blue-500 transition-all">

            <Phone
              size={36}
              className="mx-auto text-blue-400"
            />

            <h3 className="mt-5 text-xl font-semibold">
              Phone
            </h3>

            <p className="mt-3 text-gray-400">
              {personal.phone}
            </p>

          </div>

          {/* Location */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center hover:border-blue-500 transition-all">

            <MapPin
              size={36}
              className="mx-auto text-blue-400"
            />

            <h3 className="mt-5 text-xl font-semibold">
              Location
            </h3>

            <p className="mt-3 text-gray-400">
              {personal.location}
            </p>

          </div>

        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 flex justify-center gap-8"
        >

          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white/5 p-5 hover:bg-blue-600 transition"
          >
            <FaGithub size={28} />
          </a>

          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white/5 p-5 hover:bg-blue-600 transition"
          >
            <FaLinkedin size={28} />
          </a>

          <a
            href={social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white/5 p-5 hover:bg-blue-600 transition"
          >
            <FaLaptopCode size={28} />
          </a>

        </motion.div>

      </div>
    </section>
  );
}