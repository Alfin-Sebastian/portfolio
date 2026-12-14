import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Terminal,
  FileText,
  ExternalLink,
  RotateCcw,
  Radio,
} from 'lucide-react';
import contactDeskImg from '../../assets/images/contact_welcome_desk_1796724325050.jpg';

const INTENTS = [
  {
    id: 'hire',
    label: 'Full-Stack Hire',
    subject: 'Interview / Junior Full-Stack Opportunity — Alfin Sebastian',
    template:
      'Hi Alfin, we reviewed your SwipeRide & UrbanServe architectures and would love to discuss an engineering opportunity.',
  },
  {
    id: 'freelance',
    label: 'Freelance Build',
    subject: 'Project Inquiry — Web / Full-Stack Application',
    template:
      'Hi Alfin, we have a web product idea and would like to explore timelines and scope with you.',
  },
  {
    id: 'collab',
    label: 'Tech Collab',
    subject: 'Open-Source / Hackathon Collaboration',
    template:
      'Hey Alfin, liked your Spatial Studio portfolio — interested in collaborating on an upcoming build!',
  },
];

export default function ChapterColophon({
  personal,
  onOpenTerminal,
  onOpenResume,
  onJumpAct,
  onTriggerAdmin,
}) {
  const [selectedIntent, setSelectedIntent] = useState(INTENTS[0]);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [customMessage, setCustomMessage] = useState(INTENTS[0].template);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'sent' | 'fallback'
  const secretClickRef = useRef({ count: 0, timer: null });

  const email = personal?.email || 'alfinsebastian111@gmail.com';
  const phone = personal?.phone || '+91 80784 41117';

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
    `${customMessage}${senderName || senderEmail ? `\n\nFrom: ${senderName || 'Visitor'}${senderEmail ? ` (${senderEmail})` : ''}` : ''}`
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
          name: senderName || 'Exhibition Visitor',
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

  // Hidden triple-click stealth trigger on signature (matches Simple Mode brand triple-click)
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
    <section aria-label="Wing VI Dispatch" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left (5 cols): Transmission Radar & Direct Contact Card */}
      <div className="lg:col-span-5 rounded-3xl border border-white/[0.12] bg-[#0B0E17]/90 backdrop-blur-2xl p-5 flex flex-col justify-between space-y-5">
        <div className="relative rounded-2xl overflow-hidden aspect-[16/8] border border-white/[0.08]">
          <img
            src={contactDeskImg}
            alt="Contact Dispatch Desk"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-[#0B0E17]/30 to-transparent" />
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-[#C9F31D]">
              <Radio className="w-3.5 h-3.5 animate-pulse" /> Wing VI // Transmission Desk
            </span>
            <span className="text-[10px] font-mono text-[#D1D5E2]">Z -620m</span>
          </div>
        </div>

        {/* Animated Signal Radar SVG + Telemetry */}
        <div className="rounded-2xl bg-[#070910] border border-white/[0.08] p-4 flex items-center gap-4">
          <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0">
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(201,243,29,0.18)" strokeWidth="1" />
            <circle cx="40" cy="40" r="22" fill="none" stroke="rgba(201,243,29,0.28)" strokeWidth="1" />
            <circle cx="40" cy="40" r="10" fill="none" stroke="rgba(201,243,29,0.45)" strokeWidth="1" />
            <motion.line
              x1="40"
              y1="40"
              x2="40"
              y2="6"
              stroke="#C9F31D"
              strokeWidth="2"
              style={{ originX: '40px', originY: '40px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
            <circle cx="40" cy="40" r="3.5" fill="#C9F31D" />
          </svg>
          <div className="min-w-0 space-y-1">
            <div className="text-xs font-mono text-[#C9F31D] uppercase tracking-wider">
              {personal?.availability || 'Available for Full-Stack Roles'}
            </div>
            <div className="text-sm font-display font-bold text-white truncate">
              {personal?.location || 'Kerala, India'} {personal?.pincode ? `(${personal.pincode})` : ''}
            </div>
            <div className="text-[11px] font-mono text-[#8E93A4]">
              Direct response · Zero middlemen
            </div>
          </div>
        </div>

        {/* Direct Contact Chips */}
        <div className="space-y-2 text-xs font-mono">
          <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-[#E4E7F2] truncate">
              <Mail className="w-3.5 h-3.5 text-[#C9F31D] shrink-0" /> {email}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-2.5 py-1 rounded-lg bg-white/[0.08] hover:bg-[#C9F31D] hover:text-[#07080D] text-[10px] font-bold inline-flex items-center gap-1 transition-colors shrink-0"
            >
              {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedEmail ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between text-[#E4E7F2] hover:border-white/25 transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#C9F31D]" /> {phone}
            </span>
            <ExternalLink className="w-3 h-3 text-[#8E93A4]" />
          </a>

          <div className="flex flex-wrap gap-2 pt-1">
            {personal?.github && (
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] hover:bg-white/[0.12] text-[#F5F5EC]"
              >
                GitHub ↗
              </a>
            )}
            {personal?.linkedin && (
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] hover:bg-white/[0.12] text-[#F5F5EC]"
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Right (7 cols): Interactive Dispatch Brief Composer */}
      <form
        onSubmit={handleDirectSend}
        className="lg:col-span-7 rounded-3xl border border-white/[0.12] bg-[#0B0E17]/90 backdrop-blur-2xl p-6 flex flex-col justify-between space-y-5"
      >
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#C9F31D]">
            Direct Courier Brief
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#F5F5EC]">
            Start a Conversation with{' '}
            <span className="font-serif italic font-semibold text-[#C9F31D]">Alfin.</span>
          </h2>
          <p className="text-sm text-[#A0A5B5]">
            Pick an intent below to send a message directly, inspect my ATS resume, or launch the CLI terminal.
          </p>
        </div>

        {/* Intent Selector */}
        <div className="space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#7E8394]">
            1. Select Brief Intent
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {INTENTS.map((intent) => {
              const active = selectedIntent.id === intent.id;
              return (
                <button
                  key={intent.id}
                  type="button"
                  onClick={() => handlePickIntent(intent)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono border transition-all ${
                    active
                      ? 'bg-[#C9F31D] text-[#07080D] border-[#C9F31D] font-bold'
                      : 'bg-white/[0.04] border-white/[0.09] text-[#A2A6B5] hover:text-white'
                  }`}
                >
                  {intent.label}
                </button>
              );
            })}
          </div>
        </div>

        {submitState === 'sent' ? (
          <div className="rounded-2xl border border-[#C9F31D]/40 bg-[#C9F31D]/10 p-6 text-center space-y-3">
            <div className="w-11 h-11 rounded-full bg-[#C9F31D] text-[#07080D] flex items-center justify-center mx-auto">
              <Check className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="text-base font-display font-bold text-white">
              Dispatch Transmitted
            </div>
            <p className="text-xs text-[#C8CCD8]">
              Your note has been relayed directly to {email}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitState('idle');
                setSenderName('');
                setSenderEmail('');
              }}
              className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
            >
              Send Another Brief
            </button>
          </div>
        ) : (
          /* Brief Inputs */
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#7E8394] mb-1">
                  Your Name / Organization
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Recruiter at Acme Systems"
                  className="w-full rounded-xl bg-black/45 border border-white/[0.12] px-3.5 py-2.5 text-sm text-[#F5F5EC] placeholder-[#686D7E] focus:outline-none focus:border-[#C9F31D]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#7E8394] mb-1">
                  Your Email (for direct reply)
                </label>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl bg-black/45 border border-white/[0.12] px-3.5 py-2.5 text-sm text-[#F5F5EC] placeholder-[#686D7E] focus:outline-none focus:border-[#C9F31D]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#7E8394] mb-1">
                Message Brief
              </label>
              <textarea
                rows={4}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full rounded-xl bg-black/45 border border-white/[0.12] px-3.5 py-2.5 text-sm text-[#F5F5EC] focus:outline-none focus:border-[#C9F31D] resize-none"
              />
            </div>
            {submitState === 'fallback' && (
              <div className="text-[11px] font-mono text-amber-300">
                Direct web relay unavailable right now —{' '}
                <a href={mailtoHref} className="underline font-bold">
                  open in your email app instead
                </a>
                .
              </div>
            )}
          </div>
        )}

        {/* Primary Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-2">
            {senderEmail.trim() ? (
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#C9F31D] text-[#07080D] text-xs font-bold hover:bg-[#d8fb4e] transition-all shadow-[0_12px_30px_rgba(201,243,29,0.28)] disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{sending ? 'Transmitting...' : 'Send Direct Message'}</span>
              </button>
            ) : (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#C9F31D] text-[#07080D] text-xs font-bold hover:bg-[#d8fb4e] transition-all shadow-[0_12px_30px_rgba(201,243,29,0.28)]"
              >
                <Send className="w-4 h-4" />
                <span>Transmit via Mail Client</span>
              </a>
            )}

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-white hover:bg-white/[0.14] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#C9F31D]" />
              <span>ATS Resume</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-white hover:bg-white/[0.14] transition-colors"
            >
              <Terminal className="w-4 h-4 text-[#38BDF8]" />
              <span>CLI Terminal</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onJumpAct?.('overture')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono text-[#9EA3B3] hover:text-[#C9F31D] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Replay from Wing I
          </button>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-[#6F7485]">
          <span
            onClick={handleStealthTap}
            className="inline-flex items-center gap-1 select-none cursor-default"
          >
            <MapPin className="w-3 h-3" /> Crafted cleanly by Alfin Sebastian
          </span>
          <span>Spatial Studio Exhibition v2.0</span>
        </div>
      </form>
    </section>
  );
}
