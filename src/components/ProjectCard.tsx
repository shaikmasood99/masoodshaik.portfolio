/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Project } from "../types";
import { Cpu, Layout, HelpCircle, Eye, Github, Network, CheckCircle, Database } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "simulation">("overview");

  // State for Smart Parking Simulation
  const [simSlots, setSimSlots] = useState<{ id: number; occupied: boolean; confidence: number }[]>([
    { id: 1, occupied: true, confidence: 96 },
    { id: 2, occupied: false, confidence: 99 },
    { id: 3, occupied: true, confidence: 92 },
    { id: 4, occupied: false, confidence: 98 },
    { id: 5, occupied: false, confidence: 97 },
    { id: 6, occupied: true, confidence: 94 },
  ]);

  // State for Coaching Website mock component filtration
  const [selectedCourse, setSelectedCourse] = useState<"NEET" | "IIT-JEE" | "SSC">("NEET");

  // Slow automated radar update simulation for parking
  useEffect(() => {
    let interval: any;
    if (project.id === "smart-parking" && activeTab === "simulation") {
      interval = setInterval(() => {
        setSimSlots((prev) =>
          prev.map((slot) => {
            // Randomly toggle slot state simulating cars driving in and out
            if (Math.random() > 0.75) {
              return {
                ...slot,
                occupied: !slot.occupied,
                confidence: Math.round(Math.random() * 8 + 91),
              };
            }
            return slot;
          })
        );
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [project.id, activeTab]);

  const occupiedCount = simSlots.filter((s) => s.occupied).length;
  const vacantCount = simSlots.length - occupiedCount;

  return (
    <div className="w-full bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden shadow-lg backdrop-blur-md hover:border-cyan-500/30 transition-all duration-300">
      {/* Visual Header / Categorization */}
      <div className="p-6 pb-2 border-b border-slate-800">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold border bg-cyan-950/40 text-cyan-400 border-cyan-800/40">
            {project.category}
          </span>
          <span className="text-[10px] font-mono text-slate-500">
            ENV: {project.environment}
          </span>
        </div>
        <h3 className="text-xl font-display font-semibold text-white tracking-tight">
          {project.title}
        </h3>
        {project.role && (
          <p className="text-xs text-slate-400 mt-1">
            Role: <span className="text-cyan-400">{project.role}</span> {project.teamSize && `| Team Size: ${project.teamSize}`}
          </p>
        )}
      </div>

      {/* Tabs Menu Controls */}
      <div className="flex bg-slate-950/40 border-b border-slate-800 px-4 py-1.5 select-none text-[11px] font-mono whitespace-nowrap overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
            activeTab === "overview"
              ? "text-cyan-400 bg-slate-900 border border-slate-800 font-medium"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab("specs")}
          className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
            activeTab === "specs"
              ? "text-cyan-400 bg-slate-900 border border-slate-800 font-medium"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          Architecture & Scope
        </button>
        <button
          onClick={() => setActiveTab("simulation")}
          className={`px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1 ${
            activeTab === "simulation"
              ? "text-cyan-400 bg-emerald-950/40 border border-emerald-800/40 font-medium"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          <Eye className="w-3 h-3" /> Live Telemetry
        </button>
      </div>

      {/* Main Tab Panels */}
      <div className="p-6">
        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-2 py-0.5 rounded text-xs font-mono bg-slate-950 text-slate-400 border border-slate-800"
                >
                  {lang}
                </span>
              ))}
            </div>
            {project.metrics && (
              <div className="flex items-center gap-2 p-3 bg-slate-950/50 rounded-xl border border-slate-800 mt-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-xs text-slate-300 font-mono">
                  PROD_METRIC: <span className="text-emerald-400 font-bold">{project.metrics}</span>
                </span>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SPECS & BLUEPRINT */}
        {activeTab === "specs" && (
          <div className="space-y-4">
            <p className="text-sm text-slate-400 leading-relaxed italic">
              {project.extendedDescription}
            </p>
            <div>
              <h4 className="text-xs font-mono tracking-wider font-semibold uppercase text-slate-500 mb-2">
                Key System Components
              </h4>
              <ul className="space-y-1.5">
                {project.keyFeatures.map((feat, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-cyan-400 font-mono mt-0.5 select-none">›</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: DYNAMIC SIMULATIONS */}
        {activeTab === "simulation" && (
          <div>
            {project.id === "smart-parking" ? (
              <div className="space-y-4 font-mono">
                {/* Simulated Radar visual feed header */}
                <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded border border-slate-850 text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-slate-400 font-mono">FEED_SOURCE: CAM_01_MITS</span>
                  </div>
                  <div className="text-slate-500">
                    EMPTY: <span className="text-emerald-400 font-bold">{vacantCount}</span> | FILLED: <span className="text-rose-400 font-bold">{occupiedCount}</span>
                  </div>
                </div>

                {/* Simulated Camera Parking Matrix Grid */}
                <div className="grid grid-cols-3 gap-2 bg-slate-950 p-4 rounded-xl border border-slate-850">
                  {simSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className={`relative border p-3 rounded-lg flex flex-col justify-between h-20 transition-all ${
                        slot.occupied
                          ? "bg-rose-950/20 border-rose-800/30 text-rose-400"
                          : "bg-emerald-950/20 border-emerald-800/30 text-emerald-400"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span>SLOT_{String(slot.id).padStart(2, "0")}</span>
                        <span className="opacity-75">{slot.confidence}%</span>
                      </div>
                      <div className="text-center font-bold text-xs uppercase tracking-wider py-1 select-none">
                        {slot.occupied ? "Filled" : "Vacant"}
                      </div>
                      <div
                        className={`absolute inset-x-0 bottom-0 h-1 rounded-b-lg ${
                          slot.occupied ? "bg-rose-600" : "bg-emerald-600"
                        }`}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-500 leading-normal text-center select-none">
                  * Live simulator modeling YOLOv8 detection ROI masks. Slots state updates periodically inside this visual sandbox.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Course Hub Simulation */}
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                  <div className="flex gap-1.5 mb-3">
                    {(["NEET", "IIT-JEE", "SSC"] as const).map((course) => (
                      <button
                        key={course}
                        onClick={() => setSelectedCourse(course)}
                        className={`px-2 py-1 rounded text-[10px] font-mono cursor-pointer transition-colors ${
                          selectedCourse === course
                            ? "bg-cyan-950 text-cyan-400 border border-cyan-800"
                            : "bg-slate-900 text-slate-500 hover:text-slate-300 border border-slate-850"
                        }`}
                      >
                        {course}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5 font-mono text-xs">
                    <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                      <div className="flex justify-between items-center mb-1 text-[11px]">
                        <span className="text-white font-semibold">🔍 Active {selectedCourse} Syllabus Batch</span>
                        <span className="text-emerald-400 text-[10px] bg-slate-950 px-1.5 py-0.5 rounded">Status: Open</span>
                      </div>
                      <p className="text-[10px] text-slate-400">
                        {selectedCourse === "NEET"
                          ? "Physics, Botany, Zoology prep & intensive mock tests schedules"
                          : selectedCourse === "IIT-JEE"
                          ? "Advanced calculus, classical mechanics, and chemistry workshops"
                          : "SSC matriculation and standard competitive examination tracks"}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="p-2 rounded bg-slate-900 text-slate-400">
                        👨‍🏫 Faculty: <span className="text-white">Senior Academicians</span>
                      </div>
                      <div className="p-2 rounded bg-slate-900 text-slate-400">
                        🕒 Frequency: <span className="text-white">Daily Batches</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[10px] text-slate-500 text-center select-none font-mono">
                  * Automated module rendering custom course details and responsive directories.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* External Link Elements */}
      <div className="px-6 py-4 bg-slate-950/30 border-t border-slate-850 flex items-center justify-between text-xs font-mono">
        <span className="text-slate-500">
          Source code protected
        </span>
        <div className="flex gap-4">
          <a
            href="https://github.com/shaikmasood99/project.git"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <Github className="w-3.5 h-3.5" /> repo
          </a>
        </div>
      </div>
    </div>
  );
}
