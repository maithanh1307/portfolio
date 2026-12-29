import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/portfolioData";

const categories = ["All", "Backend", "Full-Stack / BA", "Full-Stack / AI"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-white/60">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-2">
              Featured Projects
            </p>
            <h2 className="text-3xl font-bold text-slate-900">
              Selected Engineering & BA Work
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                  filter === cat
                    ? "bg-primary-gradient text-slate-900 shadow-soft"
                    : "bg-white border border-pastelBlue text-slate-600 hover:bg-pastelBlue/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between shadow-glass hover:shadow-soft transition"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-sky-700 mb-2">
                  <span>{project.period}</span>
                  <span>Team: {project.teamSize}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-semibold text-slate-500 mb-3">
                  Role: {project.role}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-pastelBlue/60 text-slate-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-pastelBlue/70 text-xs font-semibold">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-sky-600"
                >
                  <FaGithub size={15} /> Code
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sky-600 hover:text-indigo-600"
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                )}
                {project.docs?.userStories && (
                  <a
                    href={project.docs.userStories}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-sky-600"
                  >
                    <FileText size={15} /> User Stories
                  </a>
                )}
                {project.docs?.testCases && (
                  <a
                    href={project.docs.testCases}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-sky-600"
                  >
                    <FileText size={15} /> Test Cases
                  </a>
                )}
                {project.docs?.diagram && (
                  <a
                    href={project.docs.diagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-sky-600"
                  >
                    <FileText size={15} /> Usecase Diagram
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}