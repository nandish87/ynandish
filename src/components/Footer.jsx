import React from 'react';
import { ArrowUp, Heart, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, TwitterIcon } from './SocialIcons';

export default function Footer({ personal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-slate-950/80 backdrop-blur-md py-12 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#hero" className="flex items-center gap-2 mb-2 font-bold text-white text-lg">
              <Code2 className="w-5 h-5 text-cyan-400" />
              <span>{personal.name}</span>
            </a>
            <p className="text-xs text-slate-500">
              Web Developer at Monolith Agency • B.Tech in Artificial Intelligence.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {personal.github && (
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-cyan-400/40 transition-colors"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {personal.linkedin && (
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-cyan-400/40 transition-colors"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            )}
            {personal.instagram && (
              <a
                href={personal.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-cyan-400/40 transition-colors"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Back to top */}
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500 flex items-center gap-1">
              Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for {personal.name}
            </span>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/40 transition-colors"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
