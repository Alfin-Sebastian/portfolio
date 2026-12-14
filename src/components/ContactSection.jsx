import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  ExternalLink,
  MessageCircle,
  AlertCircle,
  Sparkles,
  FileText,
  Compass,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';
import contactDeskImg from '../assets/images/contact_welcome_desk_1796724325050.jpg';

export default function ContactSection({ personal }) {
  const { openWorld, setResumeOpen } = useExperienceMode();
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitState, setSubmitState] = useState('idle');
  const [sending, setSending] = useState(false);

  const phoneDigits = (personal.phone || '+91 80784 41117').replace(/\D/g, '');
  const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
    formData.subject || `Portfolio Inquiry from ${formData.name}`
  )}&body=${encodeURIComponent(
    `${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
  )}`;

  const copyToClipboard = async (text, field) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        return;
      }
    }
    setCopiedField(field);
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#C9F31D', '#F5F5EC', '#10B981'],
    });
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _replyto: formData.email,
          _subject: formData.subject || `Portfolio Inquiry from ${formData.name}`,
          message: formData.message,
          _captcha: 'false',
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.success === 'true' || result.success === true)) {
        setSubmitState('sent');
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C9F31D', '#F5F5EC', '#10B981'],
        });
      } else {
        setSubmitState('fallback');
      }
    } catch {
      setSubmitState('fallback');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 scroll-mt-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-hairline">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-mono text-accent tracking-wide uppercase font-semibold">
              Get in Touch
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Let&apos;s Build{' '}
              <span className="text-accent">Something Memorable</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Open to junior full-stack and frontend developer roles, web application collaborations,
              and creative AI-assisted product prototyping.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline hover:border-accent text-xs font-semibold text-ink transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span>View Printable Resume</span>
            </button>
            <button
              type="button"
              onClick={() => openWorld('dispatch')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold transition-colors"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Colophon Dispatch in Act VI</span>
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Sunlit Studio Frame + Hairline Direct Channels */}
          <Reveal delay={50} className="lg:col-span-5 space-y-6">
            <div className="relative h-40 rounded-2xl overflow-hidden border border-hairline bg-[#090A0F]">
              <img
                src={contactDeskImg}
                alt="Architectural creative engineering workspace"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/85 via-[#090A0F]/20 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#F5F5EC]/90">
                <span>Kottayam Studio Desk</span>
                <span className="text-[#C9F31D] font-semibold">IST · UTC+5:30</span>
              </div>
            </div>

            <div className="space-y-2 pb-6 border-b border-hairline">
              <div className="flex items-center justify-between text-xs font-mono text-accent font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Collaboration Ready</span>
                </span>
                <span className="text-ink-muted">Replies &lt; 24h</span>
              </div>
              <div className="font-display font-bold text-xl text-ink leading-snug">
                {personal.availability || 'Available for Junior Full-Stack & Frontend Roles'}
              </div>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                Always happy to discuss React interfaces, MERN or PHP/MySQL web apps, and
                interactive AI-assisted workflows.
              </p>
            </div>

            <div className="divide-y divide-hairline border-b border-hairline">
              {/* Direct Email */}
              <div className="py-5 first:pt-0 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-accent font-semibold flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> Direct Email
                  </span>
                  <span className="text-ink-muted">Replies &lt; 24h</span>
                </div>
                <div className="text-base font-display font-bold text-ink break-all">
                  {personal.email}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyToClipboard(personal.email, 'email')}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink text-xs font-medium transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-accent" />
                    )}
                    <span>{copiedField === 'email' ? 'Copied' : 'Copy Email'}</span>
                  </button>
                  <a
                    href={`mailto:${personal.email}?subject=Full-Stack%20Role%20Inquiry`}
                    className="p-2.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 transition-colors"
                    title="Open in Mail app"
                    aria-label="Open in Mail app"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="py-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-accent font-semibold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> Phone &amp; WhatsApp
                  </span>
                  <span className="text-ink-muted">Direct Line</span>
                </div>
                <div className="text-base font-display font-bold text-ink tabular-nums">
                  {personal.phone}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyToClipboard(personal.phone, 'phone')}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink text-xs font-medium transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-accent" />
                    )}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy Number'}</span>
                  </button>
                  <a
                    href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(
                      `Hi ${personal.name?.split(' ')[0] || 'Alfin'}, I reviewed your portfolio and would love to connect!`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white transition-colors"
                    title="Chat on WhatsApp"
                    aria-label="Chat on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Location & Socials */}
              <div className="py-5 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    <span>Base Location</span>
                  </div>
                  <div className="text-sm font-display font-bold text-ink mt-1">
                    {personal.location} – {personal.pincode}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink hover:text-accent transition-colors"
                    title="GitHub"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink hover:text-accent transition-colors"
                    title="LinkedIn"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Direct Message Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <SpotlightCard className="rounded-3xl bg-surface border border-hairline p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-hairline mb-6">
                <h3 className="font-display text-lg font-bold text-ink">Send a Direct Message</h3>
                <span className="text-xs font-mono text-accent font-semibold">Direct Relay</span>
              </div>

              {submitState === 'sent' ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-lime/35 border border-accent/40 flex items-center justify-center mx-auto text-accent">
                    <Check className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-ink">Message Sent Successfully</h4>
                  <p className="text-sm text-ink-secondary max-w-md mx-auto">
                    Thank you for reaching out,{' '}
                    <span className="font-semibold text-ink">{formData.name}</span>. Your message
                    has been delivered to {personal.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitState('idle');
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-subtle border border-hairline text-ink text-xs font-semibold hover:border-accent transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : submitState === 'fallback' ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center mx-auto text-amber-700 dark:text-amber-400">
                    <AlertCircle className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-ink">Send via Email App</h4>
                  <p className="text-sm text-ink-secondary max-w-md mx-auto">
                    Online relay could not complete right now. Use the button below to open your
                    pre-filled message in your email app.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitState('idle')}
                      className="px-4 py-2.5 rounded-xl bg-subtle text-ink text-xs font-medium border border-hairline"
                    >
                      Back to Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-medium text-ink-secondary block">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-canvas border border-hairline text-ink placeholder-ink-muted text-sm focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-medium text-ink-secondary block">
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-canvas border border-hairline text-ink placeholder-ink-muted text-sm focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-medium text-ink-secondary block">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Role Inquiry / Project Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-canvas border border-hairline text-ink placeholder-ink-muted text-sm focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-medium text-ink-secondary block">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Alfin, we reviewed your MERN / PHP projects and would like to connect..."
                      className="w-full px-4 py-3 rounded-xl bg-canvas border border-hairline text-ink placeholder-ink-muted text-sm focus:border-accent focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-shimmer w-full py-3.5 px-6 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:-translate-y-0.5 disabled:opacity-50"
                  >
                    {sending ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-[#090A0F] border-t-transparent animate-spin" />
                        Sending Message...
                      </span>
                    ) : (
                      <>
                        <span>Send Message to {personal.name?.split(' ')[0] || 'Alfin'}</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
