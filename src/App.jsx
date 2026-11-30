import React from 'react';
import { portfolioData } from './data/portfolioData';
import ThreeBackground from './components/ThreeBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#07080e] text-slate-100 overflow-x-hidden">
      {/* 3D Interactive WebGL Starfield & Geometric Mesh Background */}
      <ThreeBackground />

      {/* Navigation Bar */}
      <Navbar personal={portfolioData.personal} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Hero Section with Centered 3D Interactive Floating Photo */}
        <Hero
          personal={portfolioData.personal}
          photoSettings={portfolioData.photoSettings}
          stats={portfolioData.stats}
        />

        {/* About Me Section */}
        <About personal={portfolioData.personal} />

        {/* Skills & Tech Stack */}
        <Skills skills={portfolioData.skills} />

        {/* Projects Showcase */}
        <Projects projects={portfolioData.projects} />

        {/* Career & Experience Timeline */}
        <Experience timeline={portfolioData.timeline} />

        {/* Contact & Inquiry Section */}
        <Contact personal={portfolioData.personal} />
      </main>

      {/* Footer */}
      <Footer personal={portfolioData.personal} />
    </div>
  );
}
