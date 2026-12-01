import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building } from 'lucide-react';

export default function Experience({ timeline, theme }) {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <section id="experience" className={`relative py-24 z-10 ${theme.sectionAltBg}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
                ? 'bg-blue-500/15 border-blue-400/35 text-blue-300'
                : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-700'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 ${theme.textPrimary}`}>
            Professional <span className={theme.headingGradient}>Experience & Path</span>
          </h2>
          <p className={`text-base sm:text-lg ${theme.textMuted}`}>
            A track record of shipping fast, responsive, and reliable digital products.
          </p>
        </motion.div>

        {/* Interactive Timeline Component */}
        <div className={`relative pl-6 sm:pl-8 border-l-2 space-y-10 ml-2 sm:ml-4 ${theme.accentLine}`}>
          {timeline.map((item, idx) => {
            const isSelected = activeItem === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={() => setActiveItem(idx)}
                onClick={() => setActiveItem(idx)}
                className="relative group cursor-pointer"
              >
                {/* Glowing Timeline Node */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center shadow-lg ${
                    theme.isDark ? 'bg-slate-950' : 'bg-white'
                  } ${
                    isSelected
                      ? 'border-indigo-500 scale-125 shadow-indigo-500/40'
                      : 'border-sky-400 group-hover:scale-110'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? 'bg-indigo-500 animate-ping' : 'bg-sky-400'
                    }`}
                  />
                </div>

                {/* Timeline Milestone */}
                <div
                  className={`p-6 sm:p-7 rounded-3xl transition-all duration-300 ${theme.card} ${
                    isSelected ? 'ring-2 ring-indigo-500/40 -translate-y-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${
                        theme.isDark
                          ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                          : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}
                    >
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </span>
                    <span className={`text-xs flex items-center gap-1 font-medium ${theme.textMuted}`}>
                      <Building className="w-3.5 h-3.5 opacity-70" />
                      {item.company}
                    </span>
                  </div>

                  <h3 className={`text-lg sm:text-xl font-bold mb-2 group-hover:text-indigo-500 transition-colors ${theme.textPrimary}`}>
                    {item.role}
                  </h3>

                  <p className={`text-sm leading-relaxed mb-4 ${theme.textMuted}`}>
                    {item.description}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className={`px-2.5 py-0.5 rounded-lg text-[11px] font-medium ${theme.tag}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
