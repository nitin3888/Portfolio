"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import certifications from "@/data/certifications";

export default function Certifications() {
  return (
    <section id="certifications" className="bg-[#070B18] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-blue-400 font-semibold">
            Certifications
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Licenses & Certifications
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded bg-blue-500" />
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl hover:border-blue-500 transition"
            >
              <Award className="text-blue-400" size={40} />

              <h3 className="mt-6 text-2xl font-bold">
                {cert.title}
              </h3>

              <p className="mt-3 text-gray-400">
                {cert.issuer}
              </p>

              <span className="mt-6 inline-block rounded-full bg-blue-600 px-4 py-2 text-sm">
                {cert.year}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}