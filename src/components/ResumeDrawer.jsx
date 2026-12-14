import React, { useEffect, useState } from 'react';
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
import { downloadAtsPdf, downloadAtsTxt } from '../utils/resumeExport';

export default function ResumeDrawer({ isOpen, onClose, data }) {
  const [formatMode, setFormatMode] = useState('ats'); // 'ats' | 'compact'
  const [downloadFeedback, setDownloadFeedback] = useState(null);

  const personal = data?.personal || {};
  const projects = data?.projects || [];
  const skillCategories = data?.skills?.categories || [];
  const certifications = data?.certifications || [];
  const education = data?.education || [];
  const experience = data?.experience || [];
  const events = data?.events || [];
  const languages = data?.languages || [];
  const interests = data?.interests || [];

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
          aria-label="ATS-Friendly Resume and Printable CV"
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
                        ? 'ATS-Friendly Resume · Single-Column Standard'
                        : 'Compact Visual CV · 1-Page Sheet'}
                    </div>
                    <div className="text-[11px] font-mono text-[#52545E] truncate">
                      {formatMode === 'ats'
                        ? 'Machine-parseable linear layout · Direct PDF & TXT download on any device'
                        : 'Condensed 2-column 1-page A4 sheet · Prints to 1 page'}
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
                    <span>{downloadFeedback === 'pdf' ? 'PDF Saved!' : 'Download ATS PDF'}</span>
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
                   ATS STANDARD SINGLE-COLUMN FORMAT (Clean semantic linear HTML)
                   ============================================================= */
                <article className="ats-doc max-w-3xl mx-auto space-y-5 leading-relaxed">
                  <header className="pb-3.5 border-b-2 border-[#090A0F] space-y-1.5">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#090A0F] font-sans">
                      {personal.name || 'Alfin Sebastian'}
                    </h1>
                    <p className="text-sm font-semibold text-[#1F2937]">
                      {personal.title || 'AI-Native Full-Stack Developer'}
                      {personal.subtitle ? ` — ${personal.subtitle}` : ''}
                    </p>
                    <p className="text-xs text-[#374151]">
                      {[
                        personal.location
                          ? `${personal.location}${personal.pincode ? ` - ${personal.pincode}` : ''}`
                          : 'Kottayam, Kerala, India',
                        personal.phone,
                        personal.email,
                      ]
                        .filter(Boolean)
                        .join(' | ')}
                    </p>
                    <p className="text-xs text-[#1D4ED8] flex flex-wrap gap-x-3 gap-y-1">
                      {personal.github && (
                        <a href={personal.github} target="_blank" rel="noreferrer" className="hover:underline">
                          GitHub: {personal.github}
                        </a>
                      )}
                      {personal.linkedin && (
                        <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                          LinkedIn: {personal.linkedin}
                        </a>
                      )}
                      <a
                        href="https://alfin-sebastian.vercel.app"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        Portfolio: https://alfin-sebastian.vercel.app
                      </a>
                    </p>
                  </header>

                  {/* Professional Summary */}
                  {personal.bio && (
                    <section className="space-y-1.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-1 font-sans">
                        Professional Summary
                      </h2>
                      <p className="text-xs sm:text-[13px] text-[#1F2937]">{personal.bio}</p>
                    </section>
                  )}

                  {/* Technical Skills */}
                  {skillCategories.length > 0 && (
                    <section className="space-y-1.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-1 font-sans">
                        Technical Skills
                      </h2>
                      <div className="space-y-1 text-xs sm:text-[13px] text-[#1F2937]">
                        {skillCategories.map((cat) => (
                          <p key={cat.id}>
                            <strong className="text-[#090A0F]">{cat.name}:</strong>{' '}
                            {(cat.skills || []).map((s) => s.name).join(', ')}
                          </p>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Experience */}
                  {experience.length > 0 && (
                    <section className="space-y-2.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-1 font-sans">
                        Experience
                      </h2>
                      <div className="space-y-3">
                        {experience.map((exp, i) => (
                          <div key={i} className="resume-item space-y-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-sm font-bold text-[#090A0F] font-sans">
                                {exp.role} — {exp.company}
                              </h3>
                              <span className="text-xs text-[#4B5563]">
                                {exp.period}
                                {exp.status ? ` | ${exp.status}` : ''}
                              </span>
                            </div>
                            {exp.location && (
                              <p className="text-xs text-[#4B5563]">{exp.location}</p>
                            )}
                            {exp.description && (
                              <p className="text-xs sm:text-[13px] text-[#1F2937]">{exp.description}</p>
                            )}
                            {exp.technologies?.length > 0 && (
                              <p className="text-xs text-[#374151]">
                                <strong>Technologies:</strong> {exp.technologies.join(', ')}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Projects */}
                  {projects.length > 0 && (
                    <section className="space-y-3">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-1 font-sans">
                        Projects
                      </h2>
                      <div className="space-y-4">
                        {projects.map((proj) => (
                          <div key={proj.id} className="resume-item space-y-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-sm font-bold text-[#090A0F] font-sans">
                                {proj.title}
                              </h3>
                              <span className="text-xs text-[#4B5563]">
                                {proj.type || proj.category}
                              </span>
                            </div>
                            {proj.tagline && (
                              <p className="text-xs text-[#374151] italic">{proj.tagline}</p>
                            )}
                            {proj.technologies?.length > 0 && (
                              <p className="text-xs text-[#1F2937]">
                                <strong>Tech Stack:</strong> {proj.technologies.join(', ')}
                              </p>
                            )}
                            {proj.schemaTables?.length > 0 && (
                              <p className="text-xs text-[#374151]">
                                <strong>3NF Database Tables ({proj.schemaTables.length}):</strong>{' '}
                                {proj.schemaTables.join(', ')}
                              </p>
                            )}
                            <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-[13px] text-[#1F2937]">
                              {(proj.highlights || []).map((h, i) => (
                                <li key={i}>{h}</li>
                              ))}
                            </ul>
                            {(proj.github || proj.liveUrl) && (
                              <p className="text-xs text-[#1D4ED8] flex flex-wrap gap-x-4">
                                {proj.github && (
                                  <a
                                    href={proj.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:underline"
                                  >
                                    Repository: {proj.github}
                                  </a>
                                )}
                                {proj.liveUrl && (
                                  <a
                                    href={proj.liveUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:underline"
                                  >
                                    Live URL: {proj.liveUrl}
                                  </a>
                                )}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Education */}
                  {education.length > 0 && (
                    <section className="space-y-2.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-1 font-sans">
                        Education
                      </h2>
                      <div className="space-y-2.5">
                        {education.map((ed, i) => (
                          <div key={i} className="resume-item space-y-0.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-xs sm:text-[13px] font-bold text-[#090A0F] font-sans">
                                {ed.degree}
                              </h3>
                              <span className="text-xs text-[#4B5563]">
                                {ed.period} | {ed.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#374151]">
                              {ed.institution}
                              {ed.university ? ` (${ed.university})` : ''}
                              {ed.location ? ` — ${ed.location}` : ''}
                            </p>
                            {ed.coursework?.length > 0 && (
                              <p className="text-xs text-[#4B5563]">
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
                    <section className="space-y-2">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-1 font-sans">
                        Certifications
                      </h2>
                      <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] text-[#1F2937]">
                        {certifications.map((c) => (
                          <li key={c.id} className="resume-item">
                            <strong className="text-[#090A0F]">{c.title}</strong> — {c.issuer} (
                            {c.date}
                            {c.badge ? `, ${c.badge}` : ''})
                            {c.credentialUrl && (
                              <>
                                {' '}
                                |{' '}
                                <a
                                  href={c.credentialUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-[#1D4ED8] hover:underline break-all"
                                >
                                  {c.credentialUrl}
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
                    <section className="space-y-2">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-1 font-sans">
                        Hackathons &amp; Workshops
                      </h2>
                      <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] text-[#1F2937]">
                        {events.map((ev, i) => (
                          <li key={i} className="resume-item">
                            <strong className="text-[#090A0F]">{ev.title}</strong> (
                            {[ev.type, ev.tag].filter(Boolean).join(' | ')})
                            {ev.description ? `: ${ev.description}` : ''}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {/* Languages */}
                  {languages.length > 0 && (
                    <section className="space-y-1.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#090A0F] border-b border-[#CBD5E1] pb-1 font-sans">
                        Languages
                      </h2>
                      <p className="text-xs sm:text-[13px] text-[#1F2937]">
                        {languages
                          .map((l) => `${l.name} (${l.proficiency || l.level})`)
                          .join(' | ')}
                      </p>
                    </section>
                  )}
                </article>
              ) : (
                /* =============================================================
                   COMPACT 1-PAGE 2-COLUMN SHEET (Preserved Option)
                   ============================================================= */
                <div className="space-y-5 leading-snug">
                  {/* Header */}
                  <header className="resume-header pb-3.5 border-b-2 border-[#090A0F] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div className="space-y-1">
                      <h2 className="resume-name text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#090A0F] leading-none">
                        {personal.name || 'Alfin Sebastian'}
                      </h2>
                      <p className="resume-role text-xs sm:text-sm font-semibold text-[#4A600D]">
                        {personal.title || 'AI-Native Full-Stack Developer'} ·{' '}
                        {personal.subtitle || 'MERN Stack • PHP/MySQL'}
                      </p>
                      {personal.availability && (
                        <p className="resume-availability text-[11px] font-mono text-[#43454E]">
                          {personal.availability}
                        </p>
                      )}
                    </div>
                    <div className="resume-contact text-[11px] font-mono text-[#43454E] space-y-0.5 sm:text-right">
                      <div className="flex sm:justify-end items-center gap-1.5">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>
                          {personal.location || 'Kottayam, Kerala, India'}
                          {personal.pincode ? ` – ${personal.pincode}` : ''}
                        </span>
                      </div>
                      <div className="flex flex-wrap sm:justify-end items-center gap-x-3 gap-y-0.5">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3 h-3 shrink-0" />
                          <span>{personal.phone}</span>
                        </span>
                        <a
                          href={`mailto:${personal.email}`}
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <Mail className="w-3 h-3 shrink-0" />
                          <span>{personal.email}</span>
                        </a>
                      </div>
                      <div className="flex flex-wrap sm:justify-end items-center gap-x-3 gap-y-0.5 text-[#090A0F]">
                        {personal.github && (
                          <a
                            href={personal.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <Github className="w-3 h-3 shrink-0" />
                            <span>{formatShortUrl(personal.github)}</span>
                          </a>
                        )}
                        {personal.linkedin && (
                          <a
                            href={personal.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <Linkedin className="w-3 h-3 shrink-0" />
                            <span>{formatShortUrl(personal.linkedin)}</span>
                          </a>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Globe className="w-3 h-3 shrink-0" />
                          <span>alfin-sebastian.vercel.app</span>
                        </span>
                      </div>
                    </div>
                  </header>

                  {/* Profile Summary */}
                  <section className="resume-summary space-y-1">
                    <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D]">
                      Professional Summary
                    </h3>
                    <p className="text-xs text-[#43454E] leading-relaxed">{personal.bio}</p>
                  </section>

                  {/* Main Asymmetric 2-Column 1-Page CV Body */}
                  <div className="resume-columns grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                    <div className="md:col-span-7 space-y-4">
                      {experience.length > 0 && (
                        <section className="resume-section space-y-2">
                          <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                            Experience
                          </h3>
                          <div className="space-y-2">
                            {experience.map((exp, i) => (
                              <div key={i} className="space-y-0.5">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <span className="font-bold text-xs">
                                    {exp.role} — {exp.company}
                                  </span>
                                  <span className="text-[10px] font-mono text-[#6E707A]">
                                    {exp.period}
                                    {exp.status ? ` · ${exp.status}` : ''}
                                  </span>
                                </div>
                                {exp.location && (
                                  <div className="text-[10px] font-mono text-[#6E707A]">
                                    {exp.location}
                                  </div>
                                )}
                                {exp.description && (
                                  <p className="text-[11px] text-[#43454E]">{exp.description}</p>
                                )}
                                {exp.technologies?.length > 0 && (
                                  <div className="text-[10px] font-mono text-[#4A600D]">
                                    {exp.technologies.join(' · ')}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      <section className="resume-section space-y-2.5">
                        <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                          Key Web Applications ({projects.length})
                        </h3>
                        <div className="space-y-3">
                          {projects.map((proj) => (
                            <div key={proj.id} className="resume-item space-y-1">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <div className="font-display font-bold text-xs sm:text-sm text-[#090A0F]">
                                  {proj.title}
                                </div>
                                <div className="text-[10px] font-mono text-[#6E707A]">
                                  {proj.type || proj.category}
                                </div>
                              </div>
                              {proj.tagline && (
                                <p className="text-[11px] text-[#43454E] italic">{proj.tagline}</p>
                              )}
                              <div className="text-[10px] font-mono text-[#4A600D]">
                                Stack: {(proj.technologies || []).join(' · ')}
                              </div>
                              {proj.schemaTables?.length > 0 && (
                                <div className="text-[10px] font-mono text-[#43454E]">
                                  3NF Tables ({proj.schemaTables.length}):{' '}
                                  {proj.schemaTables.join(', ')}
                                </div>
                              )}
                              <ul className="list-disc pl-3.5 space-y-0.5 text-[11px] text-[#43454E]">
                                {(proj.highlights || []).map((h, i) => (
                                  <li key={i}>{h}</li>
                                ))}
                              </ul>
                              {(proj.github || proj.liveUrl) && (
                                <div className="flex flex-wrap gap-3 text-[10px] font-mono text-[#090A0F]">
                                  {proj.github && <span>Repo: {formatShortUrl(proj.github)}</span>}
                                  {proj.liveUrl && <span>Live: {formatShortUrl(proj.liveUrl)}</span>}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </section>

                      {events.length > 0 && (
                        <section className="resume-section space-y-1.5">
                          <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                            Hackathons &amp; Workshops
                          </h3>
                          <div className="space-y-1.5">
                            {events.map((ev, i) => (
                              <div key={i} className="text-[11px] space-y-0.5">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <span className="font-bold text-[#090A0F]">{ev.title}</span>
                                  <span className="text-[10px] font-mono text-[#6E707A]">
                                    {ev.type}
                                    {ev.tag ? ` · ${ev.tag}` : ''}
                                  </span>
                                </div>
                                {ev.description && (
                                  <p className="text-[#43454E]">{ev.description}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </section>
                      )}
                    </div>

                    <div className="md:col-span-5 space-y-3.5">
                      <section className="resume-section space-y-1.5">
                        <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                          Technical Stack
                        </h3>
                        <div className="space-y-1.5 text-[11px]">
                          {skillCategories.map((cat) => (
                            <div key={cat.id}>
                              <span className="font-bold text-[#090A0F]">{cat.name}: </span>
                              <span className="text-[#43454E]">
                                {(cat.skills || []).map((s) => s.name).join(', ')}
                              </span>
                            </div>
                          ))}
                        </div>
                      </section>

                      <section className="resume-section space-y-1.5">
                        <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                          Education
                        </h3>
                        <div className="space-y-2">
                          {education.map((ed, i) => (
                            <div key={i} className="text-[11px] space-y-0.5">
                              <div className="font-bold text-[#090A0F]">{ed.degree}</div>
                              <div className="text-[#43454E]">
                                {ed.institution}
                                {ed.university ? ` (${ed.university})` : ''}
                              </div>
                              <div className="text-[10px] font-mono text-[#6E707A]">
                                {ed.period} · {ed.status}
                                {ed.location ? ` · ${ed.location}` : ''}
                              </div>
                              {ed.coursework?.length > 0 && (
                                <div className="text-[10px] text-[#43454E]">
                                  Coursework: {ed.coursework.join(', ')}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </section>

                      <section className="resume-section space-y-1.5">
                        <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                          Verified Credentials ({certifications.length})
                        </h3>
                        <div className="space-y-1.5 text-[11px]">
                          {certifications.map((c) => (
                            <div key={c.id} className="flex items-start justify-between gap-1.5">
                              <div className="min-w-0">
                                <span className="font-bold text-[#090A0F] block leading-tight">
                                  {c.title}
                                </span>
                                <span className="text-[#6E707A] block text-[10px] font-mono">
                                  {c.issuer} · {c.date}
                                  {c.badge ? ` · ${c.badge}` : ''}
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

                      {languages.length > 0 && (
                        <section className="resume-section space-y-1">
                          <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                            Languages
                          </h3>
                          <div className="space-y-0.5 text-[11px] text-[#43454E]">
                            {languages.map((l, i) => (
                              <div key={i}>
                                <strong className="text-[#090A0F]">{l.name}:</strong>{' '}
                                {l.proficiency || l.level}
                                {l.badge ? ` (${l.badge})` : ''}
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      {interests.length > 0 && (
                        <section className="resume-section space-y-1">
                          <h3 className="resume-heading text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-0.5">
                            Interests &amp; Mindset
                          </h3>
                          <div className="space-y-0.5 text-[10.5px] text-[#43454E]">
                            {interests.map((item, i) => (
                              <div key={i}>
                                <strong className="text-[#090A0F]">{item.category}:</strong>{' '}
                                {item.description || item.vibe}
                              </div>
                            ))}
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
