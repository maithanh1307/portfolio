import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Code2, Download, Languages, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

const socialClass =
    "p-2 rounded-full bg-white border border-[#d3ecfa] hover:bg-[#d3ecfa] hover:text-slate-900 transition dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-slate-700 dark:hover:text-white";

function Avatar() {
    const [failed, setFailed] = useState(false);
    const reduceMotion = useReducedMotion();

    // Hai thẻ nhỏ trôi nhẹ, tắt khi người dùng chọn giảm chuyển động
    const float = (delay) =>
        reduceMotion
            ? {}
            : {
                  animate: { y: [0, -8, 0] },
                  transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
              };

    const badge =
        "absolute flex items-center gap-2 rounded-2xl border border-[#d3ecfa] bg-white/90 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100";

    return (
        <div className="relative mx-auto w-64 sm:w-80">
            {/* Mảng gradient lệch phía sau */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] bg-linear-to-br from-blue-900 to-blue-600" />
            {/* Đường viền mảnh bao ngoài */}
            <div className="absolute -inset-3 rounded-t-full rounded-b-[2.5rem] border-2 border-dashed border-sky-300 dark:border-sky-700" />

            {/* Ảnh trong khung vòm */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border-[6px] border-white bg-[#d3ecfa] dark:border-slate-800 dark:bg-slate-700">
                {failed ? (
                    <div className="flex h-full items-center justify-center text-6xl font-extrabold text-blue-900 dark:text-sky-200">
                        MT
                    </div>
                ) : (
                    <img
                        src={personalInfo.avatar || "assets/avatar.jpg"}
                        alt={personalInfo.name}
                        onError={() => setFailed(true)}
                        className="h-full w-full object-cover object-top"
                    />
                )}
            </div>

            <motion.div {...float(0)} className={`${badge} -left-3 sm:-left-12 top-1/2`}>
                <Languages size={18} className="text-blue-600 dark:text-sky-400" />
                JLPT N4
            </motion.div>
            <motion.div {...float(1.5)} className={`${badge} -right-2 sm:-right-8 bottom-6`}>
                <Languages size={18} className="text-blue-600 dark:text-sky-400" />
                Aptis B2
            </motion.div>
        </div>
    );
}

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-[90vh] flex items-center py-20 overflow-hidden">
            {/* Background Soft Gradient Glow */}
            <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-soft-glow pointer-events-none dark:opacity-15" />
            <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-soft-glow pointer-events-none dark:opacity-15" />

            <div className="w-full max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-16 lg:gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-7 space-y-6"
                >
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#d3ecfa]/70 border border-sky-200 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Available for Fresher / Junior Opportunities
                    </span>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight dark:text-white">
                        {personalInfo.name}
                    </h1>

                    <div className="flex flex-wrap gap-2.5">
                        {personalInfo.roles.map((role) => (
                            <span
                                key={role}
                                className="px-4 py-1.5 rounded-full text-sm font-semibold bg-linear-to-r from-[#d3ecfa] to-[#e0e7ff] text-slate-800 border border-sky-200/80 dark:from-slate-800 dark:to-slate-800 dark:text-slate-200 dark:border-slate-700"
                            >
                                {role}
                            </span>
                        ))}
                    </div>

                    <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed dark:text-slate-300">
                        {personalInfo.tagline}
                    </p>

                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        🎓 {personalInfo.degree} • {personalInfo.university}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-blue-900 to-blue-600 text-white font-bold hover:scale-[1.02] transition"
                        >
                            Explore My Work <ArrowDownRight size={18} />
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-sky-300 text-slate-800 font-semibold hover:bg-[#d3ecfa]/60 transition dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-700"
                        >
                            <Phone size={17} /> Contact
                        </a>
                    </div>

                    <div className="flex items-center gap-4 pt-3 text-slate-600 dark:text-slate-300">
                        <a href={personalInfo.github} target="_blank" rel="noreferrer" className={socialClass} aria-label="GitHub">
                            <FaGithub size={20} />
                        </a>
                        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className={socialClass} aria-label="LinkedIn">
                            <FaLinkedin size={20} />
                        </a>
                        <a href={`mailto:${personalInfo.email}`} className={socialClass} aria-label="Email">
                            <Mail size={20} />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="lg:col-span-5"
                >
                    <Avatar />
                </motion.div>
            </div>
        </section>
    );
}