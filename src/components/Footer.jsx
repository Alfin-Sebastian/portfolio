import React from 'react';
import { ArrowUp, Compass, FileText, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';

const QUICK_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Stack', href: '#skills' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Journey', href: '#timeline' },
  { label: 'Beyond Code', href: '#passions' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ personal, onOpenTerminal }) {
  const { switchMode, setResumeOpen } = useExperienceMode();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#222531] bg-[#090A0F] text-[#F5F5EC] py-14 relative overflow-hidden">
      <Reveal y={20} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-[#222531]">
          <div className="flex items-start gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-[#C9F31D] text-[#090A0F] flex items-center justify-center font-display font-extrabold text-sm tracking-tight shrink-0 shadow-sm">
              AS
            </span>
            <div className="space-y-1">
              <div className="font-display font-extrabold text-[#F5F5EC] text-2xl tracking-tight">
                Alfin Sebastian<span className="text-[#C9F31D]">.</span>
              </div>
              <p className="text-xs text-[#A1A1AA]">
                AI-Native Web Developer · MERN Stack &amp; PHP/MySQL ·{' '}
                {personal.location || 'Kottayam, Kerala'}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#A1A1AA]"
          >
            {QUICK_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#C9F31D] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-[#C9F31D] transition-colors whitespace-nowrap inline-flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </nav>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => switchMode('interactive', 'overture')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C9F31D] hover:bg-[#d8fa4d] text-[#090A0F] text-xs font-bold transition-all"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Director&apos;s Cut</span>
            </button>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#141720] hover:bg-[#1D2130] border border-[#2A2E3D] text-[#F5F5EC] text-xs font-mono font-semibold transition-all hover:border-[#C9F31D]/60"
            >
              <Terminal className="w-3.5 h-3.5 text-[#C9F31D]" />
              <span>CLI</span>
            </button>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-[#141720] hover:bg-[#1D2130] border border-[#2A2E3D] text-[#A1A1AA] hover:text-[#C9F31D] transition-colors"
              title="GitHub"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-[#141720] hover:bg-[#1D2130] border border-[#2A2E3D] text-[#A1A1AA] hover:text-[#C9F31D] transition-colors"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2 rounded-xl bg-[#141720] hover:bg-[#1D2130] border border-[#2A2E3D] text-[#A1A1AA] hover:text-[#C9F31D] transition-colors"
              title="Email"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-[#141720] hover:bg-[#1D2130] border border-[#2A2E3D] text-[#F5F5EC] hover:text-[#C9F31D] transition-all"
              title="Back to top"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#71717A] gap-3">
          <div>© {new Date().getFullYear()} Alfin Sebastian · Monograph &amp; Exhibition Portfolio.</div>
          <div className="flex items-center gap-3">
            <span>{personal.location || 'Kottayam, Kerala, India'}</span>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}

