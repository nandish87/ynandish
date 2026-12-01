/**
 * Time-of-Day Atmosphere System
 * Automatically adapts the portfolio's 3D sky, colors, lighting, and UI surfaces
 * based on the visitor's local time (Day, Evening, Night).
 */

export function getAtmosphereForHour(hour = new Date().getHours()) {
  if (hour >= 6 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}

export const ATMOSPHERES = {
  day: {
    id: 'day',
    label: 'Daylight',
    shortLabel: 'Day',
    timeRange: '6 AM – 5 PM',
    isDark: false,
    pageBg:
      'bg-gradient-to-b from-sky-200 via-sky-50 to-indigo-100',
    skyCss:
      'linear-gradient(180deg, #bae6fd 0%, #e0f2fe 38%, #f0f9ff 72%, #e0e7ff 100%)',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-700',
    textMuted: 'text-slate-600',
    textSubtle: 'text-slate-500',
    headingGradient:
      'bg-gradient-to-r from-sky-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent',
    navScrolled:
      'bg-white/75 backdrop-blur-xl border-b border-sky-200/80 shadow-lg shadow-sky-900/5',
    navPill:
      'bg-white/65 border border-sky-200/80 shadow-sm shadow-sky-900/5',
    navLink:
      'text-slate-700 hover:text-sky-700 hover:bg-sky-100/80',
    mobileDrawer:
      'bg-white/95 backdrop-blur-2xl border-b border-sky-200',
    card:
      'bg-white/72 backdrop-blur-xl border border-white/90 shadow-xl shadow-sky-900/8 hover:border-sky-400/60 hover:shadow-sky-500/15',
    cardAlt:
      'bg-sky-50/85 border border-sky-200/80',
    pillButton:
      'bg-white/80 hover:bg-white text-slate-800 border border-sky-200/90 hover:border-sky-400 shadow-sm',
    socialButton:
      'bg-white/80 border border-sky-200/80 text-slate-700 hover:text-sky-600 hover:border-sky-400 hover:bg-sky-50 shadow-sm',
    input:
      'bg-white/85 border border-sky-200 text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:ring-sky-500',
    tag:
      'bg-sky-100/90 border border-sky-200/80 text-sky-900',
    sectionAltBg: 'bg-white/30',
    footerBg: 'bg-white/65 border-t border-sky-200/70',
    accentLine: 'border-sky-400/50',
    glowTint: 'from-sky-400/30 via-amber-300/20 to-cyan-400/25',
  },

  evening: {
    id: 'evening',
    label: 'Golden Evening',
    shortLabel: 'Evening',
    timeRange: '5 PM – 8 PM',
    isDark: false,
    pageBg:
      'bg-gradient-to-b from-violet-200 via-rose-100 to-amber-100',
    skyCss:
      'linear-gradient(180deg, #ddd6fe 0%, #fbcfe8 36%, #fed7aa 74%, #fef3c7 100%)',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-800',
    textMuted: 'text-slate-700',
    textSubtle: 'text-slate-600',
    headingGradient:
      'bg-gradient-to-r from-rose-600 via-purple-600 to-amber-500 bg-clip-text text-transparent',
    navScrolled:
      'bg-rose-50/75 backdrop-blur-xl border-b border-rose-200/80 shadow-lg shadow-rose-900/5',
    navPill:
      'bg-white/65 border border-rose-200/80 shadow-sm shadow-rose-900/5',
    navLink:
      'text-slate-700 hover:text-rose-700 hover:bg-rose-100/80',
    mobileDrawer:
      'bg-rose-50/95 backdrop-blur-2xl border-b border-rose-200',
    card:
      'bg-white/70 backdrop-blur-xl border border-white/85 shadow-xl shadow-rose-900/10 hover:border-rose-400/60 hover:shadow-rose-500/15',
    cardAlt:
      'bg-amber-50/80 border border-rose-200/80',
    pillButton:
      'bg-white/80 hover:bg-white text-slate-800 border border-rose-200/90 hover:border-rose-400 shadow-sm',
    socialButton:
      'bg-white/80 border border-rose-200/80 text-slate-700 hover:text-rose-600 hover:border-rose-400 hover:bg-rose-50 shadow-sm',
    input:
      'bg-white/85 border border-rose-200 text-slate-900 placeholder-slate-400 focus:border-rose-500 focus:ring-rose-500',
    tag:
      'bg-rose-100/85 border border-rose-200/80 text-rose-950',
    sectionAltBg: 'bg-white/25',
    footerBg: 'bg-white/60 border-t border-rose-200/70',
    accentLine: 'border-rose-400/50',
    glowTint: 'from-amber-400/35 via-rose-400/25 to-purple-400/30',
  },

  night: {
    id: 'night',
    label: 'Starlit Night',
    shortLabel: 'Night',
    timeRange: '8 PM – 6 AM',
    isDark: true,
    pageBg:
      'bg-gradient-to-b from-[#060919] via-[#0b1026] to-[#130f2d]',
    skyCss:
      'linear-gradient(180deg, #060919 0%, #0b1026 48%, #151236 100%)',
    textPrimary: 'text-white',
    textSecondary: 'text-slate-200',
    textMuted: 'text-slate-300',
    textSubtle: 'text-slate-400',
    headingGradient:
      'bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 bg-clip-text text-transparent',
    navScrolled:
      'bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/40',
    navPill:
      'bg-slate-900/65 border border-white/10 shadow-inner',
    navLink:
      'text-slate-300 hover:text-white hover:bg-white/10',
    mobileDrawer:
      'bg-slate-950/95 backdrop-blur-2xl border-b border-white/10',
    card:
      'bg-slate-900/68 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/30 hover:border-cyan-400/45 hover:shadow-cyan-500/15',
    cardAlt:
      'bg-slate-900/85 border border-white/10',
    pillButton:
      'bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-white/10 hover:border-white/30 shadow-lg',
    socialButton:
      'bg-slate-900/80 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 hover:bg-cyan-500/10',
    input:
      'bg-slate-900/90 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400 focus:ring-cyan-400',
    tag:
      'bg-slate-800/90 border border-white/10 text-slate-200',
    sectionAltBg: 'bg-slate-950/35',
    footerBg: 'bg-slate-950/80 border-t border-white/10',
    accentLine: 'border-indigo-500/35',
    glowTint: 'from-cyan-500/20 via-indigo-500/15 to-purple-500/25',
  },
};
