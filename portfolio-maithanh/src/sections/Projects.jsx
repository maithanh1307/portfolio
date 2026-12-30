import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, FileText, Users } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/portfolioData";

const categories = ["All", "Backend", "Full-Stack / BA", "Full-Stack / AI", "Mobile / AI"];

const docLinks = [
  ["userStories", "User Stories"],
  ["testCases", "Test Cases"],
  ["diagram", "Usecase Diagram"],
];

const linkClass =
  "inline-flex items-center gap-1.5 rounded-full border border-[#d3ecfa] px-3 py-1.5 text-slate-700 transition hover:border-sky-400 hover:text-blue-700 dark:border-slate-600 dark:text-slate-200 dark:hover:text-sky-300";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const inCategory = (cat) =>
    cat === "All" ? projects : projects.filter((p) => p.category === cat);

  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false, size: 1, offset: 0 });

  // Cập nhật trạng thái nút và thanh tiến trình theo vị trí cuộn
  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= max - 2,
      size: el.clientWidth / el.scrollWidth || 1,
      offset: el.scrollLeft / el.scrollWidth || 0,
    });
  };

  useEffect(() => {
    trackRef.current.scrollTo({ left: 0, behavior: "instant" });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [filter]);

  // Mỗi lần bấm trượt đúng một thẻ
  const slide = (dir) => {
    const el = trackRef.current;
    const card = el.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  const arrowClass =
    "rounded-full border border-[#d3ecfa] bg-white p-3 text-blue-900 transition hover:border-sky-400 disabled:opacity-35 disabled:cursor-not-allowed dark:border-slate-600 dark:bg-slate-800 dark:text-sky-300";

  return (
    <section id="projects" className="py-20 bg-white/60 dark:bg-slate-900/40">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-sky-700 dark:text-sky-400 mb-3">
          Featured Projects
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Selected Engineering & BA Work
        </h2>

        {/* Bộ lọc */}
        <div className="mt-8 mb-10 flex flex-wrap gap-1 w-fit rounded-3xl border border-[#d3ecfa] bg-white p-1.5 dark:border-slate-700 dark:bg-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                filter === cat ? "text-white" : "text-slate-600 hover:text-blue-700 dark:text-slate-300"
              }`}
            >
              {filter === cat && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-linear-to-r from-blue-900 to-blue-600"
                />
              )}
              <span className="relative">
                {cat} <span className="ml-1 text-xs opacity-75">{inCategory(cat).length}</span>
              </span>
            </button>
          ))}
        </div>

        <div
          ref={trackRef}
          onScroll={update}
          tabIndex={0}
          role="region"
          aria-label="Projects slider"
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
            {inCategory(filter).map((project) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group w-[88%] shrink-0 snap-start md:w-[calc(50%-0.75rem)] lg:w-[46%] flex flex-col overflow-hidden rounded-3xl border border-[#d3ecfa] bg-white hover:border-sky-400 hover:shadow-[0_18px_40px_-20px_rgba(2,132,199,0.45)] dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-sky-500"
              >
                {/* Ảnh bìa, nếu chưa có thì hiện nền gradient */}
                <div className="relative h-44 overflow-hidden bg-linear-to-br from-blue-900 to-blue-600">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="absolute bottom-3 right-5 text-7xl font-extrabold text-white/20">
                      {project.title.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blue-900">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap justify-between gap-2 font-['JetBrains_Mono'] text-xs text-blue-700 dark:text-sky-400">
                    <span>{project.period}</span>
                    <span className="flex items-center gap-1.5">
                      <Users size={13} /> Team: {project.teamSize}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {project.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                  <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#d3ecfa]/60 px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] text-slate-800 dark:bg-slate-700 dark:text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 border-t border-[#d3ecfa] pt-4 text-xs font-semibold dark:border-slate-700">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-blue-900 to-blue-600 px-3.5 py-1.5 text-white hover:brightness-115"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noreferrer" className={linkClass}>
                        <FaGithub size={14} /> Code
                      </a>
                    )}
                    {docLinks.map(
                      ([key, label]) =>
                        project.docs?.[key] && (
                          <a key={key} href={project.docs[key]} target="_blank" rel="noreferrer" className={linkClass}>
                            <FileText size={14} /> {label}
                          </a>
                        )
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
        </div>

        {/* Điều hướng */}
        <div className="mt-6 flex items-center gap-4">
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-[#d3ecfa] dark:bg-slate-700">
            <div
              className="absolute inset-y-0 rounded-full bg-linear-to-r from-blue-900 to-blue-600"
              style={{ width: `${edge.size * 100}%`, left: `${edge.offset * 100}%` }}
            />
          </div>
          <button type="button" onClick={() => slide(-1)} disabled={edge.start} aria-label="Previous project" className={arrowClass}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => slide(1)} disabled={edge.end} aria-label="Next project" className={arrowClass}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}