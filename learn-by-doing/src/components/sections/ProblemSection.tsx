"use client";

import { motion } from "framer-motion";
import { Briefcase, MessageCircle, Compass } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";

const problems = [
  {
    icon: Briefcase,
    title: "Lack of Real Work Experience",
    description:
      "Most graduates have academic knowledge but have never applied it in a real workplace. Employers want practical skills, not just a degree. The gap between classroom learning and real work is wider than ever.",
    color: "from-blue-500 to-cyan-500",
    stat: "73%",
    statLabel: "of employers say graduates lack practical skills",
  },
  {
    icon: MessageCircle,
    title: "Weak Communication & Teamwork",
    description:
      "Being technically skilled isn't enough. Workplaces demand people who can communicate clearly, collaborate in teams, handle conflict, and lead projects. These skills are rarely taught in school.",
    color: "from-purple-500 to-pink-500",
    stat: "60%",
    statLabel: "of job rejections cite poor soft skills",
  },
  {
    icon: Compass,
    title: "Unclear Career Direction",
    description:
      "Many young people finish their studies without a clear career plan. They don't know what industries suit them, what skills they need next, or how to position themselves for the roles they want.",
    color: "from-orange-500 to-amber-500",
    stat: "55%",
    statLabel: "of graduates feel unprepared for the job market",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          badge="The Skills Mismatch Problem"
          title="Why Students Struggle to Get Hired"
          subtitle="Many students learn theory, but companies need real work skills. Here's the gap we're closing."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 overflow-hidden group"
            >
              {/* Background gradient glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${problem.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}
              ></div>

              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${problem.color} flex items-center justify-center mb-6 shadow-lg`}
              >
                <problem.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-white font-bold text-xl mb-4 leading-tight">
                {problem.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {problem.description}
              </p>

              <div className="pt-4 border-t border-white/10">
                <p className={`text-3xl font-extrabold bg-gradient-to-r ${problem.color} bg-clip-text text-transparent`}>
                  {problem.stat}
                </p>
                <p className="text-gray-500 text-xs mt-1">{problem.statLabel}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 p-8 rounded-2xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 text-center"
        >
          <p className="text-lg text-white font-semibold mb-2">
            LEARN BY DOING bridges this gap.
          </p>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            We combine AI coaching, practical assessments, real resources, and
            personalized learning paths to turn students into job-ready
            professionals.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
