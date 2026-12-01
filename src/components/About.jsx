import React from 'react';
import { motion } from 'framer-motion';
import { User, Rocket, Globe2, Briefcase, GraduationCap, Bot } from 'lucide-react';

export default function About({ theme }) {
  const highlights = [
    {
      icon: Briefcase,
      title: 'Monolith Agency',
      description: 'Web Developer at Monolith (getmonolith.in) crafting high-performance, memorable web systems.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: GraduationCap,
      title: 'B.Tech in Artificial Intelligence',
      description: 'Pursuing engineering with deep focus on autonomous AI workflows, Machine Learning, and algorithms.',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Globe2,
      title: 'Production Platforms',
      description: 'Contributed to live enterprise portals including glocalresearchub.com and getmonolith.in.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Bot,
      title: 'AI-Assisted Engineering',
      description: 'Leveraging cutting-edge tools (Google Antigravity, Claude Code, Cursor) to architect resilient code at 3x speed.',
      color: 'from-amber-500 to-emerald-500',
    },
  ];

  return (
    <section id="about" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider mb-3 ${
              theme.isDark
                ? 'bg-indigo-500/15 border-indigo-400/35 text-indigo-300'
                : 'bg-sky-500/10 border-sky-500/30 text-sky-700'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>About Nandish</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 ${theme.textPrimary}`}>
            Building The Future With <span className={theme.headingGradient}>AI & 3D Engineering</span>
          </h2>
          <p className={`text-base sm:text-lg ${theme.textMuted}`}>
            Bridging modern web frameworks, agency production standards, and agentic AI tools.
          </p>
        </motion.div>

        {/* 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Left: Glass Bio Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 p-6 sm:p-8 rounded-3xl relative overflow-hidden ${theme.card}`}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <h3 className={`text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2 ${theme.textPrimary}`}>
              <span>Passionate about smart, unforgettable web experiences</span>
              <span className="text-sky-500">⚡</span>
            </h3>
            <p className={`leading-relaxed mb-4 text-sm sm:text-base ${theme.textSecondary}`}>
              I'm a <strong>Web Developer at Monolith Agency</strong> (
              <a
                href="https://getmonolith.in"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-500 font-semibold underline underline-offset-4 hover:text-sky-500"
              >
                getmonolith.in
              </a>
              ) and a <strong>B.Tech student in Artificial Intelligence</strong>.
            </p>
            <p className={`leading-relaxed mb-6 text-sm sm:text-base ${theme.textMuted}`}>
              I have contributed to production platforms including <strong>Monolith</strong> and{' '}
              <strong>Glocal Research Hub</strong> (
              <a
                href="https://grh-website.pages.dev"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-500 font-semibold underline underline-offset-4 hover:text-sky-500"
              >
                glocalresearchub.com
              </a>
              ). As a fast learner passionate about AI-assisted engineering, I turn ambitious ideas into clean, fast, and visually stunning web systems.
            </p>

            {/* Quick Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-400/20 text-xs sm:text-sm">
              <div>
                <span className={`block text-[11px] uppercase font-bold tracking-wider ${theme.textSubtle}`}>
                  Agency
                </span>
                <span className={`font-semibold ${theme.textPrimary}`}>Monolith</span>
              </div>
              <div>
                <span className={`block text-[11px] uppercase font-bold tracking-wider ${theme.textSubtle}`}>
                  Education
                </span>
                <span className={`font-semibold ${theme.textPrimary}`}>B.Tech in AI</span>
              </div>
              <div>
                <span className={`block text-[11px] uppercase font-bold tracking-wider ${theme.textSubtle}`}>
                  Status
                </span>
                <span className={`font-semibold flex items-center gap-1.5 ${theme.isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available For Hire
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Key Milestones */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className={`p-6 rounded-3xl transition-transform duration-300 hover:-translate-y-1 ${theme.card}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-500/15 border border-sky-500/35 flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-sky-500" />
                </div>
                <div>
                  <h4 className={`font-bold text-base ${theme.textPrimary}`}>Agency & Client Work</h4>
                  <p className={`text-xs ${theme.textSubtle}`}>Shipped live production software</p>
                </div>
              </div>
              <p className={`text-sm ${theme.textMuted}`}>
                From luxury retail e-commerce showcases (Y. Jayaram Silks) to international research platforms (Glocal Research Hub).
              </p>
            </div>

            <div className={`p-6 rounded-3xl transition-transform duration-300 hover:-translate-y-1 ${theme.card}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/15 border border-purple-500/35 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <h4 className={`font-bold text-base ${theme.textPrimary}`}>Autonomous AI Agents</h4>
                  <p className={`text-xs ${theme.textSubtle}`}>Next-gen software architecture</p>
                </div>
              </div>
              <p className={`text-sm ${theme.textMuted}`}>
                Combining prompt engineering, AI chatbots, and code generation agents to deliver software at unprecedented velocities.
              </p>
            </div>
          </motion.div>
        </div>

        {/* 4 Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`p-6 rounded-2xl relative group transition-all duration-300 ${theme.card}`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} p-[1.5px] mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <div
                    className={`w-full h-full rounded-[10.5px] flex items-center justify-center ${
                      theme.isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-800'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <h4 className={`font-bold text-base mb-2 group-hover:text-indigo-500 transition-colors ${theme.textPrimary}`}>
                  {item.title}
                </h4>
                <p className={`text-xs sm:text-sm leading-relaxed ${theme.textMuted}`}>
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
