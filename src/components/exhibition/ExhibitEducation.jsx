import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, GraduationCap, MapPin } from 'lucide-react';
import educationImg from '../../assets/images/education_academic_study_1797580401286.jpg';

const COURSE_TO_SYSTEM = {
  'Web Technologies': {
    target: 'SwipeRide & UrbanServe Interfaces',
    detail:
      'Directly powered building responsive React 18 views, PHP 8 portals, Leaflet.js maps, and semantic HTML5/Tailwind CSS interfaces.',
  },
  'Database Management': {
    target: 'UrbanServe 11-Table 3NF MySQL & MongoDB',
    detail:
      'Applied in modeling foreign-key normalized MySQL tables, prepared queries, and Mongoose ObjectId ride/conversation references.',
  },
  'Data Structures': {
    target: 'Driver Ranking & State Filtering',
    detail:
      'Supports exclusion lists, multi-criteria filtering, client state lookups, and structured UI data transformations.',
  },
  'Programming in Java/C++': {
    target: 'OOP Modeling & Control Discipline',
    detail:
      'Reinforced typed data contracts, clean class/function separation, and modular architecture across JS and PHP backends.',
  },
  'Software Engineering Fundamentals': {
    target: 'Role Separation & Incremental Verification',
    detail:
      'Guided separating Passenger/Driver/Admin portals, feature-branch Git workflows, and milestone testing.',
  },
  'Computer Science Fundamentals': {
    target: 'Algorithmic Foundations',
    detail:
      'Gave an early grounding in logic gates, control structures, and systematic debugging.',
  },
};

export default function ExhibitEducation({ education = [], focusTarget }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    if (focusTarget?.kind === 'edu' && typeof focusTarget.id === 'number') {
      setActiveIdx(Math.min(Math.max(focusTarget.id, 0), Math.max(0, education.length - 1)));
    }
  }, [focusTarget, education.length]);

  const activeEdu = education[activeIdx] || education[0] || null;
  const courses = Array.isArray(activeEdu?.coursework) ? activeEdu.coursework : [];
  const activeCourseName =
    selectedCourse && courses.includes(selectedCourse) ? selectedCourse : courses[0] || null;
  const courseLink = COURSE_TO_SYSTEM[activeCourseName] || {
    target: 'Core Academic & Problem-Solving Base',
    detail:
      'Strengthened analytical reasoning, mathematical structure, and clear written documentation across study.',
  };

  return (
    <section aria-label="Education Skyline Exhibit" className="space-y-8 font-sans">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.1] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-mono font-bold text-[#F59E0B]">
            Chapter 07 · Academic Elevation & Signal Bridge
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F5F5EC]">
            Education
          </h1>
          <p className="text-xs sm:text-sm text-[#B2B7C6]">
            Climb the stepped academic skyline from Changanacherry secondary study to BCA Graduation (2026), and trace each subject directly to the shipped project architecture it powers.
          </p>
        </div>
        <span className="text-xs font-mono text-[#C9F31D] tabular-nums">BCA · Graduated 2026</span>
      </div>

      {/* Stepped Elevation Skyline Stage */}
      <div className="relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#0B0D13] p-6 sm:p-8">
        <img
          src={educationImg}
          alt="Obsidian academic monolith skyline"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/82 to-[#F59E0B]/10"
        />

        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-[#9EA3B3]">
            <span className="inline-flex items-center gap-1.5 text-[#F59E0B] font-bold">
              <GraduationCap className="w-4 h-4" /> Select Any Tier to Illuminate
            </span>
            <span className="tabular-nums">2020 – 2026 Formal CS Path</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end pt-2">
            {[...education].reverse().map((edu, revIdx) => {
              const originalIdx = education.length - 1 - revIdx;
              const selected = originalIdx === activeIdx;
              const heights = ['md:min-h-[140px]', 'md:min-h-[185px]', 'md:min-h-[230px]'];
              return (
                <motion.button
                  key={edu.degree || originalIdx}
                  type="button"
                  whileHover={{ y: -4 }}
                  onClick={() => {
                    setActiveIdx(originalIdx);
                    setSelectedCourse(null);
                  }}
                  className={`text-left rounded-2xl p-5 border flex flex-col justify-between transition-all ${
                    heights[revIdx] || 'md:min-h-[160px]'
                  } ${
                    selected
                      ? 'bg-[#F59E0B]/20 border-[#F59E0B]'
                      : 'bg-[#07080D]/88 border-white/[0.1] hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                    <span className={selected ? 'text-[#F59E0B] font-bold' : 'text-[#C9F31D]'}>
                      {edu.period}
                    </span>
                    <span className="text-[#9EA3B3]">{edu.status || 'Completed'}</span>
                  </div>

                  <div className="space-y-1 pt-4">
                    <h2 className="text-lg font-display font-extrabold text-[#F5F5EC] leading-snug">
                      {edu.degree}
                    </h2>
                    <div className="text-xs text-[#B2B7C6]">{edu.institution}</div>
                    {edu.location && (
                      <div className="text-xs font-mono text-[#8E94A6] inline-flex items-center gap-1 pt-1">
                        <MapPin className="w-3 h-3 text-[#C9F31D]" /> {edu.location}
                      </div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hairline Coursework-to-System Signal Bridge */}
      {activeEdu && (
        <div className="pt-2 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#C9F31D] font-bold">
              <BookOpen className="w-4 h-4" /> Coursework-to-System Signal Bridge ·{' '}
              {activeEdu.university || activeEdu.institution}
            </span>
            <span className="text-[#8E94A6]">Click any subject to trace shipped architecture</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 flex flex-wrap gap-2">
              {courses.map((course) => {
                const active = course === activeCourseName;
                return (
                  <button
                    key={course}
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold'
                        : 'border-white/[0.1] text-[#D1D5E2] hover:border-white/30'
                    }`}
                  >
                    {course}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-2 hidden lg:flex flex-col items-center justify-center">
              <svg viewBox="0 0 120 40" className="w-full h-10">
                <line x1="8" y1="20" x2="112" y2="20" stroke="rgba(245,158,11,0.35)" strokeWidth="2" />
                <motion.path
                  key={activeCourseName}
                  d="M 8 20 L 112 20"
                  stroke="#C9F31D"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45 }}
                />
                <circle r="4" fill="#F59E0B">
                  <animateMotion dur="1.6s" repeatCount="indefinite" path="M 8 20 L 112 20" />
                </circle>
              </svg>
            </div>

            <motion.div
              key={activeCourseName}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:col-span-5 rounded-2xl bg-[#0B0E15] border border-[#F59E0B]/35 p-5 space-y-2"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#F59E0B] font-bold">
                <span>{activeCourseName}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C9F31D]" />
                <span className="text-[#C9F31D]">{courseLink.target}</span>
              </div>
              <p className="text-sm text-[#D1D5E2] leading-relaxed">{courseLink.detail}</p>
            </motion.div>
          </div>
        </div>
      )}
    </section>
  );
}
