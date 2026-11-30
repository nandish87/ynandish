import React from 'react';
import { User, Sparkles, Code2, Rocket, Globe2, Briefcase, GraduationCap, Bot } from 'lucide-react';

export default function About({ personal }) {
  const highlights = [
    {
      icon: Briefcase,
      title: "Monolith Agency",
      description: "Web Developer at Monolith (getmonolith.in) crafting high-performance, memorable web systems.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: GraduationCap,
      title: "B.Tech in Artificial Intelligence",
      description: "Pursuing engineering with deep focus on autonomous AI workflows, Machine Learning, and algorithms.",
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: Globe2,
      title: "Production Platforms",
      description: "Contributed to live enterprise portals including glocalresearchub.com and getmonolith.in.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Bot,
      title: "AI-Assisted Engineering",
      description: "Leveraging cutting-edge tools (Google Antigravity, Claude Code, Cursor) to architect resilient code at 3x speed.",
      color: "from-amber-500 to-emerald-500",
    },
  ];

  return (
    <section id="about" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <User className="w-3.5 h-3.5" />
            <span>About Nandish</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Building The Future With <span className="text-gradient">AI & 3D Engineering</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Bridging modern web frameworks, agency production standards, and agentic AI tools.
          </p>
        </div>

        {/* 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Left: Glass Bio Card */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span>Passionate about smart, unforgettable web experiences</span>
              <span className="text-cyan-400">⚡</span>
            </h3>
            <p className="text-slate-300 leading-relaxed mb-4 text-sm sm:text-base">
              I'm a <strong>Web Developer at Monolith Agency</strong> (<a href="https://getmonolith.in" target="_blank" rel="noreferrer" className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300">getmonolith.in</a>) and a <strong>B.Tech student in Artificial Intelligence</strong>.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6 text-sm sm:text-base">
              I have contributed to production platforms including <strong>Monolith</strong> and <strong>Glocal Research Hub</strong> (<a href="https://grh-website.pages.dev" target="_blank" rel="noreferrer" className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300">glocalresearchub.com</a>). As a fast learner passionate about AI-assisted engineering, I turn ambitious ideas into clean, fast, and visually stunning web systems.
            </p>

            {/* Quick Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs sm:text-sm">
              <div>
                <span className="block text-slate-500 text-[11px] uppercase font-bold tracking-wider">Agency</span>
                <span className="text-slate-200 font-medium">Monolith</span>
              </div>
              <div>
                <span className="block text-slate-500 text-[11px] uppercase font-bold tracking-wider">Education</span>
                <span className="text-slate-200 font-medium">B.Tech in AI</span>
              </div>
              <div>
                <span className="block text-slate-500 text-[11px] uppercase font-bold tracking-wider">Status</span>
                <span className="text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available For Hire
                </span>
              </div>
            </div>
          </div>

          {/* Right: Key Milestones */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="glass-card p-6 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-950/40 to-slate-900/60">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">Agency & Client Work</h4>
                  <p className="text-xs text-slate-400">Shipped live production software</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm">
                From luxury retail e-commerce showcases (Y. Jayaram Silks) to international research platforms (Glocal Research Hub).
              </p>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-950/40 to-slate-900/60">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">Autonomous AI Agents</h4>
                  <p className="text-xs text-slate-400">Next-gen software architecture</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm">
                Combining prompt engineering, AI chatbots, and code generation agents to deliver software at unprecedented velocities.
              </p>
            </div>
          </div>

        </div>

        {/* 4 Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl relative group hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} p-[1px] mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h4 className="text-white font-bold text-base mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
