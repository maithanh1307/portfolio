import React from "react";
import { motion } from "framer-motion";
import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold text-sky-700 dark:text-sky-400 mb-3">
            Tech Stack & BA Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Core Competencies
          </h2>
          <div className="mt-5 h-1 w-16 rounded-full bg-linear-to-r from-blue-900 to-blue-600" />
        </div>

        {/* Một bảng chung, mỗi nhóm kỹ năng là một hàng */}
        <div className="overflow-hidden rounded-3xl border border-[#d3ecfa] bg-white/80 divide-y divide-[#d3ecfa] dark:border-slate-700 dark:bg-slate-800/70 dark:divide-slate-700">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="group relative grid md:grid-cols-[16rem_1fr] gap-4 md:gap-8 p-6 sm:p-8 hover:bg-[#d3ecfa]/30 dark:hover:bg-slate-700/40"
            >
              {/* Vạch nhấn khi rê chuột */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-blue-900 to-blue-500 opacity-0 transition-opacity group-hover:opacity-100"
              />
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <p className="mt-1 font-['JetBrains_Mono'] text-xs text-blue-700 dark:text-sky-400">
                  {group.items.length} skills
                </p>
              </div>
              <ul className="flex flex-wrap content-start gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-700 hover:text-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-600"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}