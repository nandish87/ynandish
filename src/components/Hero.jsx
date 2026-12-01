import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, FolderGit2, Send, Sun, Sunset, Moon } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import InteractiveFloatingPhoto from './InteractiveFloatingPhoto';

export default function Hero({ personal, photoSettings, stats, theme, activeAtmosphere }) {
  const atmosphereMeta = {
    day: { icon: Sun, text: 'Daylight Atmosphere', color: 'text-amber-600' },
    evening: { icon: Sunset, text: 'Evening Golden Hour', color: 'text-rose-600' },
    night: { icon: Moon, text: 'Starlit Night Sky', color: 'text-cyan-300' },
  }[activeAtmosphere] || { icon: Sun, text: 'Daylight Atmosphere', color: 'text-amber-600' };

  const AtmoIcon = atmosphereMeta.icon;

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center z-10">
        {/* Status & Live Time Atmosphere Pills */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-6"
        >
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-medium backdrop-blur-md ${
              theme.isDark
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-emerald-500/15 border-emerald-600/30 text-emerald-800'
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{personal.availability}</span>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-md ${theme.pillButton}`}
          >
            <AtmoIcon className={`w-3.5 h-3.5 ${atmosphereMeta.color}`} />
            <span>{atmosphereMeta.text}</span>
          </div>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-2 ${theme.textPrimary}`}
        >
          Hello, I'm <span className={theme.headingGradient}>{personal.name}</span>
        </motion.h1>

        {/* CENTERPIECE: Interactive Floating Photo with 3D Float, Hover Popup & Auto-Switch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="w-full flex justify-center items-center my-4 sm:my-6"
        >
          <InteractiveFloatingPhoto
            aiImage={photoSettings.aiImage}
            realImage={photoSettings.realImage}
            autoSwitchSeconds={photoSettings.autoSwitchSeconds}
            tooltipText={photoSettings.tooltipText}
            theme={theme}
          />
        </motion.div>

        {/* Brief Tagline / Mission */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className={`max-w-2xl text-sm sm:text-base md:text-lg mb-8 leading-relaxed ${theme.textMuted}`}
        >
          {personal.bio}
        </motion.p>

        {/* Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold text-sm sm:text-base shadow-xl shadow-indigo-500/25 hover:shadow-cyan-500/35 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
          >
            <FolderGit2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>Explore Projects</span>
          </a>

          <a
            href="#contact"
            className={`px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2 ${theme.pillButton}`}
          >
            <Send className="w-4 h-4 text-sky-500" />
            <span>Get In Touch</span>
          </a>
        </motion.div>

        {/* Social Icons Strip */}
        <div className="flex items-center gap-3 sm:gap-4 mb-12">
          {personal.github && (
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className={`p-3 rounded-full transition-all duration-200 hover:-translate-y-1 ${theme.socialButton}`}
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
              className={`p-3 rounded-full transition-all duration-200 hover:-translate-y-1 ${theme.socialButton}`}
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
              className={`p-3 rounded-full transition-all duration-200 hover:-translate-y-1 ${theme.socialButton}`}
              aria-label="Instagram Profile"
              title="Instagram Profile"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
          )}
          {personal.email && (
            <a
              href={`mailto:${personal.email}`}
              className={`p-3 rounded-full transition-all duration-200 hover:-translate-y-1 ${theme.socialButton}`}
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
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 + idx * 0.08 }}
              whileHover={{ y: -5, scale: 1.03 }}
              className={`p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 ${theme.card}`}
            >
              <span className={`text-2xl sm:text-3xl font-extrabold mb-1 ${theme.headingGradient}`}>
                {stat.value}
              </span>
              <span className={`text-xs sm:text-sm font-medium ${theme.textMuted}`}>
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Scroll Down Indicator */}
        <div className={`mt-12 flex flex-col items-center transition-colors animate-bounce ${theme.textSubtle}`}>
          <span className="text-xs font-semibold tracking-wider uppercase mb-1">Scroll Down</span>
          <ArrowDown className="w-4 h-4 text-sky-500" />
        </div>
      </div>
    </section>
  );
}
