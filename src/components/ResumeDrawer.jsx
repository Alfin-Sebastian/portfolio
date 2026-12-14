import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Printer,
  Download,
  FileText,
  FileCode2,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Globe,
  Check,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { buildCuratedResumeData, downloadAtsPdf, downloadAtsTxt } from '../utils/resumeExport';

export default function ResumeDrawer({ isOpen, onClose, data }) {
  const [formatMode, setFormatMode] = useState('ats'); // 'ats' | 'compact'
  const [downloadFeedback, setDownloadFeedback] = useState(null);

  const resume = useMemo(() => buildCuratedResumeData(data), [data]);
  const {
    personal,
    skillCategories,
    experience,
    projects,
    education,
    certifications,
    events,
    languages,
    interests,
  } = resume;

  useEffect(() => {
    if (!isOpen) {
      document.body.classList.remove('printing-resume');
      return undefined;
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const onBeforePrint = () => {
      document.body.classList.add('printing-resume');
    };
    const onAfterPrint = () => {
      document.body.classList.remove('printing-resume');
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('afterprint', onAfterPrint);
      document.body.classList.remove('printing-resume');
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    document.body.classList.add('printing-resume');
    const scrollBox = document.querySelector('.resume-sheet-scroll');
    if (scrollBox) scrollBox.scrollTop = 0;
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  const handleDownloadPdf = () => {
    downloadAtsPdf(data);
    setDownloadFeedback('pdf');
    window.setTimeout(() => setDownloadFeedback(null), 2200);
  };

  const handleDownloadTxt = () => {
    downloadAtsTxt(data);
    setDownloadFeedback('txt');
    window.setTimeout(() => setDownloadFeedback(null), 2200);
  };

  const formatShortUrl = (url = '') =>
    url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="1-Page ATS Resume and Printable CV"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto resume-backdrop"
        >
          <motion.div
            id="printable-resume-sheet"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-4xl bg-white text-[#090A0F] rounded-2xl border border-[#D8D8CC] shadow-2xl overflow-hidden max-h-[94vh] flex flex-col ${
              formatMode === 'ats' ? 'resume-mode-ats' : 'resume-mode-compact'
            }`}
          >
            {/* Top Toolbar (Hidden on Print) */}
            <div className="no-print flex flex-col gap-3 px-4 sm:px-7 py-3.5 bg-[#F5F5EC] border-b border-[#D8D8CC] shrink-0">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="p-2 rounded-lg bg-[#090A0F] text-[#C9F31D] shrink-0">
                    <FileText className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-display font-extrabold text-[#090A0F] truncate">
                      {formatMode === 'ats'
                        ? 'ATS-Friendly Resume · Strictly 1 A4 Page'
                        : 'Compact Visual CV · 1-Page Sheet'}
                    </div>
                    <div className="text-[11px] font-mono text-[#52545E] truncate">
                      Curated recruiter-ready summary · Downloads &amp; prints cleanly on 1 page
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white hover:bg-[#EAEAE0] border border-[#D8D8CC] text-[#090A0F] transition-colors shrink-0"
                  aria-label="Close resume"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* Format Switcher */}
                <div className="inline-flex items-center p-1 rounded-xl bg-white border border-[#D8D8CC]">
                  <button
                    type="button"
                    onClick={() => setFormatMode('ats')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-colors ${
                      formatMode === 'ats'
                        ? 'bg-[#090A0F] text-[#C9F31D]'
                        : 'text-[#43454E] hover:text-[#090A0F]'
                    }`}
                  >
                    ATS Standard (1-Col)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormatMode('compact')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-colors ${
                      formatMode === 'compact'
                        ? 'bg-[#090A0F] text-[#C9F31D]'
                        : 'text-[#43454E] hover:text-[#090A0F]'
                    }`}
                  >
                    Compact 1-Page
                  </button>
                </div>

                {/* Cross-Device Export & Print Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C9F31D] hover:bg-[#d6f849] text-[#090A0F] border border-[#090A0F]/20 text-xs font-bold transition-colors"
                  >
                    {downloadFeedback === 'pdf' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Download className="w-3.5 h-3.5" />
                    )}
                    <span>{downloadFeedback === 'pdf' ? '1-Page PDF Saved!' : 'Download 1-Page PDF'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#EAEAE0] text-[#090A0F] border border-[#D8D8CC] text-xs font-mono font-semibold transition-colors"
                    title="Download plain-text ATS resume (.txt)"
                  >
                    {downloadFeedback === 'txt' ? (
                      <Check className="w-3.5 h-3.5 text-[#4A600D]" />
                    ) : (
                      <FileCode2 className="w-3.5 h-3.5" />
                    )}
                    <span>{downloadFeedback === 'txt' ? 'TXT Saved' : '.TXT'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#EAEAE0] text-[#090A0F] border border-[#D8D8CC] text-xs font-semibold transition-colors"
                    title="Print via system print dialog"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Resume Document Body */}
            <div className="resume-sheet-scroll p-5 sm:p-8 overflow-y-auto text-[#090A0F]">
              {formatMode === 'ats' ? (
                /* =============================================================
                   ATS STANDARD SINGLE-COLUMN FORMAT (1-Page Curated)
                   ============================================================= */
                <article className="ats-doc max-w-3xl mx-auto space-y-3.5 leading-snug">
                  <header className="pb-2.5 border-b-2 border-[#090A0F] space-y-1">
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#090A0F] font-sans">
                      {personal.name}
                    </h1>
                    <p className="text-xs sm:text-sm font-semibold text-[#1F2937]">
                      {personal.title} — {personal.subtitle}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#374151]">
                      {[personal.location, personal.phone, personal.email].filter(Boolean).join(' | ')}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#1D4ED8] flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-semibold">
                      {personal.github && (
                        <a href={personal.github} target="_blank" rel="noreferrer" className="hover:underline">
                          GitHub
                        </a>
                      )}
                      {personal.github && personal.linkedin && <span className="text-[#94A3B8] font-normal">|</span>}
                      {personal.linkedin && (
                        <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                          LinkedIn
                        </a>
                      )}
                      <span className="text-[#94A3B8] font-normal">|</span>
                      <a href={personal.portfolio} target="_blank" rel="noreferrer" className="hover:underline">
                        Portfolio ({formatShortUrl(personal.portfolio)})
                      </a>
                    </p>
                  </header>

                  {/* Professional Summary */}
                  {personal.summary && (
                    <section className="space-y-1">
                      <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-0.5 font-sans">
                        Professional Summary
                      </h2>
                      <p className="text-xs text-[#1F2937] leading-relaxed">{personal.summary}</p>
                    </section>
                  )}

                  {/* Technical Skills */}
                  {skillCategories.length > 0 && (
                    <section className="space-y-1">
                      <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-0.5 font-sans">
                        Technical Skills
                      </h2>
                      <div className="space-y-0.5 text-xs text-[#1F2937]">
                        {skillCategories.map((cat) => (
                          <p key={cat.id}>
                            <strong className="text-[#090A0F]">{cat.name}:</strong>{' '}
                            {cat.skills.join(', ')}
                          </p>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Experience */}
                  {experience.length > 0 && (
                    <section className="space-y-1.5">
                      <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-0.5 font-sans">
                        Experience
                      </h2>
                      <div className="space-y-2">
                        {experience.map((exp, i) => (
                          <div key={i} className="resume-item space-y-0.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-xs sm:text-[13px] font-bold text-[#090A0F] font-sans">
                                {exp.role} — {exp.company}
                              </h3>
                              <span className="text-[11px] text-[#4B5563]">
                                {exp.period}
                                {exp.status ? ` | ${exp.status}` : ''}
                              </span>
                            </div>
                            {exp.description && (
                              <p className="text-xs text-[#1F2937]">{exp.description}</p>
                            )}
                            {exp.technologies?.length > 0 && (
                              <p className="text-[11px] text-[#374151]">
                                <strong>Stack:</strong> {exp.technologies.join(', ')}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Projects */}
                  {projects.length > 0 && (
                    <section className="space-y-2">
                      <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-0.5 font-sans">
                        Projects
                      </h2>
                      <div className="space-y-2.5">
                        {projects.map((proj) => (
                          <div key={proj.id} className="resume-item space-y-0.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-xs sm:text-[13px] font-bold text-[#090A0F] font-sans">
                                {proj.title}
                              </h3>
                              <span className="text-[11px] text-[#4B5563] flex flex-wrap items-center gap-x-2">
                                <span>{proj.meta}</span>
                                {proj.github && (
                                  <>
                                    <span>·</span>
                                    <a
                                      href={proj.github}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="text-[#1D4ED8] font-semibold hover:underline"
                                    >
                                      GitHub
                                    </a>
                                  </>
                                )}
                                {proj.liveUrl && (
                                  <>
                                    <span>·</span>
                                    <a
                                      href={proj.liveUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="text-[#1D4ED8] font-semibold hover:underline"
                                    >
                                      Live Demo
                                    </a>
                                  </>
                                )}
                              </span>
                            </div>
                            {proj.stack.length > 0 && (
                              <p className="text-[11px] text-[#374151]">
                                <strong>Tech Stack:</strong> {proj.stack.join(', ')}
                              </p>
                            )}
                            <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#1F2937]">
                              {proj.bullets.map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Education */}
                  {education.length > 0 && (
                    <section className="space-y-1.5">
                      <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-0.5 font-sans">
                        Education
                      </h2>
                      <div className="space-y-1.5">
                        {education.map((ed, i) => (
                          <div key={i} className="resume-item space-y-0.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-xs font-bold text-[#090A0F] font-sans">
                                {ed.degree} — {ed.institution}
                                {ed.university ? ` (${ed.university})` : ''}
                              </h3>
                              <span className="text-[11px] text-[#4B5563]">
                                {ed.period} | {ed.status}
                              </span>
                            </div>
                            {ed.coursework.length > 0 && (
                              <p className="text-[11px] text-[#4B5563]">
                                <strong>Coursework:</strong> {ed.coursework.join(', ')}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Certifications */}
                  {certifications.length > 0 && (
                    <section className="space-y-1">
                      <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-0.5 font-sans">
                        Certifications
                      </h2>
                      <ul className="list-disc pl-4 space-y-0.5 text-[11.5px] text-[#1F2937]">
                        {certifications.map((c) => (
                          <li key={c.id} className="resume-item">
                            <strong className="text-[#090A0F]">{c.title}</strong> — {c.issuer} (
                            {c.date})
                            {c.credentialUrl && (
                              <>
                                {' '}
                                ·{' '}
                                <a
                                  href={c.credentialUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-[#1D4ED8] hover:underline"
                                >
                                  Verify
                                </a>
                              </>
                            )}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {/* Hackathons & Workshops */}
                  {events.length > 0 && (
                    <section className="space-y-1">
                      <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-0.5 font-sans">
                        Hackathons &amp; Workshops
                      </h2>
                      <ul className="list-disc pl-4 space-y-0.5 text-[11.5px] text-[#1F2937]">
                        {events.map((ev, i) => (
                          <li key={i} className="resume-item">
                            <strong className="text-[#090A0F]">{ev.title}</strong> ({ev.meta})
                            {ev.description ? ` — ${ev.description}` : ''}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {/* Languages & Interests */}
                  {(languages.length > 0 || interests.length > 0) && (
                    <section className="space-y-0.5">
                      <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-0.5 font-sans">
                        Languages &amp; Interests
                      </h2>
                      {languages.length > 0 && (
                        <p className="text-xs text-[#1F2937]">
                          <strong className="text-[#090A0F]">Languages:</strong>{' '}
                          {languages.map((l) => `${l.name} (${l.label})`).join(' | ')}
                        </p>
                      )}
                      {interests.length > 0 && (
                        <p className="text-xs text-[#1F2937]">
                          <strong className="text-[#090A0F]">Interests:</strong> {interests.join(', ')}
                        </p>
                      )}
                    </section>
                  )}
                </article>
              ) : (
                /* =============================================================
                   COMPACT 1-PAGE 2-COLUMN SHEET (Curated, Zero Bloat)
                   ============================================================= */
                <div className="space-y-4 leading-snug">
                  <header className="resume-header pb-3 border-b-2 border-[#090A0F] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div className="space-y-0.5">
                      <h2 className="resume-name text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#090A0F] leading-none">
                        {personal.name}
                      </h2>
                      <p className="resume-role text-xs sm:text-sm font-semibold text-[#4A600D]">
                        {personal.title} · {personal.subtitle}
                      </p>
                    </div>
                    <div className="resume-contact text-[11px] font-mono text-[#43454E] space-y-0.5 sm:text-right">
                      <div className="flex sm:justify-end items-center gap-1.5">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>{personal.location}</span>
                      </div>
                      <div className="flex flex-wrap sm:justify-end items-center gap-x-3 gap-y-0.5">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3 h-3 shrink-0" />
                          <span>{personal.phone}</span>
                        </span>
                        <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-1 hover:underline">
                          <Mail className="w-3 h-3 shrink-0" />
                          <span>{personal.email}</span>
                        </a>
                      </div>
                      <div className="flex flex-wrap sm:justify-end items-center gap-x-3 gap-y-0.5 text-[#090A0F] font-semibold">
                        {personal.github && (
                          <a href={personal.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                            <Github className="w-3 h-3 shrink-0" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {personal.linkedin && (
                          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                            <Linkedin className="w-3 h-3 shrink-0" />
                            <span>LinkedIn</span>
                          </a>
                        )}
                        <a href={personal.portfolio} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                          <Globe className="w-3 h-3 shrink-0" />
                          <span>Portfolio</span>
                        </a>
                      </div>
                    </div>
                  </header>

                  {/* Summary */}
                  <section className="resume-summary space-y-1">
                    <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D]">
                      Professional Summary
                    </h3>
                    <p className="text-xs text-[#43454E] leading-relaxed">{personal.summary}</p>
                  </section>

                  {/* Asymmetric 2-Column Body */}
                  <div className="resume-columns grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                    <div className="md:col-span-7 space-y-3.5">
                      {experience.length > 0 && (
                        <section className="resume-section space-y-1.5">
                          <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                            Experience
                          </h3>
                          <div className="space-y-2">
                            {experience.map((exp, i) => (
                              <div key={i} className="space-y-0.5">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <span className="font-bold text-xs">{exp.role} — {exp.company}</span>
                                  <span className="text-[10px] font-mono text-[#6E707A]">
                                    {exp.period}{exp.status ? ` · ${exp.status}` : ''}
                                  </span>
                                </div>
                                {exp.description && (
                                  <p className="text-[11px] text-[#43454E]">{exp.description}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      <section className="resume-section space-y-2">
                        <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                          Key Web Applications
                        </h3>
                        <div className="space-y-2.5">
                          {projects.map((proj) => (
                            <div key={proj.id} className="resume-item space-y-0.5">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <div className="font-display font-bold text-xs sm:text-sm text-[#090A0F]">
                                  {proj.title}
                                </div>
                                <div className="text-[10px] font-mono text-[#6E707A] flex items-center gap-1.5">
                                  <span>{proj.meta}</span>
                                  {proj.github && (
                                    <a
                                      href={proj.github}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="text-[#4A600D] font-bold hover:underline"
                                    >
                                      · GitHub
                                    </a>
                                  )}
                                  {proj.liveUrl && (
                                    <a
                                      href={proj.liveUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="text-[#4A600D] font-bold hover:underline"
                                    >
                                      · Live
                                    </a>
                                  )}
                                </div>
                              </div>
                              <div className="text-[10px] font-mono text-[#4A600D]">
                                Stack: {proj.stack.join(' · ')}
                              </div>
                              <ul className="list-disc pl-3.5 space-y-0.5 text-[11px] text-[#43454E]">
                                {proj.bullets.map((b, i) => (
                                  <li key={i}>{b}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </section>

                      {events.length > 0 && (
                        <section className="resume-section space-y-1">
                          <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                            Hackathons &amp; Workshops
                          </h3>
                          <ul className="list-disc pl-3.5 space-y-1 text-[11px] text-[#43454E]">
                            {events.map((ev, i) => (
                              <li key={i}>
                                <strong className="text-[#090A0F]">{ev.title}</strong> ({ev.meta})
                                {ev.description ? ` — ${ev.description}` : ''}
                              </li>
                            ))}
                          </ul>
                        </section>
                      )}
                    </div>

                    <div className="md:col-span-5 space-y-3">
                      <section className="resume-section space-y-1">
                        <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                          Technical Stack
                        </h3>
                        <div className="space-y-1 text-[11px]">
                          {skillCategories.map((cat) => (
                            <div key={cat.id}>
                              <span className="font-bold text-[#090A0F]">{cat.name}: </span>
                              <span className="text-[#43454E]">{cat.skills.join(', ')}</span>
                            </div>
                          ))}
                        </div>
                      </section>

                      <section className="resume-section space-y-1">
                        <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                          Education
                        </h3>
                        <div className="space-y-1.5">
                          {education.map((ed, i) => (
                            <div key={i} className="text-[11px] space-y-0.5">
                              <div className="font-bold text-[#090A0F]">{ed.degree}</div>
                              <div className="text-[#43454E]">
                                {ed.institution}
                                {ed.university ? ` (${ed.university})` : ''}
                              </div>
                              <div className="text-[10px] font-mono text-[#6E707A]">
                                {ed.period} · {ed.status}
                              </div>
                              {ed.coursework.length > 0 && (
                                <div className="text-[10px] text-[#43454E]">
                                  Coursework: {ed.coursework.join(', ')}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </section>

                      <section className="resume-section space-y-1">
                        <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                          Certifications ({certifications.length})
                        </h3>
                        <div className="space-y-1 text-[11px]">
                          {certifications.map((c) => (
                            <div key={c.id} className="flex items-start justify-between gap-1.5">
                              <div className="min-w-0">
                                <span className="font-bold text-[#090A0F] block leading-tight">
                                  {c.title}
                                </span>
                                <span className="text-[#6E707A] block text-[10px] font-mono">
                                  {c.issuer} · {c.date}
                                </span>
                              </div>
                              {c.credentialUrl && (
                                <a
                                  href={c.credentialUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="no-print text-[#4A600D] hover:underline shrink-0 inline-flex items-center gap-0.5 text-[10px] font-mono"
                                >
                                  <span>Verify</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      </section>

                      {(languages.length > 0 || interests.length > 0) && (
                        <section className="resume-section space-y-1">
                          <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                            Languages &amp; Interests
                          </h3>
                          <div className="space-y-0.5 text-[11px] text-[#43454E]">
                            {languages.map((l, i) => (
                              <div key={i}>
                                <strong className="text-[#090A0F]">{l.name}:</strong> {l.label}
                              </div>
                            ))}
                            {interests.length > 0 && (
                              <div>
                                <strong className="text-[#090A0F]">Interests:</strong> {interests.join(', ')}
                              </div>
                            )}
                          </div>
                        </section>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
