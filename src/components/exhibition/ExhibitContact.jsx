import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Radio,
  Send,
  Terminal,
} from 'lucide-react';
import contactDeskImg from '../../assets/images/contact_welcome_desk_1796724325050.jpg';
import { MagneticWrap } from '../MotionPrimitives';

const INTENTS = [
  {
    id: 'hire',
    label: 'Full-Stack Role',
    tag: 'RECRUITMENT',
    subject: 'Interview / Junior Full-Stack Opportunity — Alfin Sebastian',
    template:
      'Hi Alfin, we reviewed your SwipeRide & UrbanServe projects and would love to discuss a full-stack developer role.',
  },
  {
    id: 'freelance',
    label: 'Web Project Build',
    tag: 'PRODUCT BUILD',
    subject: 'Project Inquiry — Web Application',
    template:
      'Hi Alfin, we have a web product idea and would like to explore scope and timelines with you.',
  },
  {
    id: 'collab',
    label: 'Collaboration',
    tag: 'CO-BUILD',
    subject: 'Tech Collaboration — Alfin Sebastian',
    template:
      'Hey Alfin, enjoyed exploring your interactive atlas — interested in collaborating on a build.',
  },
];

export default function ExhibitContact({
  personal,
  onOpenTerminal,
  onOpenResume,
  onTriggerAdmin,
}) {
  const [selectedIntent, setSelectedIntent] = useState(INTENTS[0]);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [customMessage, setCustomMessage] = useState(INTENTS[0].template);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitState, setSubmitState] = useState('idle');
  const secretClickRef = useRef({ count: 0, timer: null });

  const cardRef = useRef(null);
  const cx = useMotionValue(0.5);
  const cy = useMotionValue(0.5);
  const cardRotY = useSpring(useTransform(cx, [0, 1], [-8, 8]), { stiffness: 190, damping: 22 });
  const cardRotX = useSpring(useTransform(cy, [0, 1], [7, -7]), { stiffness: 190, damping: 22 });

  const email = personal?.email || 'alfinsebastian111@gmail.com';
  const phone = personal?.phone || '+91 80784 41117';

  const handleCardMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    cx.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    cy.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleCardLeave = () => {
    cx.set(0.5);
    cy.set(0.5);
  };

  const handlePickIntent = (intent) => {
    setSelectedIntent(intent);
    setCustomMessage(intent.template);
    setSubmitState('idle');
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `${selectedIntent.subject}${senderName ? ` — from ${senderName}` : ''}`
  )}&body=${encodeURIComponent(
    `${customMessage}${
      senderName || senderEmail
        ? `\n\nFrom: ${senderName || 'Visitor'}${senderEmail ? ` (${senderEmail})` : ''}`
        : ''
    }`
  )}`;

  const handleDirectSend = async (e) => {
    e.preventDefault();
    if (!customMessage.trim()) return;
    if (!senderEmail.trim()) {
      window.location.href = mailtoHref;
      return;
    }

    setSending(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName || 'Interactive Atlas Visitor',
          email: senderEmail,
          _replyto: senderEmail,
          _subject: `${selectedIntent.subject}${senderName ? ` — from ${senderName}` : ''}`,
          message: customMessage,
          _captcha: 'false',
          _template: 'table',
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.success === 'true' || result.success === true)) {
        setSubmitState('sent');
      } else {
        setSubmitState('fallback');
      }
    } catch {
      setSubmitState('fallback');
    } finally {
      setSending(false);
    }
  };

  // Preserved stealth triple-click admin trigger
  const handleStealthTap = () => {
    const ref = secretClickRef.current;
    ref.count += 1;
    if (ref.timer) clearTimeout(ref.timer);
    if (ref.count >= 3) {
      ref.count = 0;
      onTriggerAdmin?.();
      return;
    }
    ref.timer = window.setTimeout(() => {
      ref.count = 0;
    }, 1200);
  };

  return (
    <section aria-label="Contact Interactive Dispatch Exhibit" className="space-y-8 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Editorial Brief Composer (7 cols) */}
        <form onSubmit={handleDirectSend} className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-2 border-b border-white/[0.1] pb-5">
            <div className="text-xs font-mono font-bold text-[#C9F31D]">
              Chapter 08 · Interactive Dispatch Studio
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F5F5EC]">
              Send a Direct Brief to{' '}
              <span className="font-serif italic text-[#C9F31D]">Alfin.</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#B2B7C6]">
              Compose your intent and message—watch the 3D Dispatch Card update live on the right as you type.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {INTENTS.map((intent) => {
              const active = selectedIntent.id === intent.id;
              return (
                <button
                  key={intent.id}
                  type="button"
                  onClick={() => handlePickIntent(intent)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold'
                      : 'border-white/[0.1] text-[#A2A6B5] hover:text-white'
                  }`}
                >
                  {intent.label}
                </button>
              );
            })}
          </div>

          {submitState === 'sent' ? (
            <div className="rounded-2xl border border-[#C9F31D]/40 bg-[#C9F31D]/10 p-6 text-center space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#C9F31D] text-[#090A0F] flex items-center justify-center mx-auto">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="text-base font-display font-bold text-white">Dispatch Relayed</div>
              <p className="text-xs text-[#C8CCD8]">Sent directly to {email}.</p>
              <button
                type="button"
                onClick={() => {
                  setSubmitState('idle');
                  setSenderName('');
                  setSenderEmail('');
                }}
                className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
              >
                Compose Another
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-mono text-[#8A90A2] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Name or organization"
                    className="w-full rounded-xl bg-[#0B0E15] border border-white/[0.12] px-3.5 py-2.5 text-sm text-[#F5F5EC] placeholder-[#686D7E] focus:outline-none focus:border-[#C9F31D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#8A90A2] mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-[#0B0E15] border border-white/[0.12] px-3.5 py-2.5 text-sm text-[#F5F5EC] placeholder-[#686D7E] focus:outline-none focus:border-[#C9F31D]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#8A90A2] mb-1.5">
                  Brief Message
                </label>
                <textarea
                  rows={4}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full rounded-xl bg-[#0B0E15] border border-white/[0.12] px-3.5 py-2.5 text-sm text-[#F5F5EC] focus:outline-none focus:border-[#C9F31D] resize-none"
                />
              </div>
              {submitState === 'fallback' && (
                <div className="text-xs font-mono text-amber-300">
                  Web relay unavailable —{' '}
                  <a href={mailtoHref} className="underline font-bold">
                    open in your email app instead
                  </a>
                  .
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.1]">
            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticWrap strength={0.18}>
                {senderEmail.trim() ? (
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C9F31D] text-[#090A0F] text-xs font-mono font-bold hover:bg-[#daf95a] transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>{sending ? 'Sending...' : 'Send Direct Message'}</span>
                  </button>
                ) : (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C9F31D] text-[#090A0F] text-xs font-mono font-bold hover:bg-[#daf95a] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open Mail Client</span>
                  </a>
                )}
              </MagneticWrap>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-white/[0.14] text-xs font-mono text-white hover:border-white/35 transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 text-[#C9F31D]" />
                <span>1-Page CV</span>
              </button>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-white/[0.14] text-xs font-mono text-white hover:border-white/35 transition-colors whitespace-nowrap shrink-0"
              >
                <Terminal className="w-4 h-4 text-[#38BDF8]" />
                <span>CLI Terminal</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#6F7485]">
            <span
              onClick={handleStealthTap}
              className="inline-flex items-center gap-1 select-none cursor-default"
            >
              <MapPin className="w-3 h-3" /> Crafted cleanly by Alfin Sebastian
            </span>
            <span>Direct Relay</span>
          </div>
        </form>

        {/* Right: 3D-Tiltable Outgoing Studio Card + Channels (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5 lg:border-l border-white/[0.1] lg:pl-8">
          <div
            ref={cardRef}
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ perspective: 1100 }}
            className="flex-1"
          >
            <motion.div
              style={{ rotateX: cardRotX, rotateY: cardRotY }}
              className="h-full relative rounded-3xl overflow-hidden border border-[#C9F31D]/35 bg-[#0B0D13] p-6 flex flex-col justify-between space-y-5 shadow-[0_28px_70px_rgba(0,0,0,0.6)]"
            >
              <img
                src={contactDeskImg}
                alt="Contact desk ambiance"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-22"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#07080D]/92 via-[#07080D]/80 to-[#C9F31D]/12"
              />

              <div className="relative z-10 flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C9F31D] font-bold">
                  <Radio className="w-3.5 h-3.5" /> Live Brief Preview
                </div>
                <span className="text-[11px] font-mono text-[#9EA3B3]">{selectedIntent.tag}</span>
              </div>

              <div className="relative z-10 rounded-2xl bg-black/55 border border-white/[0.1] p-4 flex items-center gap-3.5">
                <svg viewBox="0 0 72 72" className="w-14 h-14 shrink-0">
                  <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(201,243,29,0.2)" />
                  <circle cx="36" cy="36" r="18" fill="none" stroke="rgba(201,243,29,0.35)" />
                  <motion.line
                    x1="36"
                    y1="36"
                    x2="36"
                    y2="6"
                    stroke="#C9F31D"
                    strokeWidth="2"
                    style={{ originX: '36px', originY: '36px' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
                  />
                  <circle cx="36" cy="36" r="3" fill="#C9F31D" />
                </svg>
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-mono text-[#C9F31D]">
                    {personal?.availability || 'Available for Junior Full-Stack Roles'}
                  </div>
                  <div className="text-sm font-display font-bold text-[#F5F5EC] truncate">
                    {personal?.location || 'Kottayam, Kerala'}{' '}
                    {personal?.pincode ? `(${personal.pincode})` : ''}
                  </div>
                </div>
              </div>

              <div className="relative z-10 rounded-2xl bg-[#07080D]/88 border border-white/[0.1] p-4 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#8E94A6]">
                  <span>From: {senderName || 'Visitor'}</span>
                  <span>{senderEmail || 'via mail client'}</span>
                </div>
                <div className="text-xs font-mono text-[#C9F31D] truncate">
                  {selectedIntent.subject}
                </div>
                <p className="text-xs text-[#D1D5E2] leading-relaxed line-clamp-4">
                  {customMessage || 'Type a message on the left to preview your dispatch...'}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="space-y-2.5 text-xs font-mono pt-2 border-t border-white/[0.1]">
            <div className="rounded-xl bg-[#0B0E15] border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[#E4E7F2] truncate">
                <Mail className="w-3.5 h-3.5 text-[#C9F31D] shrink-0" /> {email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-2.5 py-1 rounded-lg bg-white/[0.08] hover:bg-[#C9F31D] hover:text-[#090A0F] text-[11px] font-bold inline-flex items-center gap-1 transition-colors shrink-0"
              >
                {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="text-center py-2.5 px-2 rounded-xl bg-[#0B0E15] border border-white/[0.1] hover:border-white/25 text-[#E4E7F2] inline-flex items-center justify-center gap-1 truncate transition-colors"
              >
                <Phone className="w-3 h-3 text-[#C9F31D]" /> Call
              </a>
              {personal?.github && (
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center py-2.5 px-2 rounded-xl bg-[#0B0E15] border border-white/[0.1] hover:border-[#C9F31D]/50 text-[#F5F5EC] inline-flex items-center justify-center gap-1 transition-colors"
                >
                  GitHub <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {personal?.linkedin && (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center py-2.5 px-2 rounded-xl bg-[#0B0E15] border border-white/[0.1] hover:border-[#C9F31D]/50 text-[#F5F5EC] inline-flex items-center justify-center gap-1 transition-colors"
                >
                  LinkedIn <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
