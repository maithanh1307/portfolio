import React, { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
    } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const listRef = useRef(null);
  const linkRefs = useRef({});

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Chỉ lưu khi người dùng tự bấm, nếu chưa bấm thì theo hệ thống
  const toggleTheme = () => {
    setDark(!dark);
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {}
  };

  // Đổi kiểu header khi cuộn và xác định section đang xem
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      let current = "";
      for (const { href } of navItems) {
        const section = document.querySelector(href);
        if (section && section.getBoundingClientRect().top <= 140) current = href;
      }
      // Section cuối thường ngắn, nên chạm đáy trang thì chọn luôn
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? navItems[navItems.length - 1].href : current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trượt nền highlight tới mục đang chọn
  useEffect(() => {
    const measure = () => {
      const el = linkRefs.current[active];
      // Giữ vị trí cũ khi không có mục nào, để pill mờ dần tại chỗ
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    const observer = new ResizeObserver(measure);
    if (listRef.current) observer.observe(listRef.current);
    measure();
    return () => observer.disconnect();
  }, [active]);

  // Nhấn Esc để đóng menu mobile
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div
        className={`mx-auto max-w-5xl border backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none ${
          open ? "rounded-3xl" : "rounded-full"
        } ${
          scrolled || open
            ? "bg-white/85 border-[#d3ecfa] dark:bg-slate-900/85 dark:border-slate-700 shadow-[0_10px_30px_-12px_rgba(2,132,199,0.25)]"
            : "bg-white/40 border-transparent dark:bg-slate-900/40"
        }`}
      >
        <div className="flex h-14 items-center justify-between pl-5 pr-2">
          <a
            href="#hero"
            onClick={() => setOpen(false)}
            className={`rounded-md font-['JetBrains_Mono'] text-base font-semibold text-slate-900 dark:text-white ${focusRing}`}
          >
            MaiThanh<span className="text-sky-600 dark:text-sky-400">.dev</span>
          </a>

          {/* Desktop */}
          <nav aria-label="Main" className="hidden md:block">
            <ul ref={listRef} className="relative flex items-center text-sm font-medium">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 rounded-full bg-[#d3ecfa] dark:bg-slate-700 transition-all duration-300 motion-reduce:transition-none"
                style={{ left: pill.left, width: pill.width, opacity: active ? 1 : 0 }}
              />
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    ref={(el) => {
                      linkRefs.current[item.href] = el;
                    }}
                    href={item.href}
                    aria-current={active === item.href ? "location" : undefined}
                    className={`relative block rounded-full px-3.5 py-2 transition-colors ${focusRing} ${
                      active === item.href ? "text-slate-900 dark:text-white" : "text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-300"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className={`whitespace-nowrap rounded-full bg-linear-to-r from-blue-900 to-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-115 ${focusRing}`}
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className={`rounded-full p-2 text-slate-700 hover:bg-[#d3ecfa] dark:text-slate-200 dark:hover:bg-slate-700 ${focusRing}`}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className={`rounded-full p-2 text-slate-700 hover:bg-[#d3ecfa] dark:text-slate-200 dark:hover:bg-slate-700 md:hidden ${focusRing}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile */}
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t border-[#d3ecfa] dark:border-slate-700 p-2 md:hidden">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active === item.href ? "location" : undefined}
                className={`block rounded-2xl px-4 py-3 font-medium ${focusRing} ${
                  active === item.href ? "bg-[#d3ecfa] text-slate-900 dark:bg-slate-700 dark:text-white" : "text-slate-700 dark:text-slate-300"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}