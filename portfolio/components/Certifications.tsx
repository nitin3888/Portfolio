"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import certifications from "@/data/certifications";

export default function Certifications() {
  return (
    <section id="certifications" className="bg-[#070B18] py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
            Certifications
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Licenses & Certifications
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded bg-blue-500" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/20"
            >
              <div>
                <Award className="text-blue-400" size={40} />

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {cert.title}
                </h3>

                <p className="mt-3 text-gray-400">
                  {cert.issuer}
                </p>

                <span className="mt-6 inline-block rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white">
                  {cert.year}
                </span>
              </div>

              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                <ExternalLink size={18} />
                View Certificate
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}