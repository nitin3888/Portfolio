"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Bubbles from "@/components/ui/Bubble";

import projects from "@/data/projects";

export default function Projects() {
  return (
    <section
       id="projects"
       className="relative overflow-hidden py-24"
    >
      <Bubbles/>
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="tracking-[0.3em] uppercase text-blue-400 font-semibold">
            Portfolio
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Featured Projects
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 rounded bg-blue-500" />
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-lg transition-all duration-300 hover:border-blue-500/60 hover:shadow-blue-500/20"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                <span className="absolute left-5 top-5 rounded-full bg-blue-600 px-4 py-1 text-sm font-semibold">
                  Featured
                </span>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-400 leading-7">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-600/15 px-4 py-2 text-sm text-blue-300 border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 transition hover:bg-blue-700"
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 transition hover:border-blue-500 hover:bg-white/5"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}