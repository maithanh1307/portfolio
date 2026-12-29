import React from "react";
import { motion } from "framer-motion";
import { Code2, ClipboardList, ShieldCheck } from "lucide-react";
import { pillars } from "../data/portfolioData";

const iconMap = { Code2, ClipboardList, ShieldCheck };

export default function About() {
  return (
    <section id="about" className="py-20 bg-white/60">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-2">
            About Me
          </p>
          <h2 className="text-3xl font-bold text-slate-900">
            Combining <span className="text-gradient">Engineering, Analysis & Quality</span>
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            With hands-on experience in enterprise CRM systems and microservices projects, I approach software development from three complementary angles: clean architecture, clear business requirements, and reliable testing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 shadow-glass hover:shadow-soft hover:-translate-y-1 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-pastelBlue flex items-center justify-center text-sky-700 mb-4">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}