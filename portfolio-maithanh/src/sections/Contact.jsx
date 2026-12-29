import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white/70">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="glass-card rounded-3xl p-10 shadow-soft border border-sky-200">
          <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Let&apos;s build something meaningful together
          </h2>
          <p className="text-slate-600 mb-8 max-w-lg mx-auto">
            I am open to Fresher opportunities in Full-Stack Development, Business Analysis, or Software Testing.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-700 mb-8">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 hover:text-sky-600"
            >
              <Mail size={16} /> {personalInfo.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <Phone size={16} /> {personalInfo.phone}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} /> {personalInfo.location}
            </span>
          </div>

          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary-gradient text-slate-900 font-bold shadow-soft hover:scale-[1.02] transition"
          >
            Say Hello
          </a>
        </div>
      </div>
    </section>
  );
}