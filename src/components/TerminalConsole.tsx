/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Terminal, Shield, Cpu, RefreshCw, Send, Check } from "lucide-react";
import { skillsData, projectsData, achievementsData } from "../data";

interface LogLine {
  text: string;
  type: "input" | "system" | "success" | "error" | "data";
  timestamp: string;
}

export default function TerminalConsole() {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogLine[]>([
    {
      text: "SHAIK_MASOOD_SECURE_V1.4.2 ONLINE. CONNECTED SYSTEM [3000].",
      type: "system",
      timestamp: "09:13:47"
    },
    {
      text: "Type 'help' to review console triggers, or tap quick nodes below.",
      type: "system",
      timestamp: "09:13:48"
    }
  ]);

  const [terminalOpen, setTerminalOpen] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of logs
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  const getTimestamp = () => {
    const now = new Date();
    return now.toTimeString().split(" ")[0];
  };

  const handleCommand = (cmdText: string) => {
    const rawCmd = cmdText.trim();
    if (!rawCmd) return;

    const lowerCmd = rawCmd.toLowerCase();
    const newLogs = [...logs, { text: `masood-usr@cyber:~ $ ${rawCmd}`, type: "input" as const, timestamp: getTimestamp() }];

    switch (lowerCmd) {
      case "help":
        newLogs.push(
          { text: "=== REGISTERED CONSOLE SIGNALS ===", type: "system", timestamp: getTimestamp() },
          { text: "  about         - Print Shaik Masood's core career mission statement", type: "data", timestamp: getTimestamp() },
          { text: "  skills        - Display tech competencies parsed from telemetry", type: "data", timestamp: getTimestamp() },
          { text: "  projects      - Display current active project frameworks & roles", type: "data", timestamp: getTimestamp() },
          { text: "  achievements  - Map registered gold achievements, EAPCET & certifications", type: "data", timestamp: getTimestamp() },
          { text: "  contacts      - List direct active gateways, emails, and phone channels", type: "data", timestamp: getTimestamp() },
          { text: "  clear         - Wipe standard terminal console log stack", type: "system", timestamp: getTimestamp() },
          { text: "  hire          - Print dedicated recruiter welcome intelligence", type: "success", timestamp: getTimestamp() }
        );
        break;

      case "about":
        newLogs.push(
          { text: "=== SYSTEM IDENT: SHAIK MASOOD ===", type: "system", timestamp: getTimestamp() },
          { text: "  ROLE: B.Tech Computer Science and Engineering (Artificial Intelligence) Student @ MITS (2023 - 2027)", type: "data", timestamp: getTimestamp() },
          { text: "  CORE: Highly detail-oriented. Passionate about software engineering, Artificial Intelligence foundations, and high-performance Web Technologies.", type: "data", timestamp: getTimestamp() },
          { text: "  STATUS: Enthusiastic, fast learner, and collaborative team player aiming for cutting-edge corporate projects.", type: "success", timestamp: getTimestamp() }
        );
        break;

      case "skills":
        newLogs.push(
          { text: "=== TELEMETRY TECHNICAL STACK ===", type: "system", timestamp: getTimestamp() },
          ...skillsData.map(s => ({
            text: `  [${s.category.toUpperCase().padEnd(12)}] ${s.name}`,
            type: "data" as const,
            timestamp: getTimestamp()
          }))
        );
        break;

      case "projects":
        newLogs.push(
          { text: "=== DEPLOYED APPLICATIONS ===", type: "system", timestamp: getTimestamp() },
          ...projectsData.map(p => ({
            text: `  ⚡ ${p.title.toUpperCase()}\n     Env: ${p.environment} | Stack: ${p.languages.join(", ")}\n     Summary: ${p.description}`,
            type: "data" as const,
            timestamp: getTimestamp()
          }))
        );
        break;

      case "achievements":
        newLogs.push(
          { text: "=== REGISTERED DISTINCTIONS ===", type: "system", timestamp: getTimestamp() },
          ...achievementsData.map(a => ({
            text: `  🏆 ${a.title.toUpperCase()} [${a.valueText}]\n     Issuer: ${a.issuer}\n     Spec: ${a.description}`,
            type: "data" as const,
            timestamp: getTimestamp()
          }))
        );
        break;

      case "contacts":
        newLogs.push(
          { text: "=== INSTANT GATEWAYS ===", type: "system", timestamp: getTimestamp() },
          { text: "  📧 Primary Email  : masoodshaik448@gmail.com", type: "data", timestamp: getTimestamp() },
          { text: "  📧 Academic Email : 23691A31A2@mits.ac.in", type: "data", timestamp: getTimestamp() },
          { text: "  📞 Active Phone 1 : +91 6303589664", type: "data", timestamp: getTimestamp() },
          { text: "  📞 Active Phone 2 : +91 9705428618", type: "data", timestamp: getTimestamp() },
          { text: "  🌐 GitHub Repo    : https://github.com/shaikmasood99/project.git", type: "success", timestamp: getTimestamp() },
          { text: "  🌐 LinkedIn Bio   : www.linkedin.com/in/shaik-masood-51637727a", type: "success", timestamp: getTimestamp() }
        );
        break;

      case "hire":
        newLogs.push(
          { text: "✨ RECRUITER TRANSMISSION INCOMING...", type: "system", timestamp: getTimestamp() },
          { text: "  Dear Recruiter, thank you for checking my terminal. I am dynamic, highly motivated to tackle real-world development workflows, and actively looking for internship and junior software engineering roles. I bring strong C & Python, computer vision experience (YOLOv8/OpenCV), web building mastery, and active academic drive with 7.3 CGPA. I would love to chat!", type: "success", timestamp: getTimestamp() }
        );
        break;

      case "clear":
        setLogs([]);
        setInput("");
        return;

      default:
        newLogs.push({
          text: `Command '${rawCmd}' not recognized. Type 'help' to review live telemetry triggers.`,
          type: "error",
          timestamp: getTimestamp()
        });
    }

    setLogs(newLogs);
    setInput("");
  };

  const handlePresetClick = (cmd: string) => {
    handleCommand(cmd);
  };

  return (
    <div className="w-full bg-slate-950/80 border border-slate-800 rounded-xl overflow-hidden shadow-2xl backdrop-blur-md">
      {/* Chrome Terminal Header */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="font-mono text-xs text-gray-400">masood-interactive@cyber-core: ~</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80 opacity-75" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80 opacity-75" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/80 opacity-75" />
        </div>
      </div>

      {/* Terminal Viewports */}
      {terminalOpen && (
        <div className="p-4">
          <div
            ref={containerRef}
            className="h-64 font-mono text-[11px] md:text-xs overflow-y-auto space-y-2 mb-3 scrollbar-thin scrollbar-thumb-slate-800"
          >
            {logs.map((log, index) => (
              <div
                key={index}
                className={`leading-relaxed whitespace-pre-wrap ${
                  log.type === "input"
                    ? "text-slate-300"
                    : log.type === "system"
                    ? "text-cyan-400 font-semibold"
                    : log.type === "success"
                    ? "text-emerald-400"
                    : log.type === "error"
                    ? "text-rose-400 font-medium"
                    : "text-slate-400"
                }`}
              >
                <span className="text-slate-600 mr-2 text-[10px] select-none">[{log.timestamp}]</span>
                {log.text}
              </div>
            ))}
          </div>

          {/* Quick Trigger Chips */}
          <div className="flex flex-wrap gap-1.5 mb-3 select-none pb-2 border-b border-slate-900">
            <span className="text-[10px] font-mono text-slate-500 self-center mr-1">QUICK NODES:</span>
            {["help", "about", "skills", "projects", "contacts", "hire"].map((preset) => (
              <button
                key={preset}
                onClick={() => handlePresetClick(preset)}
                className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-950 transition-colors font-mono text-[10px] text-cyan-400 cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Manual Input Panel */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(input);
            }}
            className="flex items-center space-x-2 bg-slate-900/60 border border-slate-800 rounded px-2 py-1"
          >
            <span className="font-mono text-xs text-emerald-400 select-none">masood-usr@cyber:~ $</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. skills, hire, or help..."
              className="flex-1 bg-transparent border-none outline-hidden font-mono text-xs text-white placeholder-slate-600 focus:ring-0"
              autoComplete="off"
            />
            <button
              type="submit"
              className="p-1 px-2 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50 hover:bg-cyan-900 hover:text-white transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
