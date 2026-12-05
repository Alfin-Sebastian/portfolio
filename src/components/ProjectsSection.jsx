import React, { useState, useMemo } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  CheckCircle2,
  X,
  ArrowRight,
  ArrowDown,
  Image as ImageIcon
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ProjectsSection({ projects = [] }) {
  const { isLight } = useTheme();
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Dynamically derive categories from active projects so empty filter tabs never appear
  const categories = useMemo(() => {
    const unique = Array.from(new Set((projects || []).map(p => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  const activeFilter = categories.includes(filter) ? filter : 'All';

  const filteredProjects = activeFilter === 'All'
    ? (projects || [])
    : (projects || []).filter(p => p.category === activeFilter);

  const getDeepDiveAnchor = (projectId) => {
    if (projectId === 'swiperide') return '#deep-dive';
    if (projectId === 'urbanserve') return '#urbanserve-deep-dive';
    return null;
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono border ${
            isLight
              ? 'bg-[#c4573a]/10 border-[#c4573a]/30 text-[#c4573a]'
              : 'bg-cyan-950/80 border-cyan-500/30 text-cyan-300'
          }`}>
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Project Index &amp; Technical Summaries</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-display font-extrabold tracking-tight ${isLight ? 'text-[#2c2a28]' : 'text-white'}`}>
            Selected{' '}
            <span className={`bg-gradient-to-r bg-clip-text text-transparent ${
              isLight ? 'from-[#c4573a] to-[#7b9e6b]' : 'from-cyan-400 via-sky-300 to-purple-400'
            }`}>
              Projects &amp; Systems
            </span>
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isLight ? 'text-stone-600' : 'text-slate-300'}`}>
            Quick-reference specification cards for full-stack applications built with MERN and PHP/MySQL. Open any project for complete deliverables, live links, or jump back up to its interactive simulator.
          </p>
        </div>

        {/* Filter Tabs (only shown when > 1 category exists) */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold shadow-lg shadow-cyan-500/20'
                    : isLight
                      ? 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'
                      : 'bg-dark-850/70 hover:bg-dark-800 text-slate-300 border border-white/5 hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="p-10 text-center rounded-3xl glass-panel border border-white/10 max-w-xl mx-auto space-y-2">
            <p className={`text-sm font-mono ${isLight ? 'text-stone-600' : 'text-slate-300'}`}>
              No projects match this category right now.
            </p>
            {activeFilter !== 'All' && (
              <button
                type="button"
                onClick={() => setFilter('All')}
                className="text-xs font-mono text-cyan-400 hover:underline"
              >
                Show all projects
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => {
              const deepDiveHref = getDeepDiveAnchor(project.id);
              const screenshots = Array.isArray(project.screenshots) ? project.screenshots.filter(Boolean) : [];
              return (
                <div
                  key={project.id}
                  className="group rounded-3xl glass-panel glass-panel-hover p-6 sm:p-8 border border-white/10 flex flex-col justify-between relative overflow-hidden transition-all"
                >
                  <div className="space-y-5">

                    {/* Top metadata */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-semibold uppercase">
                        {project.category}
                      </span>
                      <span className={`text-xs font-mono ${isLight ? 'text-stone-500' : 'text-slate-400'}`}>
                        {project.type}
                      </span>
                    </div>

                    {/* Project Title & Tagline */}
                    <div>
                      <h3 className={`text-xl sm:text-2xl font-bold transition-colors flex items-center gap-2 ${
                        isLight ? 'text-[#2c2a28] group-hover:text-[#c4573a]' : 'text-white group-hover:text-cyan-300'
                      }`}>
                        {project.title}
                      </h3>
                      <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${isLight ? 'text-stone-600' : 'text-slate-300'}`}>
                        {project.tagline}
                      </p>
                    </div>

                    {/* Metrics Snapshot (if available) */}
                    {project.metrics && (
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(project.metrics).slice(0, 4).map(([k, v]) => (
                          <div key={k} className={`px-3 py-2 rounded-xl border ${
                            isLight ? 'bg-stone-50 border-stone-200' : 'bg-dark-900/70 border-white/5'
                          }`}>
                            <div className={`text-[10px] font-mono uppercase ${isLight ? 'text-stone-500' : 'text-slate-400'}`}>
                              {k.replace(/([A-Z])/g, ' $1').trim()}
                            </div>
                            <div className={`text-xs font-semibold truncate ${isLight ? 'text-stone-800' : 'text-slate-200'}`}>
                              {v}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Highlights List */}
                    <div className="space-y-2 pt-1">
                      {(project.highlights || []).slice(0, 3).map((item, idx) => (
                        <div key={idx} className={`flex items-start gap-2.5 text-xs leading-snug ${isLight ? 'text-stone-600' : 'text-slate-300'}`}>
                          <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${isLight ? 'text-[#c4573a]' : 'text-cyan-400'}`} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {(project.technologies || []).map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
                            isLight
                              ? 'bg-stone-100 text-stone-700 border-stone-200'
                              : 'bg-dark-900/90 text-slate-300 border-white/5'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Action Buttons */}
                  <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className={`text-xs font-mono font-semibold flex items-center gap-1.5 group-hover:underline ${
                          isLight ? 'text-[#c4573a]' : 'text-cyan-400 hover:text-cyan-300'
                        }`}
                      >
                        <span>Full Specs{screenshots.length > 0 ? ` (${screenshots.length} shots)` : ''}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {deepDiveHref && (
                        <a
                          href={deepDiveHref}
                          className={`text-xs font-mono flex items-center gap-1 hover:underline ${
                            isLight ? 'text-[#7b9e6b]' : 'text-purple-300'
                          }`}
                        >
                          <span>Interactive Lab</span>
                          <ArrowDown className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-mono transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono transition-colors ${
                            isLight
                              ? 'bg-stone-100 hover:bg-stone-200 text-stone-800 border-stone-300'
                              : 'bg-dark-850 hover:bg-dark-800 text-slate-200 hover:text-cyan-300 border-white/10 hover:border-cyan-500/30'
                          }`}
                          title="GitHub Repository"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Modal for Deep Project Inspection */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className={`max-w-2xl w-full rounded-3xl border p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto relative shadow-2xl ${
            isLight ? 'bg-[#faf7f2] border-stone-300 text-stone-800' : 'bg-dark-900 border-white/20 text-slate-100'
          }`}>

            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className={`text-xs font-mono uppercase tracking-wider ${isLight ? 'text-[#c4573a]' : 'text-cyan-400'}`}>
                  {selectedProject.category} • {selectedProject.type}
                </span>
                <h3 className={`text-2xl font-bold mt-1 ${isLight ? 'text-[#2c2a28]' : 'text-white'}`}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className={`p-2 rounded-xl transition-colors ${
                  isLight ? 'bg-stone-200 text-stone-600 hover:text-stone-900' : 'bg-dark-800 text-slate-400 hover:text-white'
                }`}
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <p className={`text-sm leading-relaxed ${isLight ? 'text-stone-700' : 'text-slate-300'}`}>
              {selectedProject.tagline}
            </p>

            {/* Screenshots Gallery (when provided) */}
            {Array.isArray(selectedProject.screenshots) && selectedProject.screenshots.filter(Boolean).length > 0 && (
              <div className="space-y-2">
                <h4 className={`text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 ${isLight ? 'text-stone-500' : 'text-slate-400'}`}>
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Application Screenshots</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.screenshots.filter(Boolean).map((src, i) => (
                    <a key={i} href={src} target="_blank" rel="noreferrer" className="block rounded-xl overflow-hidden border border-white/10">
                      <img src={src} alt={`${selectedProject.title} screenshot ${i + 1}`} className="w-full h-36 object-cover hover:scale-105 transition-transform" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Full Key Architecture Points */}
            <div className="space-y-3">
              <h4 className={`text-xs font-mono uppercase tracking-wider ${isLight ? 'text-stone-500' : 'text-slate-400'}`}>
                Key Engineering Deliverables &amp; Architectural Feats:
              </h4>
              <div className="space-y-2">
                {(selectedProject.highlights || []).map((h, i) => (
                  <div key={i} className={`flex items-start gap-2.5 text-xs ${isLight ? 'text-stone-700' : 'text-slate-200'}`}>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h4 className={`text-xs font-mono uppercase tracking-wider mb-2 ${isLight ? 'text-stone-500' : 'text-slate-400'}`}>
                Technology Stack:
              </h4>
              <div className="flex flex-wrap gap-2">
                {(selectedProject.technologies || []).map((t) => (
                  <span
                    key={t}
                    className={`px-3 py-1 rounded-lg font-mono text-xs border ${
                      isLight
                        ? 'bg-stone-100 text-[#c4573a] border-stone-300'
                        : 'bg-dark-850 text-cyan-300 border-cyan-500/20'
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-semibold"
                  >
                    <Github className="w-4 h-4" />
                    <span>Open on GitHub</span>
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border ${
                      isLight ? 'bg-white border-stone-300 text-stone-800' : 'bg-dark-850 border-white/10 text-emerald-300'
                    }`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className={`px-4 py-2 rounded-xl text-xs font-mono ${
                  isLight ? 'bg-stone-200 text-stone-700 hover:bg-stone-300' : 'bg-dark-800 text-slate-300 hover:text-white'
                }`}
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
