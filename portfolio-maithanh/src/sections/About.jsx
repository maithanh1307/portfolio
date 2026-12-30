import React from "react";
import { motion } from "framer-motion";
import { Code2, ClipboardList, ShieldCheck } from "lucide-react";
import { pillars } from "../data/portfolioData";

const iconMap = { Code2, ClipboardList, ShieldCheck };

export default function About() {
  return (
    <section id="about" className="py-20 bg-white/60 dark:bg-slate-900/40">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
        {/* Phần giới thiệu, đứng yên khi cuộn trên desktop */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold text-sky-700 dark:text-sky-400 mb-3">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
            Combining{" "}
            <span className="bg-linear-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent dark:from-sky-300 dark:to-blue-400">
              Engineering, Analysis & Quality
            </span>
          </h2>
          <div className="mt-5 h-1 w-16 rounded-full bg-linear-to-r from-blue-900 to-blue-600" />
          <p className="mt-5 text-slate-600 dark:text-slate-300 leading-relaxed">
            With hands-on experience in enterprise CRM systems and microservices
            projects, I approach software development from three complementary
            angles: clean architecture, clear business requirements, and reliable
            testing.
          </p>
        </div>

        {/* Ba thế mạnh nối với nhau bằng một trục dọc */}
        <ul className="lg:col-span-7 relative space-y-5">
          <span
            aria-hidden="true"
            className="absolute left-6 top-10 bottom-10 w-0.5 bg-linear-to-b from-blue-900 to-sky-300"
          />
          {pillars.map((item, idx) => {
            const Icon = iconMap[item.icon] || Code2;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative flex gap-4 sm:gap-6"
              >
                <div className="relative mt-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-900 to-blue-600 text-white ring-4 ring-white dark:ring-slate-900">
                  <Icon size={22} />
                </div>
                <div className="flex-1 rounded-3xl border border-[#d3ecfa] bg-white p-6 transition-all group-hover:border-sky-400 group-hover:shadow-[0_14px_34px_-18px_rgba(2,132,199,0.45)] dark:border-slate-700 dark:bg-slate-800/70 dark:group-hover:border-sky-500">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}