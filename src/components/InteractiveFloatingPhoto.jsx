import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function InteractiveFloatingPhoto({
  aiImage = "/images/portrait.png",
  realImage = "/images/nandish-real.jpeg",
  autoSwitchSeconds = 5,
  tooltipText = "Click the photo",
  theme,
}) {
  // State: isAi = true (AI image active), false (Real image active)
  const [isAi, setIsAi] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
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

  // Mouse move 3D tilt tracking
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
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  // Click handler to toggle between AI image and Real image
  const handleClick = (e) => {
    e.preventDefault();
    setHasInteracted(true);
    if (timerRef.current) clearInterval(timerRef.current);
    setIsAi((prev) => !prev);
    triggerSparkles();
  };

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
          colors: ['#00f5ff', '#a855f7', '#6366f1', '#ec4899', '#fbbf24'],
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

  const glowClass = theme?.glowTint || 'from-cyan-500/20 via-indigo-500/15 to-purple-500/20';

  const atmosphereStyles = {
    day: {
      aiFilter:
        'brightness(1.07) saturate(1.05) drop-shadow(0 14px 28px rgba(14, 165, 233, 0.25)) drop-shadow(0 0 24px rgba(254, 240, 138, 0.45))',
      realFilter:
        'brightness(1.08) contrast(1.04) saturate(1.06) drop-shadow(0 12px 26px rgba(14, 165, 233, 0.22))',
      tintOverlay: 'from-sky-300/20 via-transparent to-amber-200/20',
    },
    evening: {
      aiFilter:
        'brightness(1.03) saturate(1.1) sepia(0.16) hue-rotate(-6deg) drop-shadow(0 16px 30px rgba(244, 63, 94, 0.28)) drop-shadow(0 0 26px rgba(251, 146, 60, 0.45))',
      realFilter:
        'brightness(1.03) saturate(1.12) sepia(0.18) hue-rotate(-6deg) drop-shadow(0 14px 28px rgba(244, 63, 94, 0.24))',
      tintOverlay: 'from-amber-400/25 via-rose-400/15 to-purple-400/25',
    },
    night: {
      aiFilter:
        'brightness(0.94) contrast(1.08) saturate(0.95) drop-shadow(0 16px 34px rgba(56, 189, 248, 0.28)) drop-shadow(0 0 24px rgba(129, 140, 248, 0.32))',
      realFilter:
        'brightness(0.86) contrast(1.08) saturate(0.9) drop-shadow(0 14px 30px rgba(56, 189, 248, 0.25))',
      tintOverlay: 'from-indigo-500/25 via-sky-400/10 to-slate-950/35',
    },
  };

  const photoAtmosphere = atmosphereStyles[theme?.id] || atmosphereStyles.day;

  return (
    <div className="relative flex flex-col items-center justify-center select-none py-4">
      {/* Soft Ambient Glow in the background that merges with portfolio */}
      <div
        className={`absolute w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 rounded-full bg-gradient-to-tr ${glowClass} blur-3xl pointer-events-none -z-10 animate-pulse-glow`}
      />

      {/* Pop-up Message Banner when cursor is placed on image */}
      <div
        className={`absolute -top-12 sm:-top-14 z-30 transition-all duration-300 ease-out transform ${
          isHovered
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
        }`}
      >
        <div
          className={`px-5 py-2 rounded-full font-medium text-xs sm:text-sm shadow-xl backdrop-blur-md flex items-center gap-2 animate-bounce border ${
            theme?.isDark
              ? 'bg-slate-900/90 text-cyan-200 border-cyan-400/40 shadow-cyan-500/20'
              : 'bg-white/95 text-indigo-700 border-sky-300 shadow-sky-900/15'
          }`}
        >
          <Sparkles className={`w-4 h-4 animate-spin ${theme?.isDark ? 'text-cyan-300' : 'text-indigo-500'}`} />
          <span className="font-semibold">
            {isAi ? tooltipText : 'Click to switch back!'}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5" />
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
        {/* Seamless Image Container adapted to active sky atmosphere */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-92 md:h-92 flex items-center justify-center">
          {/* AI Image Layer (transparent PNG floats cleanly with atmospheric lighting) */}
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
              className="w-full h-full object-contain p-1 transition-all duration-700 hover:scale-105"
              style={{ filter: photoAtmosphere.aiFilter }}
              loading="eager"
            />
          </div>

          {/* Original Real Image Layer (softly feathered & color-graded into sky) */}
          <div
            className={`absolute inset-0 w-full h-full flex items-center justify-center transition-all duration-700 ease-in-out transform overflow-hidden ${
              !isAi
                ? 'opacity-100 scale-100 rotate-0'
                : 'opacity-0 scale-95 -rotate-3 pointer-events-none'
            }`}
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 64% 70% at 50% 48%, rgba(0,0,0,1) 34%, rgba(0,0,0,0.58) 55%, rgba(0,0,0,0) 76%)',
              maskImage:
                'radial-gradient(ellipse 64% 70% at 50% 48%, rgba(0,0,0,1) 34%, rgba(0,0,0,0.58) 55%, rgba(0,0,0,0) 76%)',
            }}
          >
            <img
              src={realImage}
              alt="Real Photo"
              className="w-full h-full object-cover object-[50%_38%] scale-110 transition-all duration-700 hover:scale-115"
              style={{ filter: photoAtmosphere.realFilter }}
              loading="eager"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-tr ${photoAtmosphere.tintOverlay} mix-blend-soft-light pointer-events-none`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
