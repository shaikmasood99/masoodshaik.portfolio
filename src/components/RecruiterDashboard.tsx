/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { UserCheck, Sparkles, Building, PhoneCall, Copy, Check, Star, Cpu } from "lucide-react";

export default function RecruiterDashboard() {
  const [selectedRole, setSelectedRole] = useState<"Full Stack Developer" | "AI & Computer Vision" | "Software Engineer">("AI & Computer Vision");
  const [copiedText, setCopiedText] = useState<{ [key: string]: boolean }>({});

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText((prev) => ({ ...prev, [label]: true }));
    setTimeout(() => {
      setCopiedText((prev) => ({ ...prev, [label]: false }));
    }, 2000);
  };

  const getRoleMetrics = () => {
    switch (selectedRole) {
      case "AI & Computer Vision":
        return {
          score: 95,
          matchReason: "Demonstrated production model integration: deployed YOLOv8 object classifications with OpenCV multi-zone ROI mappings + NASSCOM Artificial Intelligence qualifications.",
          keys: ["OpenCV Vision", "YOLOv8 Algorithms", "Python Scripting", "Analytical Math"]
        };
      case "Full Stack Developer":
        return {
          score: 88,
          matchReason: "Solid training in modern UI structures during high-workload SAREDUFY internship, combined with Coaching Hub SQL database tables and CSS frameworks.",
          keys: ["HTML5 / CSS3", "Tailwind System", "JS / React Node", "MySQL Queries"]
        };
      case "Software Engineer":
        return {
          score: 90,
          matchReason: "Rigorous algorithmic C programming foundations, high EAPCET state ranking, 7.3 CGPA scholarship standing, and structured Windows OS debugging expertise.",
          keys: ["C Programming", "Data Structures", "System Designing", "Team Leadership"]
        };
    }
  };

  const currentMetrics = getRoleMetrics();

  return (
    <div className="w-full bg-slate-900 border-2 border-emerald-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
      {/* Dynamic Cyber highlight light bar */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-emerald-950/40 border border-emerald-800/40 rounded-xl text-emerald-400">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-450">
                PORTFOLIO TELEMETRY
              </span>
              <span className="animate-pulse w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
            <h3 className="text-lg font-display font-bold text-white tracking-tight">
              Recruiter Strategy Console
            </h3>
          </div>
        </div>
        
        {/* Availability Badge */}
        <div className="self-start md:self-center bg-slate-950 px-3 py-1 rounded-full border border-slate-850 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px] font-mono text-slate-300">
            Available: 2023-2027 CSE (Summer/Fall Internships)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Role Matcher Simulator */}
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed font-mono">
            SELECT A PIPELINE ROLE TO ASSESS SHAIK MASOOD'S DYNAMIC PROFILE STRENGTH:
          </p>
          
          <div className="flex gap-2 select-none overflow-x-auto pb-1 scrollbar-none">
            {(["AI & Computer Vision", "Full Stack Developer", "Software Engineer"] as const).map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors whitespace-nowrap cursor-pointer ${
                  selectedRole === role
                    ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                    : "bg-slate-950 text-slate-500 hover:text-slate-350 border border-slate-900"
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-900 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-slate-300 font-mono">Estimated Capability Score:</span>
              <div className="flex items-center gap-2">
                {/* Score count display */}
                <span className="text-xl font-mono font-black text-emerald-400">{currentMetrics.score}%</span>
                <span className="text-xs font-mono text-slate-500">Match</span>
              </div>
            </div>

            {/* Simulated Animated Match Bar */}
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
              <motion.div
                key={selectedRole}
                initial={{ width: 0 }}
                animate={{ width: `${currentMetrics.score}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full"
              />
            </div>

            {/* Match Reason Text */}
            <p className="text-[11px] text-slate-400 leading-normal leading-relaxed italic">
              "{currentMetrics.matchReason}"
            </p>

            {/* Aligned Keyword badges */}
            <div>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                Matching Competencies
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentMetrics.keys.map((k) => (
                  <span
                    key={k}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    + {k}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Instant Hiring Actions Credentials Grid */}
        <div className="lg:col-span-5 space-y-3 font-mono">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">
            Quick Ingestion credentials
          </span>

          {/* Email Channel */}
          <div className="p-3 bg-slate-950 border border-slate-905 rounded-xl flex items-center justify-between">
            <div className="min-w-0">
              <span className="text-[9px] text-slate-500 uppercase block">DIRECT EMAIL</span>
              <span className="text-xs text-white truncate block mt-0.5 select-all">
                masoodshaik448@gmail.com
              </span>
            </div>
            <button
              onClick={() => handleCopy("masoodshaik448@gmail.com", "email")}
              className="p-1.5 rounded hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {copiedText["email"] ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Phone Channel */}
          <div className="p-3 bg-slate-950 border border-slate-905 rounded-xl flex items-center justify-between">
            <div className="min-w-0">
              <span className="text-[9px] text-slate-500 uppercase block">DIRECT CALL</span>
              <span className="text-xs text-white truncate block mt-0.5 select-all">
                +91 6303589664
              </span>
            </div>
            <button
              onClick={() => handleCopy("6303589664", "phone")}
              className="p-1.5 rounded hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {copiedText["phone"] ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <PhoneCall className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Location / Status */}
          <div className="p-3 bg-slate-950 border border-slate-905 rounded-xl">
            <span className="text-[9px] text-slate-500 uppercase block">MOBILITY DETAILS</span>
            <span className="text-xs text-slate-350 block mt-0.5">
              Rayachoti, Andhra Pradesh, India
            </span>
            <span className="text-[10px] text-emerald-400 mt-1 block font-semibold">
              Open to Remote & Onsite travel
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
