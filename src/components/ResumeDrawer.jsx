import React, { useEffect } from 'react';
import { X, Printer, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, FileText, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ResumeDrawer({ isOpen, onClose, data }) {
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
    window.requestAnimationFrame(() => {
      window.print();
    });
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
          aria-label="Printable Recruiter Resume"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto resume-backdrop"
        >
          <motion.div
            id="printable-resume-sheet"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-white text-[#090A0F] rounded-2xl border border-[#D8D8CC] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Top Toolbar (Hidden on Print) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 bg-[#F5F5EC] border-b border-[#D8D8CC] shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-lg bg-[#090A0F] text-[#C9F31D]">
                  <FileText className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-sm font-display font-extrabold text-[#090A0F]">
                    Curriculum Vitae · 1-Page Complete Sheet
                  </div>
                  <div className="text-[11px] font-mono text-[#6E707A]">
                    Includes every section live from portfolio records · Prints strictly on 1 A4 page
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C9F31D] hover:bg-[#d6f849] text-[#090A0F] border border-[#090A0F]/20 text-xs font-bold transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save 1-Page PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white hover:bg-[#EAEAE0] border border-[#D8D8CC] text-[#090A0F] transition-colors"
                  aria-label="Close resume"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Printable Resume Document */}
            <div className="resume-sheet-scroll p-6 sm:p-8 overflow-y-auto space-y-5 text-[#090A0F] leading-snug">
              {/* Header */}
              <header className="resume-header pb-3.5 border-b-2 border-[#090A0F] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="resume-name text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#090A0F] leading-none">
                    {personal.name || 'Alfin Sebastian'}
                  </h2>
                  <p className="resume-role text-xs sm:text-sm font-semibold text-[#4A600D]">
                    {personal.title || 'AI-Native Full-Stack Developer'} · {personal.subtitle || 'MERN Stack • PHP/MySQL'}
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
                    <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-1 hover:underline">
                      <Mail className="w-3 h-3 shrink-0" />
                      <span>{personal.email}</span>
                    </a>
                  </div>
                  <div className="flex flex-wrap sm:justify-end items-center gap-x-3 gap-y-0.5 text-[#090A0F]">
                    {personal.github && (
                      <a href={personal.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                        <Github className="w-3 h-3 shrink-0" />
                        <span>{formatShortUrl(personal.github)}</span>
                      </a>
                    )}
                    {personal.linkedin && (
                      <a href={personal.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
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
                <p className="text-xs text-[#43454E] leading-relaxed">
                  {personal.bio}
                </p>
              </section>

              {/* Main Asymmetric 2-Column 1-Page CV Body */}
              <div className="resume-columns grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                {/* Left Column (~62%): Experience, Full Projects, Hackathons & Workshops */}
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
                              <span className="font-bold text-xs">{exp.role} — {exp.company}</span>
                              <span className="text-[10px] font-mono text-[#6E707A]">
                                {exp.period}{exp.status ? ` · ${exp.status}` : ''}
                              </span>
                            </div>
                            {exp.location && (
                              <div className="text-[10px] font-mono text-[#6E707A]">{exp.location}</div>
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

                  {/* Full Projects with EVERY highlight, tagline, schema, and links */}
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
                            <p className="text-[11px] text-[#43454E] italic">
                              {proj.tagline}
                            </p>
                          )}
                          <div className="text-[10px] font-mono text-[#4A600D]">
                            Stack: {(proj.technologies || []).join(' · ')}
                          </div>
                          {proj.schemaTables?.length > 0 && (
                            <div className="text-[10px] font-mono text-[#43454E]">
                              3NF Tables ({proj.schemaTables.length}): {proj.schemaTables.join(', ')}
                            </div>
                          )}
                          <ul className="list-disc pl-3.5 space-y-0.5 text-[11px] text-[#43454E]">
                            {(proj.highlights || []).map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                          {(proj.github || proj.liveUrl) && (
                            <div className="flex flex-wrap gap-3 text-[10px] font-mono text-[#090A0F]">
                              {proj.github && (
                                <span>Repo: {formatShortUrl(proj.github)}</span>
                              )}
                              {proj.liveUrl && (
                                <span>Live: {formatShortUrl(proj.liveUrl)}</span>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Hackathons & Workshops */}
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
                                {ev.type}{ev.tag ? ` · ${ev.tag}` : ''}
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

                {/* Right Column (~38%): Technical Stack, Education, Certifications, Languages, Interests */}
                <div className="md:col-span-5 space-y-3.5">
                  {/* Technical Stack */}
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

                  {/* Education (All entries + University + Coursework) */}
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
                            {ed.period} · {ed.status}{ed.location ? ` · ${ed.location}` : ''}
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

                  {/* Verified Credentials */}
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
                              {c.issuer} · {c.date}{c.badge ? ` · ${c.badge}` : ''}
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

                  {/* Languages */}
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

                  {/* Personal Interests & Mindset */}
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
