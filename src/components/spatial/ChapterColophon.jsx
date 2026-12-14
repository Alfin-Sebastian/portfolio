import React, { useState } from 'react';
import {
  Send,
  Copy,
  Check,
  FileText,
  Zap,
  Github,
  Linkedin,
  MessageCircle,
  ExternalLink,
  AlertCircle,
  Terminal,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import contactDeskImg from '../../assets/images/contact_welcome_desk_1796724325050.jpg';
import { useExperienceMode } from '../../context/ExperienceModeContext';

const BRIEF_TOPICS = [
  'a Junior Full-Stack Developer role',
  'a React Frontend position',
  'a full-stack web collaboration',
];

export default function ChapterColophon({ personal = {}, onOpenTerminal }) {
  const { switchMode, setResumeOpen } = useExperienceMode();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(BRIEF_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitState, setSubmitState] = useState('idle');
  const [copiedField, setCopiedField] = useState(null);

  const targetEmail = personal.email || 'alfinsebastian111@gmail.com';
  const phoneDigits = (personal.phone || '+91 80784 41117').replace(/\D/g, '');
  const composed = `Hi Alfin,\n\nI'm ${name || '[Name]'} (${
    email || '[Email]'
  }) reaching out about ${topic}.\n\n${message}`;
  const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
    `Portfolio Inquiry: ${topic}`
  )}&body=${encodeURIComponent(composed)}`;

  const copyField = async (value, field) => {
    try {
      await navigator.clipboard?.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSending(true);
    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            _subject: `Spatial Portfolio Dispatch: ${topic} (${name})`,
            message: composed,
            _captcha: 'false',
            _template: 'table',
          }),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === 'true' || data.success === true)) {
        setSubmitState('sent');
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { y: 0.7 },
          colors: ['#C9F31D', '#F5F5EC', '#10B981'],
        });
        setName('');
        setEmail('');
        setMessage('');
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
    <section
      id="act-dispatch"
      data-act="dispatch"
      className="relative z-10 scroll-mt-12 text-[#F5F5EC] pt-20 sm:pt-28 pb-16 px-5 sm:px-10 lg:pl-14 lg:pr-20 overflow-x-clip"
    >
      {/* Right-anchored obsidian scrim leaving World 6 equilibrium prism glowing on the left */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 76% 78% at 72% 50%, rgba(7,8,13,0.88) 0%, rgba(7,8,13,0.44) 64%, rgba(7,8,13,0.84) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto space-y-16">
        {/* Closing Monumental Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-white/15 border-b pb-10 pt-8">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-serif italic text-3xl sm:text-4xl text-[#C9F31D]">
                06 · Colophon
              </span>
              <span className="text-xs font-mono text-white/60">
                Direct Opportunity Dispatch &amp; Resume
              </span>
            </div>

            <h2 className="font-display font-extrabold text-[clamp(2.45rem,5vw,4.6rem)] leading-[0.92] tracking-[-0.03em]">
              Let’s Build Something{' '}
              <span className="font-serif italic font-semibold text-[#C9F31D]">
                Worth Exploring.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#C9F31D] hover:bg-[#d8fa4d] text-[#090A0F] text-xs font-bold transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Printable Resume</span>
            </button>

            {onOpenTerminal && (
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/25 hover:border-[#C9F31D] text-xs font-semibold text-[#F5F5EC] transition-colors"
              >
                <Terminal className="w-3.5 h-3.5 text-[#C9F31D]" />
                <span>CLI Console</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => switchMode('simple')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/25 hover:border-[#C9F31D] text-xs font-semibold text-[#F5F5EC] transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-[#C9F31D]" />
              <span>Simple Mode</span>
            </button>
          </div>
        </div>

        {/* Unboxed Conversational Brief Composer + Desk Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-7">
            <div className="text-base sm:text-xl leading-loose text-[#F5F5EC] space-y-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-3">
                <span className="font-serif italic text-2xl text-white/85">
                  Hi Alfin, I’m
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="your name"
                  aria-label="Your name"
                  className="bg-transparent border-b border-white/30 focus:border-[#C9F31D] outline-none px-1 py-1 text-base sm:text-lg text-[#C9F31D] font-mono w-44 sm:w-52 placeholder:text-white/35"
                />
                <span className="font-serif italic text-2xl text-white/85">
                  at
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Your email"
                  className="bg-transparent border-b border-white/30 focus:border-[#C9F31D] outline-none px-1 py-1 text-base sm:text-lg text-[#C9F31D] font-mono w-56 sm:w-64 placeholder:text-white/35"
                />
              </div>

              <div className="space-y-2.5">
                <div className="font-serif italic text-xl text-white/80">
                  and I’m reaching out regarding:
                </div>
                <div className="flex flex-wrap gap-3">
                  {BRIEF_TOPICS.map((item) => {
                    const isSel = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3.5 py-2 border text-xs font-mono transition-colors ${
                          isSel
                            ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold'
                            : 'border-white/25 text-white/75 hover:border-white/60'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="spatial-dispatch-note"
                  className="block font-serif italic text-xl text-white/80"
                >
                  Additional context or interview window:
                </label>
                <textarea
                  id="spatial-dispatch-note"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role scope, team details, or preferred call times..."
                  className="w-full bg-transparent border-b border-white/25 focus:border-[#C9F31D] outline-none py-2 text-sm text-[#F5F5EC] placeholder:text-white/35 resize-y"
                />
              </div>
            </div>

            {submitState === 'sent' && (
              <div className="py-3 px-4 border border-emerald-500/40 bg-emerald-950/50 text-xs font-mono text-emerald-300 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  Message delivered via FormSubmit relay. Expect a reply soon.
                </span>
              </div>
            )}

            {submitState === 'fallback' && (
              <div className="py-3 px-4 border border-amber-500/40 bg-amber-950/40 text-xs font-mono text-amber-200 space-y-1.5">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    Direct relay unavailable — open pre-filled email instead:
                  </span>
                </div>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 text-[#C9F31D] underline"
                >
                  <span>Email {targetEmail}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="text-xs font-mono text-white/55">
                Direct relay → {targetEmail}
              </span>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C9F31D] hover:bg-[#d8fa4d] disabled:opacity-60 text-[#090A0F] text-xs font-bold transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sending ? 'Dispatching...' : 'Send Dispatch'}</span>
              </button>
            </div>
          </form>

          {/* Right: Desk Plate & Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[16/9] overflow-hidden border border-white/20 bg-[#0B0D14]">
              <img
                src={contactDeskImg}
                alt="Alfin Sebastian warm minimalist studio desk"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-white/50">Email</div>
                  <div className="text-xs sm:text-sm font-mono text-[#F5F5EC] truncate">
                    {targetEmail}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyField(targetEmail, 'email')}
                  aria-label="Copy email address"
                  className="p-2 border border-white/20 text-[#C9F31D] hover:border-[#C9F31D] shrink-0 transition-colors"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-white/50">
                    Phone / WhatsApp
                  </div>
                  <div className="text-xs sm:text-sm font-mono text-[#F5F5EC] truncate">
                    {personal.phone || '+91 80784 41117'}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      copyField(personal.phone || '+91 80784 41117', 'phone')
                    }
                    aria-label="Copy phone number"
                    className="p-2 border border-white/20 text-[#C9F31D] hover:border-[#C9F31D] transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={`https://wa.me/${phoneDigits}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Message on WhatsApp"
                    className="p-2 border border-white/20 text-emerald-400 hover:border-emerald-400 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              {personal.github && (
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#C9F31D]"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {personal.linkedin && (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#C9F31D]"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}
              <span className="text-white/50">
                · {personal.location || 'Kottayam, Kerala, India'}
              </span>
            </div>
          </div>
        </div>

        {/* Quiet Colophon Footer */}
        <div className="pt-8 border-t border-white/12 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-white/50">
          <span>Alfin Sebastian · Spatial Portfolio (Interactive Mode)</span>
          <span>Press M to switch between Simple Mode &amp; Interactive Mode</span>
        </div>
      </div>
    </section>
  );
}
