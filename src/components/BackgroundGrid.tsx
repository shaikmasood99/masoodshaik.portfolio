/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  opacity: number;
}

export default function BackgroundGrid() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate static nodes that look like a constellation or slow-rising digital bits
    const initialParticles: Particle[] = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      speedY: -(Math.random() * 0.15 + 0.05),
      opacity: Math.random() * 0.5 + 0.2,
    }));
    setParticles(initialParticles);

    let animationFrameId: number;

    const updateParticles = () => {
      setParticles((prev) =>
        prev.map((p) => {
          let newY = p.y + p.speedY;
          if (newY < -5) {
            newY = 105; // Reset to loop up
          }
          return { ...p, y: newY };
        })
      );
      animationFrameId = requestAnimationFrame(updateParticles);
    };

    updateParticles();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Dynamic Cyber Tech Network Grid */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.15]" 
        style={{ maskImage: "radial-gradient(ellipse at center, black 60%, transparent 100%)" }}
      />
      
      {/* Futuristic Scanlines */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-emerald-500/1 to-transparent opacity-10 pointer-events-none" />

      {/* Radiant Glow Blobs in Corners */}
      <div className="absolute top-[10%] left-[15%] w-[35rem] h-[35rem] rounded-full bg-cyan-700/10 blur-[120px]" />
      <div className="absolute bottom-[20%] right-[10%] w-[40rem] h-[40rem] rounded-full bg-emerald-900/10 blur-[130px]" />
      <div className="absolute top-[40%] right-[30%] w-[30rem] h-[30rem] rounded-full bg-blue-900/10 blur-[100px]" />

      {/* Floating Network Nodes */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute bg-cyan-400 rounded-full transition-transform duration-100 ease-out"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            boxShadow: p.size > 2 ? "0 0 8px #22d3ee" : "none",
          }}
        />
      ))}
      
      {/* Decorative vertical coordinates representing tech-cyber grids */}
      <div className="absolute left-6 top-1/4 flex flex-col space-y-2 opacity-15 font-mono text-[9px] text-cyan-400">
        <span>SYS_INIT [Active]</span>
        <span>CORE.SEC : 516269</span>
        <span>LAT_7.3 : R_CHOTI</span>
      </div>
      <div className="absolute right-6 top-1/3 flex flex-col space-y-2 opacity-15 font-mono text-[9px] text-emerald-400 text-right">
        <span>B.TECH_S8 : 2023_2027</span>
        <span>DB_STATE : CONNECTED</span>
        <span>PORT_V : 3000</span>
      </div>
    </div>
  );
}
