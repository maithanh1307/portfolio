import React from "react";
import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-2">
            Tech Stack & BA Skills
          </p>
          <h2 className="text-3xl font-bold text-slate-900">
            Core Competencies
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="glass-card rounded-2xl p-6 shadow-glass"
            >
              <h3 className="text-base font-bold text-slate-900 mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-pastelBlue/60 text-slate-800 border border-sky-200/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}