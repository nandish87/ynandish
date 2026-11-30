import React from 'react';
import { Briefcase, Calendar, Building, Sparkles } from 'lucide-react';

export default function Experience({ timeline }) {
  return (
    <section id="experience" className="relative py-24 z-10 bg-slate-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Professional <span className="text-gradient">Experience & Path</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A track record of shipping fast, responsive, and reliable digital products.
          </p>
        </div>

        {/* Timeline Component */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-500/30 space-y-12 ml-2 sm:ml-4">
          {timeline.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Glowing Timeline Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:border-indigo-400 group-hover:scale-125 transition-all duration-300 flex items-center justify-center shadow-lg shadow-cyan-500/40">
                <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:bg-indigo-300 animate-pulse" />
              </div>

              {/* Timeline Card */}
              <div className="glass-card p-6 sm:p-7 rounded-3xl hover:border-indigo-500/40 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30 flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" />
                    {item.period}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                    <Building className="w-3.5 h-3.5 text-slate-500" />
                    {item.company}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.role}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-0.5 rounded-lg bg-slate-900 border border-white/5 text-[11px] font-medium text-slate-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
