import React from "react";
import Header from "./layout/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="py-6 text-center text-xs text-slate-500 border-t border-pastelBlue/70">
        © {new Date().getFullYear()} Nguyen Tran Mai Thanh. Built with ReactJS & Tailwind CSS.
      </footer>
    </div>
  );
}