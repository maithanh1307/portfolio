import React from "react";
import { motion } from "framer-motion";
import { Check, MapPin } from "lucide-react";
import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-sm font-semibold text-sky-700 dark:text-sky-400 mb-3">
            Work Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Hands-on Industry Experience
          </h2>
          <div className="mt-5 h-1 w-16 rounded-full bg-linear-to-r from-blue-900 to-blue-600" />
        </div>

        <ol>
          {experiences.map((exp) => (
            <motion.li
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="group relative grid md:grid-cols-[13rem_1fr] gap-4 md:gap-14 pl-8 md:pl-0 pb-10 last:pb-0"
            >
              {/* Đường timeline và mốc */}
              <span
                aria-hidden="true"
                className="absolute left-[7px] md:left-[14.75rem] top-2 bottom-0 w-0.5 bg-[#d3ecfa] dark:bg-slate-700 group-last:hidden"
              />
              <span
                aria-hidden="true"
                className="absolute left-0 md:left-[14.25rem] top-1.5 h-4 w-4 rounded-full bg-linear-to-br from-blue-900 to-blue-500 ring-4 ring-sky-100 dark:ring-slate-800"
              />

              {/* Thời gian và công ty */}
              <div className="md:text-right">
                <p className="font-['JetBrains_Mono'] text-sm font-semibold text-blue-700 dark:text-sky-400">
                  {exp.period}
                </p>
                <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {exp.company}
                </p>
                <p className="mt-1 flex md:justify-end items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                  <MapPin size={14} /> {exp.location}
                </p>
              </div>

              {/* Nội dung công việc */}
              <div className="rounded-3xl border border-[#d3ecfa] bg-white/80 p-6 sm:p-7 transition-all group-hover:border-sky-400 group-hover:shadow-[0_14px_34px_-18px_rgba(2,132,199,0.45)] dark:border-slate-700 dark:bg-slate-800/70 dark:group-hover:border-sky-500">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  {exp.role}
                </h3>
                <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <Check size={16} className="mt-1 shrink-0 text-blue-600 dark:text-sky-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#d3ecfa] dark:border-slate-700 pt-4">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#d3ecfa]/60 px-3 py-1 font-['JetBrains_Mono'] text-xs text-slate-800 dark:bg-slate-700 dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}