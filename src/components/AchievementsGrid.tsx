/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Award, ShieldAlert, BookOpen, SwatchBook, Swords, Landmark, ExternalLink, Calendar } from "lucide-react";
import { achievementsData } from "../data";

export default function AchievementsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* CARD 1: Gold Medal Incubation & Entrepreneurship (Double Wide) */}
      <motion.div
        whileHover={{ y: -4 }}
        className="md:col-span-2 bg-gradient-to-br from-indigo-950/20 via-slate-900/40 to-cyan-900/20 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden backdrop-blur-md group hover:border-cyan-500/30 transition-all duration-300"
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors" />

        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-yellow-950/40 border border-yellow-800/40 rounded-xl text-yellow-450 text-xs font-mono font-bold flex items-center gap-1">
              <Award className="w-4 h-4 text-yellow-500" />
              <span>GOLD AWARD</span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">MITS INNOVATION</span>
          </div>

          <h3 className="text-xl font-display font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">
            {achievementsData[0].title}
          </h3>
          <p className="text-xs text-slate-405 mt-2 max-w-lg leading-relaxed">
            {achievementsData[0].description}
          </p>
        </div>

        <div className="border-t border-slate-800/50 pt-4 mt-6 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>Authority: {achievementsData[0].issuer}</span>
          <span className="text-cyan-400 font-semibold">{achievementsData[0].valueText}</span>
        </div>
      </motion.div>

      {/* CARD 2: NASSCOM Certified (Single box) */}
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between shadow-lg backdrop-blur-md hover:border-cyan-500/30 transition-all group"
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-cyan-950/40 border border-cyan-800/30 rounded-xl text-cyan-400">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono text-slate-500">AI DEEPWORK</span>
          </div>
          <h4 className="text-md font-display font-semibold text-white tracking-tight group-hover:text-cyan-400">
            {achievementsData[1].title}
          </h4>
          <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
            {achievementsData[1].description}
          </p>
        </div>
        <div className="pt-4 text-[10px] font-mono text-slate-500 border-t border-slate-800/50 mt-4">
          NASSCOM Futureskills Prime
        </div>
      </motion.div>

      {/* CARD 3: Saredufy Internship (Single Box) */}
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between shadow-lg backdrop-blur-md hover:border-cyan-500/30 transition-all group"
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-emerald-950/40 border border-emerald-800/30 rounded-xl text-emerald-400">
              <SwatchBook className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {achievementsData[2].date}
            </span>
          </div>
          <h4 className="text-md font-display font-semibold text-white tracking-tight group-hover:text-emerald-400">
            {achievementsData[2].title}
          </h4>
          <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
            {achievementsData[2].description}
          </p>
        </div>
        <div className="pt-4 text-[10px] font-mono text-slate-500 border-t border-slate-800/50 mt-4 flex justify-between">
          <span>{achievementsData[2].issuer}</span>
          <span className="text-emerald-405 font-bold">Completed</span>
        </div>
      </motion.div>

      {/* CARD 4: EAPCET (Single Box) */}
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between shadow-lg backdrop-blur-md hover:border-cyan-500/30 transition-all group"
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-blue-950/40 border border-blue-800/30 rounded-xl text-blue-400">
              <Landmark className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono text-slate-500">AP STATE EXAM</span>
          </div>
          <h4 className="text-md font-display font-semibold text-white tracking-tight group-hover:text-cyan-400">
            {achievementsData[3].title}
          </h4>
          <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
            {achievementsData[3].description}
          </p>
        </div>
        <div className="pt-4 text-[10px] font-mono text-slate-500 border-t border-slate-800/50 mt-4">
          APSCHE Exam Board
        </div>
      </motion.div>

      {/* CARD 5: Esports Champions (Double Wide) */}
      <motion.div
        whileHover={{ y: -4 }}
        className="md:col-span-2 bg-gradient-to-br from-purple-950/10 via-slate-900/40 to-rose-950/10 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden backdrop-blur-md group hover:border-rose-500/30 transition-all duration-300"
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-colors" />

        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-rose-950/40 border border-rose-800/40 rounded-xl text-rose-450 text-xs font-mono font-bold flex items-center gap-1">
              <Swords className="w-4 h-4 text-rose-500" />
              <span>CO-CURRICULAR CHAMPIONS</span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">ASHV SPORTS</span>
          </div>

          <h3 className="text-xl font-display font-bold text-white tracking-tight group-hover:text-rose-400 transition-colors">
            {achievementsData[4].title}
          </h3>
          <p className="text-xs text-slate-405 mt-2 max-w-lg leading-relaxed">
            {achievementsData[4].description}
          </p>
        </div>

        <div className="border-t border-slate-800/50 pt-4 mt-6 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>Authority: {achievementsData[4].issuer}</span>
          <span className="text-rose-400 font-semibold">{achievementsData[4].valueText}</span>
        </div>
      </motion.div>
    </div>
  );
}
