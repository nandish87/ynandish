import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Monitor,
  Smartphone,
  CheckCircle2,
  Globe,
  Sparkles,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function Projects({ projects, theme }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [deviceView, setDeviceView] = useState('desktop'); // 'desktop' | 'mobile'
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef(null);

  const safeProjects = projects && projects.length > 0 ? projects : [];
  const activeProject = safeProjects[activeIndex] || safeProjects[0];

  const selectProject = (index) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % safeProjects.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + safeProjects.length) % safeProjects.length);
  };

  // Auto-orbit through projects so the stage stays dynamic and engaging
  useEffect(() => {
    if (!isAutoPlay || isPausedByHover || safeProjects.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % safeProjects.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isAutoPlay, isPausedByHover, safeProjects.length]);

  // 3D cursor tilt on the live preview window
  const handleStageMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setTilt({ x: -y * 7, y: x * 9 });
  };

  const handleStageMouseLeave = () => {
    setIsPausedByHover(false);
    setTilt({ x: 0, y: 0 });
  };

  if (!activeProject) return null;

  const slideVariants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 48 : -48,
      scale: 0.96,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -48 : 48,
      scale: 0.96,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section id="projects" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider mb-3 ${
              theme.isDark
                ? 'bg-purple-500/15 border-purple-400/35 text-purple-300'
                : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-700'
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Interactive Project Theatre</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 ${theme.textPrimary}`}>
            Explore Live <span className={theme.headingGradient}>Creations & Launches</span>
          </h2>
          <p className={`text-base sm:text-lg ${theme.textMuted}`}>
            Switch between projects, toggle Desktop/Mobile previews, or click the interactive browser stage to launch the live website.
          </p>
        </motion.div>

        {/* Top Interactive Project Stepper & Auto-Tour Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className={`flex flex-wrap items-center gap-2 p-1.5 rounded-full ${theme.navPill} backdrop-blur-md`}>
            {safeProjects.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  onClick={() => selectProject(idx)}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : `${theme.textMuted} hover:opacity-100 opacity-80`
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${proj.accent} shadow-lg -z-0`}
                    />
                  )}
                  <span className="relative z-10 font-mono text-[11px] opacity-80">{proj.number}</span>
                  <span className="relative z-10">{proj.title}</span>
                </button>
              );
            })}
          </div>

          {/* Playback & Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAutoPlay((p) => !p)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${theme.pillButton}`}
              title={isAutoPlay ? 'Pause auto-showcase' : 'Resume auto-showcase'}
            >
              {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isAutoPlay ? 'Auto-Tour On' : 'Paused'}</span>
            </button>

            <button
              onClick={handlePrev}
              className={`p-2.5 rounded-full transition-all cursor-pointer ${theme.pillButton}`}
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className={`p-2.5 rounded-full transition-all cursor-pointer ${theme.pillButton}`}
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Interactive Stage */}
        <div
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={handleStageMouseLeave}
          className={`rounded-3xl p-5 sm:p-8 lg:p-10 transition-all duration-500 ${theme.card}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left / Centerpiece: 3D Tilting Live Browser Mockup */}
            <div className="lg:col-span-7">
              <div
                ref={stageRef}
                onMouseMove={handleStageMouseMove}
                className="perspective-1000"
              >
                <div
                  className="transition-transform duration-200 ease-out"
                  style={{
                    transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  }}
                >
                  {/* Browser Frame */}
                  <div
                    className={`rounded-2xl overflow-hidden border shadow-2xl transition-colors duration-300 ${
                      theme.isDark
                        ? 'bg-slate-950/90 border-white/15 shadow-black/50'
                        : 'bg-white/95 border-slate-200/90 shadow-slate-900/15'
                    }`}
                  >
                    {/* Browser Chrome / Top Bar */}
                    <div
                      className={`flex items-center justify-between gap-3 px-4 py-3 border-b ${
                        theme.isDark
                          ? 'bg-slate-900/95 border-white/10'
                          : 'bg-slate-100/90 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-rose-400" />
                        <span className="w-3 h-3 rounded-full bg-amber-400" />
                        <span className="w-3 h-3 rounded-full bg-emerald-400" />
                      </div>

                      {/* Address Bar - clickable to visit site */}
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex-1 max-w-md mx-auto px-3 py-1 rounded-lg text-xs font-mono truncate flex items-center justify-center gap-1.5 transition-colors ${
                          theme.isDark
                            ? 'bg-slate-800 text-slate-300 hover:text-cyan-300'
                            : 'bg-white text-slate-600 border border-slate-200 hover:text-indigo-600'
                        }`}
                      >
                        <Globe className="w-3 h-3 shrink-0 opacity-70" />
                        <span className="truncate">{activeProject.demoUrl.replace(/^https?:\/\//, '')}</span>
                      </a>

                      {/* Interactive Desktop / Mobile Frame Switcher */}
                      <div
                        className={`flex items-center gap-1 p-0.5 rounded-lg ${
                          theme.isDark ? 'bg-slate-800' : 'bg-slate-200/80'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setDeviceView('desktop')}
                          className={`p-1.5 rounded-md transition-all cursor-pointer ${
                            deviceView === 'desktop'
                              ? 'bg-indigo-600 text-white shadow'
                              : `${theme.textMuted}`
                          }`}
                          title="Desktop Preview"
                          aria-label="Desktop Preview"
                        >
                          <Monitor className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeviceView('mobile')}
                          className={`p-1.5 rounded-md transition-all cursor-pointer ${
                            deviceView === 'mobile'
                              ? 'bg-indigo-600 text-white shadow'
                              : `${theme.textMuted}`
                          }`}
                          title="Mobile Preview"
                          aria-label="Mobile Preview"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Interactive Clickable Screen Viewport */}
                    <div
                      className={`relative p-3 sm:p-5 flex items-center justify-center overflow-hidden min-h-[260px] sm:min-h-[340px] ${
                        theme.isDark ? 'bg-slate-950' : 'bg-slate-100/70'
                      }`}
                    >
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.a
                          key={`${activeProject.id}-${deviceView}`}
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          href={activeProject.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`Click to open ${activeProject.title} live`}
                          className={`group relative block overflow-hidden shadow-2xl cursor-pointer transition-all duration-500 ${
                            deviceView === 'mobile'
                              ? 'w-56 sm:w-64 h-[300px] sm:h-[340px] rounded-[2rem] border-4 border-slate-800'
                              : 'w-full h-[230px] sm:h-[310px] rounded-xl border border-white/10'
                          }`}
                        >
                          <img
                            src={activeProject.image}
                            alt={activeProject.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          />

                          {/* Interactive Hover Overlay */}
                          <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors duration-300 flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 px-5 py-2.5 rounded-full bg-white text-slate-900 font-bold text-xs sm:text-sm shadow-2xl flex items-center gap-2">
                              <span>Launch {activeProject.title}</span>
                              <ArrowUpRight className="w-4 h-4 text-indigo-600" />
                            </div>
                          </div>

                          {/* Corner Number Watermark */}
                          <div
                            className={`absolute bottom-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r ${activeProject.accent} text-white text-[11px] font-bold shadow-lg`}
                          >
                            {activeProject.category} • {activeProject.number}
                          </div>
                        </motion.a>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Animated Project Spotlight Details */}
            <div className="lg:col-span-5 relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeProject.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${activeProject.accent} text-white shadow`}
                    >
                      <Sparkles className="w-3 h-3" />
                      {activeProject.category} Spotlight
                    </span>
                    <span className={`font-mono text-4xl font-black opacity-20 ${theme.textPrimary}`}>
                      {activeProject.number}
                    </span>
                  </div>

                  <div>
                    <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${theme.textSubtle}`}>
                      {activeProject.tagline}
                    </p>
                    <h3 className={`text-2xl sm:text-3xl font-extrabold ${theme.textPrimary}`}>
                      {activeProject.title}
                    </h3>
                  </div>

                  <p className={`text-sm sm:text-base leading-relaxed ${theme.textMuted}`}>
                    {activeProject.description}
                  </p>

                  {/* Interactive Key Highlights */}
                  {activeProject.highlights && (
                    <ul className="space-y-2">
                      {activeProject.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${theme.textSecondary}`}
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeProject.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${theme.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Direct Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r ${activeProject.accent} text-white font-semibold text-sm shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300`}
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all ${theme.pillButton}`}
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Bottom Filmstrip Selector Dock */}
          <div className="mt-8 pt-6 border-t border-slate-400/15 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {safeProjects.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  onClick={() => selectProject(idx)}
                  className={`group relative flex items-center gap-3 p-3 rounded-2xl text-left transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive
                      ? `${theme.cardAlt} ring-2 ring-indigo-500/60 shadow-lg`
                      : `opacity-70 hover:opacity-100 ${theme.cardAlt}`
                  }`}
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-16 h-12 rounded-xl object-cover shrink-0 shadow"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <span className={`block text-[10px] font-bold uppercase tracking-wider ${theme.textSubtle}`}>
                      {proj.number} · {proj.category}
                    </span>
                    <span className={`block text-sm font-bold truncate ${theme.textPrimary}`}>
                      {proj.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive ? 'text-indigo-500' : theme.textSubtle
                    }`}
                  />

                  {/* Animated progress indicator when Auto-Tour is active */}
                  {isActive && isAutoPlay && !isPausedByHover && (
                    <motion.div
                      key={`progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6.5, ease: 'linear' }}
                      style={{ originX: 0 }}
                      className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${proj.accent}`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* GitHub Archive CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/nandish87"
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full transition-all text-sm font-semibold ${theme.pillButton}`}
          >
            <GithubIcon className="w-4 h-4" />
            <span>Browse All Repositories on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
