import React, { useEffect } from 'react';
import { X, Printer, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, FileText } from 'lucide-react';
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

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    document.body.classList.add('printing-resume');
    const cleanup = () => {
      document.body.classList.remove('printing-resume');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1200);
  };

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
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto"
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
                    Curriculum Vitae · Recruiter Sheet
                  </div>
                  <div className="text-[11px] font-mono text-[#6E707A]">
                    Live from portfolio records · Print or save as PDF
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
                  <span>Print / Save PDF</span>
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
            <div className="p-6 sm:p-10 overflow-y-auto space-y-7 text-[#090A0F] leading-relaxed">
              {/* Header */}
              <header className="pb-5 border-b-2 border-[#090A0F] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#090A0F]">
                    {personal.name || 'Alfin Sebastian'}
                  </h2>
                  <p className="text-sm sm:text-base font-semibold text-[#4A600D] mt-1">
                    {personal.title || 'AI-Native Full-Stack Developer'} · {personal.subtitle || 'MERN Stack • PHP/MySQL'}
                  </p>
                </div>
                <div className="text-xs font-mono text-[#43454E] space-y-1 sm:text-right">
                  <div className="flex sm:justify-end items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{personal.location || 'Kottayam, Kerala, India'}</span>
                  </div>
                  <div className="flex sm:justify-end items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <a href={`mailto:${personal.email}`} className="hover:underline">
                      {personal.email}
                    </a>
                  </div>
                  <div className="flex sm:justify-end items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>{personal.phone}</span>
                  </div>
                  <div className="flex sm:justify-end items-center gap-3 pt-0.5 text-[#090A0F]">
                    {personal.github && (
                      <a href={personal.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                        <Github className="w-3 h-3" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {personal.linkedin && (
                      <a href={personal.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                        <Linkedin className="w-3 h-3" />
                        <span>LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>
              </header>

              {/* Profile Summary */}
              <section className="space-y-1.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A600D]">
                  Professional Summary
                </h3>
                <p className="text-xs sm:text-sm text-[#43454E]">
                  {personal.bio}
                </p>
              </section>

              {/* Conditional Experience (only if added in CMS) */}
              {experience.length > 0 && (
                <section className="space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-1">
                    Experience
                  </h3>
                  <div className="space-y-3">
                    {experience.map((exp, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-bold text-sm">{exp.role} — {exp.company}</span>
                          <span className="text-xs font-mono text-[#6E707A]">{exp.period}</span>
                        </div>
                        {exp.description && (
                          <p className="text-xs text-[#43454E]">{exp.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Projects */}
              <section className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-1">
                  Key Web Applications
                </h3>
                <div className="space-y-4">
                  {projects.map((proj) => (
                    <div key={proj.id} className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="font-display font-bold text-sm sm:text-base">
                          {proj.title}
                        </div>
                        <div className="text-xs font-mono text-[#6E707A]">
                          {proj.type || proj.category}
                        </div>
                      </div>
                      <div className="text-[11px] font-mono text-[#4A600D]">
                        {(proj.technologies || []).join(' · ')}
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-[#43454E]">
                        {(proj.highlights || []).slice(0, 4).map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-1">
                  Technical Stack
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                  {skillCategories.map((cat) => (
                    <div key={cat.id} className="flex flex-col">
                      <span className="font-bold text-[#090A0F]">{cat.name}</span>
                      <span className="text-[#43454E]">
                        {(cat.skills || []).map((s) => s.name).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education & Hackathons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <section className="space-y-2.5">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-1">
                    Education
                  </h3>
                  <div className="space-y-2.5">
                    {education.map((ed, i) => (
                      <div key={i} className="text-xs space-y-0.5">
                        <div className="font-bold text-[#090A0F]">{ed.degree}</div>
                        <div className="text-[#43454E]">{ed.institution}</div>
                        <div className="text-[11px] font-mono text-[#6E707A]">
                          {ed.period} · {ed.status}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-2.5">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-1">
                    Hackathons &amp; Languages
                  </h3>
                  <div className="space-y-2 text-xs">
                    {events.map((ev, i) => (
                      <div key={i}>
                        <span className="font-bold text-[#090A0F]">{ev.title}</span>{' '}
                        <span className="text-[#6E707A]">({ev.type})</span>
                      </div>
                    ))}
                    <div className="pt-1 border-t border-[#EAEAE0]">
                      {languages.map((l, i) => (
                        <div key={i} className="text-[#43454E]">
                          <strong className="text-[#090A0F]">{l.name}:</strong> {l.proficiency || l.level}
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>

              {/* Verified Credentials */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A600D] border-b border-[#D8D8CC] pb-1">
                  Verified Credentials ({certifications.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {certifications.map((c) => (
                    <div key={c.id} className="flex items-start justify-between gap-2 py-1">
                      <div>
                        <span className="font-bold text-[#090A0F]">{c.title}</span>
                        <span className="text-[#6E707A] block text-[11px]">
                          {c.issuer} · {c.date}
                        </span>
                      </div>
                      {c.credentialUrl && (
                        <a
                          href={c.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="no-print text-[#4A600D] hover:underline shrink-0 inline-flex items-center gap-0.5 text-[11px] font-mono"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
