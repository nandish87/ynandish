import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function InteractiveFloatingPhoto({
  aiImage = "/images/portrait.png",
  realImage = "/images/nandish-real.jpeg",
  autoSwitchSeconds = 5,
  tooltipText = "Click the photo",
}) {
  // State: isAi = true (AI image active), false (Real image active)
  const [isAi, setIsAi] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(autoSwitchSeconds);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const cardRef = useRef(null);
  const timerRef = useRef(null);

  // 5-Second Auto-change timer
  useEffect(() => {
    if (hasInteracted || !isAi) return;

    const intervalTime = 100;
    const totalMs = autoSwitchSeconds * 1000;
    let elapsedMs = 0;

    timerRef.current = setInterval(() => {
      if (isHovered) return;

      elapsedMs += intervalTime;
      const remaining = Math.max(0, autoSwitchSeconds - elapsedMs / 1000);
      setTimeLeft(remaining);

      if (elapsedMs >= totalMs) {
        clearInterval(timerRef.current);
        setIsAi(false);
        triggerSparkles();
      }
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hasInteracted, isHovered, isAi, autoSwitchSeconds]);

  // Mouse move 3D tilt tracking for realistic physics
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const maxTilt = 15;
    const tiltX = -(y / (rect.height / 2)) * maxTilt;
    const tiltY = (x / (rect.width / 2)) * maxTilt;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setHasInteracted(true);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  // Click handler to toggle between AI image and Real image
  const handleClick = (e) => {
    e.preventDefault();
    setHasInteracted(true);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    const nextState = !isAi;
    setIsAi(nextState);
    triggerSparkles();
  };

  // Celebratory sparkle effect
  const triggerSparkles = () => {
    try {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const originX = (rect.left + rect.width / 2) / window.innerWidth;
        const originY = (rect.top + rect.height / 2) / window.innerHeight;

        confetti({
          particleCount: 40,
          spread: 65,
          origin: { x: originX, y: originY },
          colors: ['#00f5ff', '#a855f7', '#6366f1', '#ec4899', '#ffffff'],
          ticks: 120,
          gravity: 1.2,
          scalar: 0.85,
          disableForReducedMotion: true,
        });
      }
    } catch {
      // Fallback silently
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none py-4">
      {/* Soft Ambient Glow in the background that merges with portfolio */}
      <div className="absolute w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-purple-500/20 blur-3xl pointer-events-none -z-10 animate-pulse-glow" />

      {/* Pop-up Message Banner when cursor is placed on image */}
      <div
        className={`absolute -top-12 sm:-top-14 z-30 transition-all duration-300 ease-out transform ${
          isHovered
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
        }`}
      >
        <div className="px-5 py-2 rounded-full bg-slate-900/90 text-white font-medium text-xs sm:text-sm shadow-xl shadow-cyan-500/20 border border-cyan-400/40 backdrop-blur-md flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" />
          <span className="font-semibold text-cyan-200">
            {isAi ? tooltipText : "✨ Click to switch back!"}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" />
        </div>
      </div>

      {/* 3D Perspective Floating Wrapper - Completely Frameless and Blended */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className="relative cursor-pointer perspective-1000 animate-float transition-transform duration-300"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
        }}
        title="Click the photo to switch"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            handleClick(e);
          }
        }}
        aria-label="Toggle photo"
      >
        {/* Seamless Image Container with soft radial blend into background */}
        <div 
          className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-92 md:h-92 overflow-hidden flex items-center justify-center"
          style={{
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 84%)',
            maskImage: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 84%)',
          }}
        >
          {/* AI Image Layer - Completely seamless without borders or labels */}
          <div
            className={`absolute inset-0 w-full h-full flex items-center justify-center transition-all duration-700 ease-in-out transform ${
              isAi
                ? 'opacity-100 scale-100 rotate-0'
                : 'opacity-0 scale-95 rotate-3 pointer-events-none'
            }`}
          >
            <img
              src={aiImage}
              alt="Animated Portrait"
              className="w-full h-full object-cover object-center filter saturate-110 contrast-105 transition-transform duration-700 hover:scale-105"
              loading="eager"
            />
          </div>

          {/* Original Real Image Layer - Completely seamless without borders or labels */}
          <div
            className={`absolute inset-0 w-full h-full flex items-center justify-center transition-all duration-700 ease-in-out transform ${
              !isAi
                ? 'opacity-100 scale-100 rotate-0'
                : 'opacity-0 scale-95 -rotate-3 pointer-events-none'
            }`}
          >
            <img
              src={realImage}
              alt="Real Photo"
              className="w-full h-full object-cover object-center filter brightness-105 contrast-105 transition-transform duration-700 hover:scale-105"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
