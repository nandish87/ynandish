import React from 'react';
import { ArrowDown, Mail, Sparkles, FolderGit2, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, TwitterIcon } from './SocialIcons';
import InteractiveFloatingPhoto from './InteractiveFloatingPhoto';

export default function Hero({ personal, photoSettings, stats }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center z-10">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md animate-in fade-in duration-500">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>{personal.availability}</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-2">
          Hello, I'm <span className="text-gradient">{personal.name}</span>
        </h1>

        {/* =========================================================================
            CENTERPIECE: Interactive Floating Photo with 3D Float, Hover Popup & Auto-Switch
            Centered directly on screen for desktop, laptops, and mobile!
           ========================================================================= */}
        <div className="w-full flex justify-center items-center my-4 sm:my-6">
          <InteractiveFloatingPhoto
            aiImage={photoSettings.aiImage}
            realImage={photoSettings.realImage}
            autoSwitchSeconds={photoSettings.autoSwitchSeconds}
            aiLabel={photoSettings.aiLabel}
            realLabel={photoSettings.realLabel}
            tooltipText={photoSettings.tooltipText}
          />
        </div>

        {/* Brief Tagline / Mission */}
        <p className="max-w-2xl text-slate-400 text-sm sm:text-base md:text-lg mb-8 leading-relaxed">
          {personal.bio}
        </p>

        {/* Call-to-Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold text-sm sm:text-base shadow-xl shadow-indigo-500/25 hover:shadow-cyan-500/35 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
          >
            <FolderGit2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>Explore Projects</span>
          </a>

          <a
            href="#contact"
            className="px-7 py-3.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm sm:text-base border border-white/10 hover:border-white/30 backdrop-blur-md shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
          >
            <Send className="w-4 h-4 text-cyan-400" />
            <span>Get In Touch</span>
          </a>
        </div>

        {/* Social Icons Strip */}
        <div className="flex items-center gap-3 sm:gap-4 mb-12">
          {personal.github && (
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-slate-900/80 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-200"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
          )}
          {personal.linkedin && (
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-slate-900/80 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-200"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          )}
          {personal.instagram && (
            <a
              href={personal.instagram}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-slate-900/80 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-200"
              aria-label="Instagram Profile"
              title="Instagram Profile"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
          )}
          {personal.email && (
            <a
              href={`mailto:${personal.email}`}
              className="p-3 rounded-full bg-slate-900/80 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-200"
              aria-label="Send Email"
              title="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          )}
        </div>

        {/* Highlights / Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300"
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 mb-1">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-12 flex flex-col items-center text-slate-500 hover:text-slate-300 transition-colors animate-bounce">
          <span className="text-xs font-semibold tracking-wider uppercase mb-1">Scroll Down</span>
          <ArrowDown className="w-4 h-4 text-cyan-400" />
        </div>
      </div>
    </section>
  );
}
