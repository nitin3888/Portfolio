"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import education from "@/data/education";

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#050816] py-28"
    >
      <div className="mx-auto max-w-6xl px-6">

        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-blue-400 font-semibold">
            Education
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Academic Journey
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded bg-blue-500" />
        </div>

        <div className="relative mt-20">

          <div className="absolute left-5 top-0 h-full w-1 bg-blue-600 rounded-full" />

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative mb-16 pl-20"
            >

              <div className="absolute left-0 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                <GraduationCap size={20} />
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

                <div className="flex items-center gap-2 text-blue-400">
                  <Calendar size={18} />
                  {item.year}
                </div>

                <h3 className="mt-4 text-2xl font-bold">
                  {item.degree}
                </h3>

                <p className="mt-2 text-gray-300">
                  {item.college}
                </p>

                <p className="text-gray-400">
                  {item.location}
                </p>

                <div className="mt-6 inline-block rounded-full bg-blue-600 px-5 py-2">
                  CGPA {item.cgpa}
                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}