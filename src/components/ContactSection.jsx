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
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Reveal, SpotlightCard, ImageCurtainReveal } from './MotionPrimitives';
import contactDeskImg from '../assets/images/contact_welcome_desk_1796724325050.jpg';

export default function ContactSection({ personal }) {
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
      colors: ['#2563EB', '#F59E0B', '#10B981'],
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
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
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
    <section id="contact" className="py-20 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="space-y-2 max-w-2xl mb-12">
          <div className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold">
            08. Get in Touch
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
            Let&apos;s Build{' '}
            <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
              Something Memorable
            </span>
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Open to full-time junior full-stack &amp; frontend developer roles, freelance builds, and engineering collaborations.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Studio Welcome Graphic + Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal delay={60}>
            <div className="rounded-2xl overflow-hidden border border-hairline bg-surface shadow-sm relative h-48">
              <ImageCurtainReveal className="w-full h-full">
                <img
                  src={contactDeskImg}
                  alt="Sunlit creative coffee table with laptop and sketchbook"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </ImageCurtainReveal>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <div className="text-xs font-mono text-amber-400">Friendly Collaboration</div>
                <div className="font-display font-bold text-base">
                  Always happy to chat about web apps, AI workflows &amp; new roles
                </div>
              </div>
            </div>
            </Reveal>

            {/* Email */}
            <Reveal delay={110}>
            <SpotlightCard className="p-5 rounded-2xl studio-card studio-card-hover space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Direct Email
                </span>
                <span className="text-emerald-600 dark:text-emerald-400">Replies &lt; 24h</span>
              </div>
              <div className="text-base font-display font-bold text-ink break-all">
                {personal.email}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => copyToClipboard(personal.email, 'email')}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-subtle hover:bg-hairline text-ink text-xs font-medium transition-colors"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
                  )}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy Email'}</span>
                </button>
                <a
                  href={`mailto:${personal.email}?subject=Full-Stack%20Role%20Inquiry`}
                  className="p-2.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white transition-colors"
                  title="Open in Mail app"
                  aria-label="Open in Mail app"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </SpotlightCard>
            </Reveal>

            {/* Phone & WhatsApp */}
            <Reveal delay={165}>
            <SpotlightCard className="p-5 rounded-2xl studio-card studio-card-hover space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> Phone &amp; WhatsApp
                </span>
                <span className="text-ink-muted">IST Timezone</span>
              </div>
              <div className="text-base font-display font-bold text-ink tabular-nums">
                {personal.phone}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => copyToClipboard(personal.phone, 'phone')}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-subtle hover:bg-hairline text-ink text-xs font-medium transition-colors"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
                  )}
                  <span>{copiedField === 'phone' ? 'Copied' : 'Copy Number'}</span>
                </button>
                <a
                  href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(
                    `Hi ${personal.name?.split(' ')[0] || 'Alfin'}, I reviewed your portfolio and would love to connect!`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                  title="Chat on WhatsApp"
                  aria-label="Chat on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </SpotlightCard>
            </Reveal>

            {/* Location & Socials */}
            <Reveal delay={220}>
            <SpotlightCard className="p-5 rounded-2xl studio-card studio-card-hover flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                  <MapPin className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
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
                  className="p-2.5 rounded-xl bg-subtle hover:bg-hairline text-ink transition-colors"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-subtle hover:bg-hairline text-ink transition-colors"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </SpotlightCard>
            </Reveal>
          </div>

          {/* Right Column: Contact Form */}
          <Reveal delay={140} className="lg:col-span-7">
            <SpotlightCard className="rounded-2xl studio-card p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-hairline mb-6">
                <h3 className="font-display text-lg font-bold text-ink">Send a Direct Message</h3>
                <span className="text-xs font-mono text-ink-muted">Direct Relay</span>
              </div>

              {submitState === 'sent' ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
                    <Check className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-ink">Message Sent Successfully</h4>
                  <p className="text-sm text-ink-secondary max-w-md mx-auto">
                    Thank you for reaching out, <span className="font-semibold text-ink">{formData.name}</span>. Your message has been delivered to {personal.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitState('idle');
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-subtle text-ink text-xs font-semibold"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : submitState === 'fallback' ? (
                <div className="py-10 text-center space-y-4 animate-fadeIn">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-600 dark:text-amber-400">
                    <AlertCircle className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-ink">Send via Email App</h4>
                  <p className="text-sm text-ink-secondary max-w-md mx-auto">
                    Online relay could not complete right now. Use the button below to open your pre-filled message in your email app.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white text-xs font-semibold"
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
                      <label className="text-xs font-medium text-ink-secondary block">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-subtle/60 border border-hairline text-ink placeholder-ink-muted placeholder:opacity-100 text-sm focus:border-cobalt-600 focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-ink-secondary block">Your Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-subtle/60 border border-hairline text-ink placeholder-ink-muted placeholder:opacity-100 text-sm focus:border-cobalt-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-ink-secondary block">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Role Inquiry / Project Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-subtle/60 border border-hairline text-ink placeholder-ink-muted placeholder:opacity-100 text-sm focus:border-cobalt-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-ink-secondary block">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Alfin, we reviewed your MERN / PHP projects and would like to connect..."
                      className="w-full px-4 py-3 rounded-xl bg-subtle/60 border border-hairline text-ink placeholder-ink-muted placeholder:opacity-100 text-sm focus:border-cobalt-600 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-shimmer w-full py-3.5 px-6 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:-translate-y-0.5 disabled:opacity-50"
                  >
                    {sending ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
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
