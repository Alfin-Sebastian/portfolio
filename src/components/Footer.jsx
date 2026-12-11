import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const QUICK_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Beyond Code', href: '#passions' },
];

export default function Footer({ personal, onOpenTerminal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-hairline bg-surface py-12 relative">
      <Reveal y={20} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-hairline">
          <div className="space-y-1.5">
            <div className="font-display font-extrabold text-ink text-xl tracking-tight">
              Alfin Sebastian<span className="text-accent">.</span>
            </div>
            <p className="text-xs text-ink-secondary">
              AI-Native Web Developer · MERN Stack &amp; PHP/MySQL · {personal.location || 'Kottayam, Kerala'}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-secondary">
            {QUICK_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-accent transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-subtle hover:bg-hairline border border-hairline text-ink text-xs font-mono transition-all hover:border-accent/50"
            >
              <Terminal className="w-3.5 h-3.5 text-accent" />
              <span>CLI</span>
            </button>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-subtle hover:bg-hairline border border-hairline text-ink-secondary hover:text-accent transition-colors"
              title="GitHub"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-subtle hover:bg-hairline border border-hairline text-ink-secondary hover:text-accent transition-colors"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2.5 rounded-xl bg-subtle hover:bg-hairline border border-hairline text-ink-secondary hover:text-accent transition-colors"
              title="Email"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="btn-shimmer p-2.5 rounded-xl bg-accent hover:bg-lime-400 text-accent-ink transition-all hover:-translate-y-0.5 ml-1"
              title="Back to top"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-ink-muted gap-3">
          <div>© {new Date().getFullYear()} Alfin Sebastian. All rights reserved.</div>
          <div>{personal.location || 'Kottayam, Kerala, India'}</div>
        </div>
      </Reveal>
    </footer>
  );
}
