import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

export default function Footer({ personal, onOpenTerminal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-hairline bg-surface py-12 relative">
      <Reveal y={24} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-hairline">
          <div className="space-y-1 text-center md:text-left">
            <div className="font-display font-bold text-ink text-lg tracking-tight">
              Alfin Sebastian
            </div>
            <p className="text-xs text-ink-secondary">
              Full-Stack Web Developer · MERN Stack &amp; PHP/MySQL · {personal.location || 'Kottayam, Kerala'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-subtle hover:bg-hairline text-ink text-xs font-mono transition-all hover:-translate-y-0.5"
            >
              <Terminal className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
              <span>CLI</span>
            </button>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-subtle hover:bg-hairline text-ink-secondary hover:text-ink transition-all hover:-translate-y-0.5"
              title="GitHub"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-subtle hover:bg-hairline text-ink-secondary hover:text-ink transition-all hover:-translate-y-0.5"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2 rounded-lg bg-subtle hover:bg-hairline text-ink-secondary hover:text-ink transition-all hover:-translate-y-0.5"
              title="Email"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="btn-shimmer p-2 rounded-lg bg-cobalt-600 hover:bg-cobalt-700 text-white transition-all hover:-translate-y-0.5 ml-1"
              title="Back to top"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-ink-muted gap-3">
          <div>© {new Date().getFullYear()} Alfin Sebastian. All rights reserved.</div>
          <div>Kottayam, Kerala, India</div>
        </div>
      </Reveal>
    </footer>
  );
}
