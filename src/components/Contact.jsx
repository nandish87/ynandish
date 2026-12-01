import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mail, Send, Copy, Check, MessageSquare, Phone, PhoneCall } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, GithubIcon } from './SocialIcons';

export default function Contact({ personal, theme }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#00f5ff', '#a855f7', '#6366f1', '#10b981'],
        });
      } catch {
        // Fallback
      }

      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider mb-3 ${
              theme.isDark
                ? 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300'
                : 'bg-sky-500/10 border-sky-500/30 text-sky-700'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 ${theme.textPrimary}`}>
            Let's Build Something <span className={theme.headingGradient}>Incredible Together</span>
          </h2>
          <p className={`text-base sm:text-lg ${theme.textMuted}`}>
            Have a project in mind, an agency collaboration, or want to build smart AI web systems? Let's talk!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-start">
          {/* Left Column: Direct Contact Options */}
          <div className="lg:col-span-5 space-y-5">
            {/* Quick Email Panel */}
            <div className={`p-6 rounded-3xl relative overflow-hidden group ${theme.card}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-sky-500" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${theme.pillButton}`}
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className={`text-lg font-bold mb-1 ${theme.textPrimary}`}>Direct Email</h3>
              <p className={`text-xs mb-2 ${theme.textSubtle}`}>Write to me directly anytime:</p>
              <a
                href={`mailto:${personal.email}`}
                className="text-indigo-500 hover:text-sky-500 font-semibold text-base break-all"
              >
                {personal.email}
              </a>
            </div>

            {/* Direct Phone / WhatsApp Panel */}
            {personal.phone && (
              <div className={`p-6 rounded-3xl relative overflow-hidden ${theme.card}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-emerald-500" />
                  </div>
                  <a
                    href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                    className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-semibold flex items-center gap-1.5 transition-all shadow"
                  >
                    <PhoneCall className="w-3 h-3" />
                    <span>Call Now</span>
                  </a>
                </div>

                <h3 className={`text-lg font-bold mb-1 ${theme.textPrimary}`}>Phone / WhatsApp</h3>
                <p className={`text-xs mb-2 ${theme.textSubtle}`}>Available for calls and messaging:</p>
                <a
                  href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                  className={`hover:underline font-semibold text-base font-mono ${theme.isDark ? 'text-emerald-400' : 'text-emerald-600'}`}
                >
                  {personal.phone}
                </a>
              </div>
            )}

            {/* Social Connect Panel */}
            <div className={`p-6 rounded-3xl ${theme.card}`}>
              <h3 className={`text-base font-bold mb-3 ${theme.textPrimary}`}>Connect On Socials</h3>
              <div className="flex items-center gap-3">
                {personal.linkedin && (
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-2xl transition-all hover:-translate-y-0.5 ${theme.socialButton}`}
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                )}
                {personal.github && (
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-2xl transition-all hover:-translate-y-0.5 ${theme.socialButton}`}
                    aria-label="GitHub"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                )}
                {personal.instagram && (
                  <a
                    href={personal.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-2xl transition-all hover:-translate-y-0.5 ${theme.socialButton}`}
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-3xl ${theme.card}`}>
              <h3 className={`text-xl font-bold mb-2 flex items-center gap-2 ${theme.textPrimary}`}>
                <MessageSquare className="w-5 h-5 text-sky-500" />
                <span>Send a Message</span>
              </h3>
              <p className={`text-xs sm:text-sm mb-6 ${theme.textMuted}`}>
                Fill in the form below and I will get back to you as soon as possible.
              </p>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center animate-in fade-in duration-300">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 mx-auto flex items-center justify-center mb-4">
                    <Check className="w-7 h-7 text-emerald-500" />
                  </div>
                  <h4 className={`text-lg font-bold mb-2 ${theme.textPrimary}`}>Message Sent!</h4>
                  <p className={`text-sm ${theme.textMuted}`}>
                    Thank you for reaching out, I will respond to your inquiry shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${theme.textSecondary}`}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-1 transition-colors ${theme.input}`}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${theme.textSecondary}`}>
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-1 transition-colors ${theme.input}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${theme.textSecondary}`}>
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      placeholder="e.g. Web Development Inquiry / AI Project"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-1 transition-colors ${theme.input}`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${theme.textSecondary}`}>
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your project, timeline, or idea..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-1 transition-colors resize-none ${theme.input}`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-indigo-500/25 hover:shadow-cyan-500/35 transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Sending message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
