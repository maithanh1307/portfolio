import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Trình duyệt chặn clipboard: email vẫn hiển thị để chọn thủ công
    }
  };

  const rows = [
    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${String(personalInfo.phone).replace(/[^+\d]/g, "")}` },
    { icon: MapPin, label: "Location", value: personalInfo.location },
  ];

  return (
    <section id="contact" className="py-20 bg-white/70 dark:bg-slate-900/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 overflow-hidden rounded-[2rem] border border-[#d3ecfa] bg-white dark:border-slate-700 dark:bg-slate-800/70">
          {/* Lời mời */}
          <div className="relative overflow-hidden bg-linear-to-br from-blue-900 to-blue-600 p-8 sm:p-12 text-white">
            <div aria-hidden="true" className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full border-[36px] border-white/10" />
            <div className="relative">
              <p className="text-sm font-semibold text-sky-200 mb-3">Get In Touch</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Let&apos;s build something meaningful together
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-blue-100">
                I am open to Fresher / Junior opportunities in Full-Stack Development,
                Business Analysis, or Software Testing.
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-blue-900 transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Say Hello <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          {/* Thông tin liên hệ */}
          <ul className="flex flex-col justify-center divide-y divide-[#d3ecfa] p-6 sm:p-10 dark:divide-slate-700">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 py-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#d3ecfa] text-blue-900 dark:bg-slate-700 dark:text-sky-300">
                  <Icon size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
                  {href ? (
                    <a href={href} className="block break-all font-semibold text-slate-900 hover:text-blue-700 dark:text-white dark:hover:text-sky-300">
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold text-slate-900 dark:text-white">{value}</p>
                  )}
                </div>
                {label === "Email" && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? "Email copied" : "Copy email"}
                    className="shrink-0 rounded-full border border-[#d3ecfa] p-2.5 text-slate-600 transition hover:border-sky-400 hover:text-blue-700 dark:border-slate-600 dark:text-slate-300"
                  >
                    {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}