/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  FileText,
  Phone,
  Mail,
  Linkedin,
  Github,
  MapPin,
  Cpu,
  Brain,
  Layers,
  ChevronDown,
  Terminal,
  Activity,
  Award,
  BookOpen,
  MousePointerClick,
  FileCode,
  Code,
  Database,
  Eye,
  GitBranch,
  Monitor,
  Users,
  CheckSquare,
  MessageSquare,
  Settings
} from "lucide-react";

// Components
import BackgroundGrid from "./components/BackgroundGrid";
import Navigation from "./components/Navigation";
import TerminalConsole from "./components/TerminalConsole";
import RecruiterDashboard from "./components/RecruiterDashboard";
import PortfolioTimeline from "./components/PortfolioTimeline";
import ProjectCard from "./components/ProjectCard";
import AchievementsGrid from "./components/AchievementsGrid";
import ProfileImage from "./components/ProfileImage";

// Custom Data
import { skillsData, projectsData } from "./data";

const getSkillIcon = (iconName: string) => {
  switch (iconName) {
    case "html":
      return <FileCode className="w-4 h-4 text-orange-400" />;
    case "css":
      return <Layers className="w-4 h-4 text-blue-405" />;
    case "javascript":
      return <Code className="w-4 h-4 text-yellow-400" />;
    case "react":
      return <Cpu className="w-4 h-4 text-cyan-400 animate-[spin_10s_linear_infinite]" />;
    case "python":
      return <Code className="w-4 h-4 text-indigo-400" />;
    case "c":
      return <Code className="w-4 h-4 text-sky-400" />;
    case "mysql":
      return <Database className="w-4 h-4 text-teal-400" />;
    case "opencv":
      return <Eye className="w-4 h-4 text-emerald-400 animate-pulse" />;
    case "yolo":
      return <Brain className="w-4 h-4 text-purple-400" />;
    case "git":
      return <GitBranch className="w-4 h-4 text-rose-400" />;
    case "windows":
      return <Monitor className="w-4 h-4 text-slate-400" />;
    case "leader":
      return <Users className="w-4 h-4 text-amber-400" />;
    case "decision":
      return <CheckSquare className="w-4 h-4 text-emerald-400" />;
    case "mgmt":
      return <Settings className="w-4 h-4 text-cyan-400" />;
    case "speech":
      return <MessageSquare className="w-4 h-4 text-pink-400" />;
    default:
      return null;
  }
};

export default function App() {
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] = useState<"All" | "Frontend" | "Backend" | "AI & Tools" | "Soft Skills">("All");

  // Audio Feedbacks
  const playSfx = (freq = 900) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (_) {}
  };

  const filteredSkills = activeSkillCategory === "All"
    ? skillsData
    : skillsData.filter((s) => s.category === activeSkillCategory);

  const toggleRecruiter = () => {
    playSfx(1100);
    setRecruiterMode(!recruiterMode);
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden selection:bg-cyan-500 selection:text-slate-950">
      {/* Dynamic Cyber Tech background network nodes */}
      <BackgroundGrid />

      {/* Glassmorphic Nav Header overlay */}
      <Navigation recruiterMode={recruiterMode} setRecruiterMode={setRecruiterMode} />

      {/* Main Core Viewport Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16 space-y-24">
        
        {/* SECTION 1: HERO VIEW */}
        <section id="hero" className="min-h-[80vh] flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative Frame */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-950/40 border border-cyan-800/40 rounded-full">
                  <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span className="text-[10px] font-mono tracking-widest text-cyan-455 font-bold uppercase select-none">
                    ACADEMIC SESSION: 2023 - 2027 [B.TECH CSE (AI)]
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="text-sm font-mono tracking-widest text-slate-500 uppercase select-none">
                    Computer Science and Engineering Student (Artificial Intelligence)
                  </h2>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-none">
                    Hello, I'm <br />
                    <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent hover:brightness-110 transition-all">
                      Shaik Masood
                    </span>
                  </h1>
                </div>

                <p className="text-sm md:text-md text-slate-400 leading-relaxed max-w-xl">
                  Enthusiastic and detail-oriented Computer Science and Engineering student specializing in Artificial Intelligence. Smart systems innovator and web technologies architect. Proficient in engineering computer vision algorithms (YOLOv8 & OpenCV) and standard modern front-end layouts. Always exploring cutting-edge pipelines to optimize system operations.
                </p>
              </div>

              {/* Statistics telemetry row */}
              <div className="grid grid-cols-3 gap-3 border-y border-slate-900 py-4 max-w-md text-slate-350">
                <div>
                  <span className="block font-sans text-xl font-bold tracking-tight text-cyan-400">7.3</span>
                  <span className="block text-[10px] uppercase font-mono text-slate-500">CGPA (MITS)</span>
                </div>
                <div>
                  <span className="block font-sans text-xl font-bold tracking-tight text-emerald-400">2+ Real</span>
                  <span className="block text-[10px] uppercase font-mono text-slate-500">Tech Projects</span>
                </div>
                <div>
                  <span className="block font-sans text-xl font-bold tracking-tight text-teal-400">100%</span>
                  <span className="block text-[10px] uppercase font-mono text-slate-500">Metric Rank</span>
                </div>
              </div>

              {/* Action Anchors */}
              <div className="flex flex-wrap items-center gap-3 font-mono">
                <a
                  href="#projects"
                  onClick={() => playSfx(850)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-slate-950 font-bold transition-all text-xs flex items-center gap-1.5 cursor-pointer shadow-lg hover:shadow-cyan-500/20 shadow-cyan-900/10"
                >
                  <Layers className="w-4 h-4 cursor-pointer" />
                  <span>Explore Projects</span>
                </a>

                <button
                  onClick={toggleRecruiter}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500/30 transition-all text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  <span>Toggle Recruiter Mode</span>
                </button>
              </div>
            </div>

            {/* Right Side Elegant Portrait Component Area */}
            <div className="lg:col-span-5 flex justify-center items-center relative select-none">
              {/* Soft ambient gradient backdrop glow */}
              <div className="absolute inset-0 bg-radial-gradient from-cyan-500/10 to-transparent filter blur-2xl" />
              
              {/* Premium large vertical rectangular container for high-fidelity portrait display */}
              <div className="relative w-64 h-80 md:w-76 md:h-96 flex items-center justify-center">
                <ProfileImage />
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-8 animate-bounce">
            <a href="#console" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-500 hover:text-cyan-400 transition-colors">
              <ChevronDown className="w-5 h-5" />
            </a>
          </div>
        </section>

        {/* SECTION 2: INTERACTIVE UNIX CONSOLE SANDBOX */}
        <section id="console" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-cyan-950/40 border border-cyan-800/30 rounded-xl text-cyan-410">
              <Terminal className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                SANDBOX CONSOLE MODULE
              </span>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                Interactive Shaik-Masood Command Shell
              </h2>
            </div>
          </div>

          <TerminalConsole />
        </section>

        {/* RECRUITER VIEW - Activated dynamically */}
        <div id="recruiter-dashboard" className="scroll-mt-24">
          <RecruiterDashboard />
        </div>

        {/* SECTION 3: TECHNICAL STACK MATRIX */}
        <section id="skills" className="scroll-mt-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-cyan-950/40 border border-cyan-800/30 rounded-xl text-cyan-410">
                <Brain className="w-5 h-5 text-cyan-450" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                  CAPABILITY METRIC INDEX
                </span>
                <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                  Skills & Technical Competencies
                </h2>
              </div>
            </div>

            {/* Category selection tab filters */}
            <div className="flex flex-wrap gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-850 font-mono text-[10px] select-none">
              {(["All", "Frontend", "Backend", "AI & Tools", "Soft Skills"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    playSfx(700);
                    setActiveSkillCategory(cat);
                  }}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    activeSkillCategory === cat
                      ? "bg-cyan-950 text-cyan-400 border border-cyan-800/50 font-black"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex flex-col justify-between hover:border-cyan-500/30 hover:bg-slate-900/60 transition-all duration-300 group"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-1.5 rounded-lg bg-slate-950/60 border border-slate-800 shrink-0 group-hover:border-cyan-500/30 transition-colors">
                    {getSkillIcon(skill.iconName)}
                  </div>
                  <span className="text-xs md:text-sm font-display font-medium text-slate-350 group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mt-2 select-none">
                  <span>CATEGORY</span>
                  <span className="text-cyan-400 font-semibold uppercase">{skill.category}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: PROJECTS IN ACTION */}
        <section id="projects" className="scroll-mt-20 space-y-8">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-cyan-950/40 border border-cyan-800/30 rounded-xl text-cyan-410">
              <Layers className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                FUNCTIONAL SOLUTIONS SYSTEM
              </span>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                Interactive Engineering Projects
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <div key={project.id}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: EDUCATION PATHWAY */}
        <section id="education" className="scroll-mt-20 space-y-8">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-cyan-950/40 border border-cyan-800/30 rounded-xl text-cyan-401">
              <BookOpen className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                EDUCATION CHRONICLE FILE
              </span>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                Academic Background Metrics
              </h2>
            </div>
          </div>

          <PortfolioTimeline />
        </section>

        {/* SECTION 6: BENTO ACCOMPLISHMENTS GRID */}
        <section id="achievements" className="scroll-mt-20 space-y-8">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-cyan-950/40 border border-cyan-800/30 rounded-xl text-cyan-401">
              <Award className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                ACCREDITATIONS MATRIX
              </span>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                Achievements, Certifications & Internships
              </h2>
            </div>
          </div>

          <AchievementsGrid />
        </section>

        {/* CONTACT TERMINAL INTEGRATIONS & INFO FOOTER */}
        <footer id="contact" className="border-t border-slate-900 pt-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <a href="#hero" className="flex items-center space-x-2 font-display text-xl tracking-tight font-black text-white">
                <span className="text-cyan-400 font-mono">[</span>
                <span>MASOOD.SHAIK</span>
                <span className="text-emerald-400 font-mono">]</span>
              </a>
              <p className="text-xs text-slate-450 leading-relaxed font-mono max-w-sm">
                Computer Science and Engineering (Artificial Intelligence) student skilled in dynamic programming, relational schemas, AI models, and automated telemetry interfaces. Open for summer internships and active project collaborations.
              </p>
              
              <div className="space-y-1.5 pt-2 text-xs font-mono text-slate-400">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-600" /> Rayachoti, Andhra Pradesh, India
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-600" /> masoodshaik448@gmail.com
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-600" /> +91 6303589664, 9705428618
                </p>
              </div>
            </div>

            {/* Link Gateways */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 font-mono text-xs">
              <div className="space-y-3.5">
                <span className="text-[10px] text-slate-600 uppercase font-semibold">Sub navigation</span>
                <ul className="space-y-2 text-slate-400">
                  <li><a href="#console" className="hover:text-cyan-400 transition-colors">Input Shell</a></li>
                  <li><a href="#skills" className="hover:text-cyan-400 transition-colors">Tech Matrix</a></li>
                  <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Active Feeds</a></li>
                  <li><a href="#education" className="hover:text-cyan-400 transition-colors">Curriculums</a></li>
                </ul>
              </div>

              <div className="space-y-3.5">
                <span className="text-[10px] text-slate-600 uppercase font-semibold">Gateway URLs</span>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="https://www.linkedin.com/in/shaik-masood-51637727a"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                    >
                      <Linkedin className="w-3.5 h-3.5 text-cyan-500" /> LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/shaikmasood99/project.git"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                    >
                      <Github className="w-3.5 h-3.5 text-white" /> GitHub
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3.5 col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-600 uppercase font-semibold">Environment status</span>
                <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-450 animate-pulse" />
                    <span className="text-[9px] text-slate-400 uppercase font-bold">PORT 3000 ONLINE</span>
                  </div>
                  <span className="text-[8px] text-slate-600 block leading-tight">
                    * Build system evaluated successfully.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-600 uppercase select-none">
            <span>© 2026 Shaik Masood. All telemetry reserved.</span>
            <span>Made with High-Performance React + Tailwind CSS</span>
          </div>
        </footer>

      </main>
    </div>
  );
}
