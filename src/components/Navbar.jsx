import React, { useState, useEffect } from 'react';
import { Menu, X, Code2, Send, Sun, Sunset, Moon, Clock } from 'lucide-react';

export default function Navbar({
  theme,
  atmosphereMode,
  activeAtmosphere,
  onChangeAtmosphere,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const atmosphereOptions = [
    { id: 'auto', label: 'Auto', icon: Clock, title: 'Sync with your local time' },
    { id: 'day', label: 'Day', icon: Sun, title: 'Daylight sky atmosphere' },
    { id: 'evening', label: 'Evening', icon: Sunset, title: 'Golden evening atmosphere' },
    { id: 'night', label: 'Night', icon: Moon, title: 'Starlit night atmosphere' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? `${theme.navScrolled} py-3` : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/25 group-hover:shadow-cyan-400/40 transition-all duration-300">
              <div
                className={`w-full h-full rounded-[10px] flex items-center justify-center ${
                  theme.isDark ? 'bg-slate-950' : 'bg-white'
                }`}
              >
                <Code2 className="w-5 h-5 text-indigo-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <span className={`font-extrabold tracking-wider text-base sm:text-lg flex items-center ${theme.textPrimary}`}>
              Y<span className="text-sky-500">.</span>Nandish
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className={`hidden lg:flex items-center gap-1 rounded-full px-4 py-1.5 backdrop-blur-md ${theme.navPill}`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${theme.navLink}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Controls: Live Day/Evening/Night Switcher + CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Time-of-Day Atmosphere Switcher */}
            <div
              className={`hidden sm:flex items-center gap-0.5 p-1 rounded-full backdrop-blur-md ${theme.navPill}`}
              role="group"
              aria-label="Atmosphere time of day"
            >
              {atmosphereOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = atmosphereMode === opt.id;
                const isActiveAuto = opt.id === 'auto' && atmosphereMode === 'auto';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeAtmosphere(opt.id)}
                    title={opt.title}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-indigo-600 to-sky-500 text-white shadow'
                        : `${theme.textMuted} hover:opacity-100`
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden xl:inline">
                      {isActiveAuto ? `Auto (${activeAtmosphere})` : opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-500 hover:to-cyan-500 text-white font-medium text-sm shadow-lg shadow-indigo-500/25 hover:shadow-cyan-500/35 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Let's Talk</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2.5 rounded-xl border ${theme.pillButton}`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className={`lg:hidden px-4 pt-3 pb-6 animate-in fade-in slide-in-from-top-4 duration-300 ${theme.mobileDrawer}`}>
          <div className="flex flex-col gap-2">
            {/* Mobile Atmosphere Switcher */}
            <div className="grid grid-cols-4 gap-1.5 pb-3 mb-1 border-b border-slate-400/20">
              {atmosphereOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = atmosphereMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeAtmosphere(opt.id)}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-indigo-600 to-sky-500 text-white shadow'
                        : `${theme.cardAlt} ${theme.textSecondary}`
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${theme.navLink}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 text-white font-semibold text-center shadow-lg"
            >
              <Send className="w-4 h-4" />
              <span>Let's Connect</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
