/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Shield, Menu, X, Github, Linkedin, Briefcase } from "lucide-react";

interface NavigationProps {
  recruiterMode: boolean;
  setRecruiterMode: (v: boolean) => void;
}

export default function Navigation({ recruiterMode, setRecruiterMode }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Console", href: "#console" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Achievements", href: "#achievements" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-slate-950/80 border-b border-slate-800/80 p-3 shadow-lg backdrop-blur-md"
            : "bg-transparent p-5"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo Name with Cyber bracket style decoration */}
          <a href="#hero" className="flex items-center space-x-2 font-display text-lg tracking-tight font-black select-none text-white">
            <span className="text-cyan-400 font-mono">[</span>
            <span>MASOOD.SHAIK</span>
            <span className="text-emerald-400 font-mono">]</span>
          </a>

          {/* Desktop Nav Actions */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-mono tracking-wider font-semibold uppercase text-slate-400 hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {/* Direct Social Shortcuts */}
            <div className="flex space-x-2 border-r border-slate-800 pr-4">
              <a
                href="https://github.com/shaikmasood99/project.git"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-405 hover:text-white hover:border-cyan-500/40 transition-all"
                title="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/shaik-masood-51637727a"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-405 hover:text-white hover:border-cyan-500/40 transition-all"
                title="LinkedIn Biography"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            {/* Premium Recruiter Console mode button indicator */}
            <button
              onClick={() => {
                setRecruiterMode(!recruiterMode);
                // Also scroll down to recruiter section
                if (!recruiterMode) {
                  setTimeout(() => {
                    const el = document.getElementById("recruiter-dashboard");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }
              }}
              className={`text-xs font-mono font-bold uppercase transition-all px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer border ${
                recruiterMode
                  ? "bg-emerald-950 border-emerald-500 text-emerald-400 select-all font-bold"
                  : "bg-slate-900 border-slate-850 text-slate-350 hover:border-emerald-500/40 hover:text-white"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
              <span>{recruiterMode ? "Recruiter Session active" : "Open Recruiter mode"}</span>
            </button>
          </div>

          {/* Mobile Menu Action Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-400 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Slide Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[60px] z-30 bg-slate-950/95 border-b border-slate-800 p-6 flex flex-col space-y-4 shadow-2xl backdrop-blur-md md:hidden font-mono text-sm uppercase font-semibold"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-400 hover:text-cyan-400 py-1"
              >
                {link.name}
              </a>
            ))}

            <div className="border-t border-slate-900 pt-4 space-y-3">
              <button
                onClick={() => {
                  setRecruiterMode(!recruiterMode);
                  setMobileMenuOpen(false);
                  setTimeout(() => {
                    const el = document.getElementById("recruiter-dashboard");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className={`w-full py-2.5 rounded-xl text-center text-xs justify-center flex items-center gap-2 border cursor-pointer ${
                  recruiterMode
                    ? "bg-emerald-950/80 border-emerald-500/80 text-emerald-400"
                    : "bg-slate-900/60 border-slate-800 text-slate-300"
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 text-emerald-400 border-none" />
                <span>{recruiterMode ? "Active Recruiter Mode" : "Activate Recruiter View"}</span>
              </button>

              <div className="flex gap-2 justify-center">
                <a
                  href="https://github.com/shaikmasood99/project.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded bg-slate-900 border border-slate-850 text-slate-400 hover:text-white flex-1 text-center text-xs flex items-center justify-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" /> github
                </a>
                <a
                  href="https://www.linkedin.com/in/shaik-masood-51637727a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded bg-slate-900 border border-slate-850 text-slate-400 hover:text-white flex-1 text-center text-xs flex items-center justify-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5" /> linkedin
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
