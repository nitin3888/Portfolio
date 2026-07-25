"use client";

import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Globe,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: <Code2 className="h-8 w-8 text-blue-400" />,
    skills: ["Python", "C", "C++", "JavaScript"],
  },
  {
    title: "AI / Machine Learning",
    icon: <BrainCircuit className="h-8 w-8 text-blue-400" />,
    skills: [
      "Machine Learning",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Matplotlib",
    ],
  },
  {
    title: "Web Development",
    icon: <Globe className="h-8 w-8 text-blue-400" />,
    skills: [
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Tools",
    icon: <Wrench className="h-8 w-8 text-blue-400" />,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Linux",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#050816] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
            Skills
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Technologies I Work With
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded bg-blue-500" />
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:-translate-y-2 hover:border-blue-500"
            >
              <div className="flex items-center gap-4">
                {category.icon}

                <h3 className="text-2xl font-bold">
                  {category.title}
                </h3>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 transition hover:scale-105 hover:bg-blue-500 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}