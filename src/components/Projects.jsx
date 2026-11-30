import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Sparkles, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function Projects({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Agency", "Personal", "Client"];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Showcasing Recent <span className="text-gradient">Creations & Projects</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Explore live production platforms, agency portals, and client systems. Click any project to visit it live!
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30 border border-purple-400/40'
                  : 'bg-slate-900/70 text-slate-400 hover:text-white border border-white/5 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <a
              key={project.id}
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-card rounded-3xl overflow-hidden group hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between cursor-pointer block"
              title={`Visit ${project.title} live`}
            >
              {/* Image Preview Container */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 border border-white/10 backdrop-blur-md text-[11px] font-semibold text-cyan-300">
                  {project.category}
                </div>

                {/* Direct Visit Arrow & GitHub Overlay */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  {project.githubUrl && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        window.open(project.githubUrl, '_blank', 'noreferrer');
                      }}
                      className="p-2 rounded-full bg-slate-950/80 hover:bg-indigo-600 border border-white/10 text-white transition-colors z-20"
                      aria-label="View Source Code"
                      title="View GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </button>
                  )}
                  <div className="p-2 rounded-full bg-cyan-500/80 group-hover:bg-cyan-400 text-slate-950 transition-colors shadow-lg">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <Sparkles className="w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-white/5 text-[11px] font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    <span>Visit website</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>

            </a>
          ))}
        </div>

        {/* Project Callout Banner */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm mb-4">
            Looking for more archives or open source contributions?
          </p>
          <a
            href="https://github.com/nandish87"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 border border-white/10 text-slate-200 hover:text-white hover:border-cyan-400/50 transition-all text-sm font-semibold"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Browse More on GitHub</span>
          </a>
        </div>

      </div>
    </section>
  );
}
