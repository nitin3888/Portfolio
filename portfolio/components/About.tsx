"use client";

import { motion } from "framer-motion";
import { GraduationCap, Brain, Code2, Trophy } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap size={28} />,
      title: "Education",
      value: "B.Tech AI & ML",
      desc: "NIET, Greater Noida",
    },
    {
      icon: <Brain size={28} />,
      title: "CGPA",
      value: "8.45 / 10",
      desc: "Current Academic Score",
    },
    {
      icon: <Code2 size={28} />,
      title: "Projects",
      value: "2+",
      desc: "Machine Learning & C++",
    },
    {
      icon: <Trophy size={28} />,
      title: "Certificates",
      value: "3+",
      desc: "Cisco • CodeAlpha • CODSOFT",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-28 bg-[#070B18]"
    >
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold tracking-widest uppercase">
            About Me
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Know More About Me
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded bg-blue-500" />
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold">
              AI & Machine Learning Undergraduate
            </h3>

            <p className="mt-6 text-lg leading-9 text-gray-400">
              I am currently pursuing B.Tech in Artificial Intelligence &
              Machine Learning at Noida Institute of Engineering and Technology.
              I enjoy building intelligent software using Python, Machine
              Learning, and modern web technologies.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-400">
              My interests include Artificial Intelligence, Deep Learning,
              Data Science, and Full Stack Development. I love learning new
              technologies and solving real-world problems through clean,
              efficient code.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <span className="rounded-full bg-blue-500/20 px-4 py-2 text-blue-300">
                Python
              </span>

              <span className="rounded-full bg-blue-500/20 px-4 py-2 text-blue-300">
                Machine Learning
              </span>

              <span className="rounded-full bg-blue-500/20 px-4 py-2 text-blue-300">
                React
              </span>

              <span className="rounded-full bg-blue-500/20 px-4 py-2 text-blue-300">
                Next.js
              </span>

              <span className="rounded-full bg-blue-500/20 px-4 py-2 text-blue-300">
                C++
              </span>

            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:-translate-y-2 hover:border-blue-500"
              >
                <div className="text-blue-400">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-2xl font-bold">
                  {item.value}
                </h3>

                <p className="mt-2 text-lg">
                  {item.title}
                </p>

                <p className="mt-3 text-sm text-gray-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}