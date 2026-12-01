import React from 'react';
import { ArrowUp, Heart, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';

export default function Footer({ personal, theme }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`relative backdrop-blur-md py-12 z-10 transition-colors duration-500 ${theme.footerBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#hero" className={`flex items-center gap-2 mb-2 font-bold text-lg ${theme.textPrimary}`}>
              <Code2 className="w-5 h-5 text-sky-500" />
              <span>{personal.name}</span>
            </a>
            <p className={`text-xs ${theme.textSubtle}`}>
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
                className={`p-2.5 rounded-full transition-colors ${theme.socialButton}`}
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
                className={`p-2.5 rounded-full transition-colors ${theme.socialButton}`}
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
                className={`p-2.5 rounded-full transition-colors ${theme.socialButton}`}
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Back to top */}
          <div className="flex items-center gap-4">
            <span className={`text-xs flex items-center gap-1 ${theme.textSubtle}`}>
              Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for {personal.name}
            </span>
            <button
              onClick={scrollToTop}
              className={`p-2.5 rounded-xl transition-colors cursor-pointer ${theme.pillButton}`}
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
