import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { portfolioData } from './data/portfolioData';
import { ATMOSPHERES, getAtmosphereForHour } from './utils/atmosphere';
import ThreeBackground from './components/ThreeBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [atmosphereMode, setAtmosphereMode] = useState('auto'); // 'auto' | 'day' | 'evening' | 'night'
  const [autoAtmosphere, setAutoAtmosphere] = useState(() => getAtmosphereForHour());

  // Automatically track local time of day when set to 'auto'
  useEffect(() => {
    const syncTime = () => setAutoAtmosphere(getAtmosphereForHour());
    syncTime();
    const interval = setInterval(syncTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const activeAtmosphere = atmosphereMode === 'auto' ? autoAtmosphere : atmosphereMode;
  const theme = ATMOSPHERES[activeAtmosphere] || ATMOSPHERES.day;

  // Top scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-1000 ${theme.textPrimary}`}
      style={{ background: theme.skyCss }}
    >
      {/* Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX, originX: 0 }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-500 to-rose-500 z-[60] pointer-events-none"
      />

      {/* 3D Interactive Time-of-Day WebGL Sky & Geometric Atmosphere */}
      <ThreeBackground atmosphere={activeAtmosphere} />

      {/* Navigation Bar with Live Atmosphere Switcher */}
      <Navbar
        personal={portfolioData.personal}
        theme={theme}
        atmosphereMode={atmosphereMode}
        activeAtmosphere={activeAtmosphere}
        onChangeAtmosphere={setAtmosphereMode}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Hero Section with Centered 3D Interactive Floating Photo */}
        <Hero
          personal={portfolioData.personal}
          photoSettings={portfolioData.photoSettings}
          stats={portfolioData.stats}
          theme={theme}
          activeAtmosphere={activeAtmosphere}
        />

        {/* About Me Section */}
        <About personal={portfolioData.personal} theme={theme} />

        {/* Interactive Projects Showcase */}
        <Projects projects={portfolioData.projects} theme={theme} />

        {/* Career & Experience Timeline */}
        <Experience timeline={portfolioData.timeline} theme={theme} />

        {/* Contact & Inquiry Section */}
        <Contact personal={portfolioData.personal} theme={theme} />
      </main>

      {/* Footer */}
      <Footer personal={portfolioData.personal} theme={theme} />
    </div>
  );
}
