import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-2">
            Work Experience
          </p>
          <h2 className="text-3xl font-bold text-slate-900">
            Hands-on Industry Experience
          </h2>
        </div>

        <div className="space-y-8 border-l-2 border-pastelBlue pl-6 ml-3">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className="relative glass-card rounded-2xl p-6 shadow-glass"
            >
              <span className="absolute -left-[37px] top-6 w-6 h-6 rounded-full bg-primary-gradient border-2 border-white flex items-center justify-center shadow-sm">
                <Briefcase size={12} className="text-slate-900" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{exp.role}</h3>
                  <p className="text-sm font-semibold text-sky-700">
                    {exp.company} • {exp.location}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-pastelBlue/70 text-slate-800">
                  {exp.period}
                </span>
              </div>

              <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-600 mb-4">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 text-slate-700"
                  >
                    {tag}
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