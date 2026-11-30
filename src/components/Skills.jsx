import React, { useState } from 'react';
import { Layers, Code2, Boxes, Palette, FileCode, Flame, Server, Terminal, Database, Cloud, Network, GitBranch, Box, PenTool, Cpu, Zap } from 'lucide-react';

const iconMap = {
  Code2,
  Boxes,
  Palette,
  FileCode,
  Flame,
  Server,
  Terminal,
  Database,
  Cloud,
  Network,
  GitBranch,
  Box,
  PenTool,
  Cpu,
  Zap
};

export default function Skills({ skills }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="relative py-24 z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Tech Stack & Tools</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Technologies I Use To <span className="text-gradient">Build The Future</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A comprehensive suite of modern frameworks, 3D graphics libraries, and infrastructure tools.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {skills.map((category, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === idx
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg shadow-indigo-500/30 border border-cyan-400/40'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/5 hover:border-white/20'
              }`}
            >
              {category.category}
            </button>
          ))}
        </div>

        {/* Active Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skills[activeTab].items.map((skill, idx) => {
            const IconComponent = iconMap[skill.icon] || Code2;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl relative group hover:border-cyan-400/50 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-500/10 transition-colors">
                    <IconComponent className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-sm font-bold text-slate-400 group-hover:text-cyan-300 font-mono">
                    {skill.level}%
                  </span>
                </div>

                <h4 className="text-white font-bold text-base mb-3 group-hover:text-white transition-colors">
                  {skill.name}
                </h4>

                {/* Animated Level Bar */}
                <div className="w-full h-2 rounded-full bg-slate-800/80 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-700 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* 3D Orbiting Badges Banner */}
        <div className="mt-16 p-6 rounded-3xl glass-card border border-white/10 max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-4">
            Always expanding my toolkit
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {["Three.js", "WebGL", "React 19", "Tailwind CSS", "TypeScript", "Node.js", "Next.js", "GraphQL", "Docker", "Figma", "Blender", "Vite"].map((tag, i) => (
              <span
                key={i}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs font-medium text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
