/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, MapPin, Calendar, Award, Star } from "lucide-react";
import { educationData } from "../data";

export default function PortfolioTimeline() {
  const [selectedNode, setSelectedNode] = useState<number>(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Interactive Node Controls (Left) */}
      <div className="lg:col-span-5 space-y-3 relative">
        <h4 className="text-xs font-mono tracking-wider font-semibold uppercase text-slate-500 mb-4 px-2">
          Academic Progress Path
        </h4>

        {/* Timeline Path Line */}
        <div className="absolute left-6 top-12 bottom-6 w-0.5 bg-slate-800 z-0 hidden sm:block" />

        {educationData.map((edu, idx) => {
          const isSelected = selectedNode === idx;
          return (
            <motion.div
              key={idx}
              whileHover={{ x: 4 }}
              onClick={() => setSelectedNode(idx)}
              className={`relative z-10 p-4 rounded-xl border flex items-start gap-4 cursor-pointer transition-all ${
                isSelected
                  ? "bg-slate-900 border-cyan-500/40 shadow-lg text-white"
                  : "bg-slate-950/40 border-slate-905 hover:bg-slate-900/40 text-slate-400"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] shrink-0 border transition-colors ${
                  isSelected
                    ? "bg-cyan-950 text-cyan-400 border-cyan-500"
                    : "bg-slate-900 text-slate-500 border-slate-800"
                }`}
              >
                0{3 - idx}
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-x-2">
                  <span className="text-[10px] font-mono leading-none py-1 text-cyan-400">
                    {edu.session}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-800/30 px-1.5 py-0.5 rounded">
                    Score: {edu.score}
                  </span>
                </div>
                <h5 className={`text-sm font-semibold mt-1 tracking-tight ${isSelected ? "text-white" : "text-slate-350"}`}>
                  {edu.degree}
                </h5>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-600" /> {edu.institution.split(" (")[0]}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Intelligence Panel (Right) */}
      <div className="lg:col-span-7 h-full">
        <motion.div
          key={selectedNode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 h-full flex flex-col justify-between backdrop-blur-md"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-cyan-950/50 border border-cyan-800/40 rounded-xl text-cyan-450">
                <GraduationCap className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">
                  EDUCATION EXP_INFO_FILE
                </span>
                <h3 className="text-lg font-display font-semibold text-white tracking-tight leading-snug">
                  {educationData[selectedNode].degree}
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-900">
                  <span className="text-slate-500 block text-[9px] uppercase">Institution</span>
                  <span className="text-slate-300 font-medium block mt-0.5">
                    {educationData[selectedNode].institution}
                  </span>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-900">
                  <span className="text-slate-500 block text-[9px] uppercase">Session Duration</span>
                  <span className="text-cyan-400 font-medium block mt-0.5">
                    {educationData[selectedNode].session}
                  </span>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-900 sm:col-span-2">
                  <span className="text-slate-500 block text-[9px] uppercase">Campus Location</span>
                  <span className="text-slate-300 font-medium block mt-0.5">
                    {educationData[selectedNode].location}
                  </span>
                </div>
              </div>

              {/* Dynamic Academic Achievements Indicator */}
              <div className="pt-2">
                <h4 className="text-xs font-mono tracking-wider font-semibold uppercase text-slate-500 mb-2">
                  Rigorous Curriculum highlights
                </h4>
                <ul className="space-y-2">
                  {educationData[selectedNode].highlights.map((hlt, id) => (
                    <li key={id} className="text-xs text-slate-350 flex items-start gap-2 leading-relaxed">
                      <Star className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                      <span>{hlt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-850/60 pt-4 mt-6 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Verified Registry: Score level</span>
            <span className="text-emerald-400 font-semibold bg-emerald-950/20 px-2 py-1 rounded border border-emerald-800/20">
              {educationData[selectedNode].score}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
