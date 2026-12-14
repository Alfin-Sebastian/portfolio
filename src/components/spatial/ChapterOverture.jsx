import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, FileText } from 'lucide-react';
import { useExperienceMode } from '../../context/ExperienceModeContext';

gsap.registerPlugin(ScrollTrigger);

export default function ChapterOverture({ personal = {}, onAdvance }) {
  const { setResumeOpen } = useExperienceMode();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const wordFirstRef = useRef(null);
  const wordSecondRef = useRef(null);
  const statementRef = useRef(null);
  const portalHintRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !stageRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=90%',
          pin: stageRef.current,
          scrub: 0.75,
          anticipatePin: 1,
        },
      });

      tl.to(
        wordFirstRef.current,
        {
          xPercent: -14,
          rotateY: -8,
          scale: 1.08,
          opacity: 0,
          ease: 'power2.in',
          duration: 0.45,
        },
        0
      )
        .to(
          wordSecondRef.current,
          {
            xPercent: 14,
            rotateY: 8,
            scale: 1.1,
            opacity: 0,
            ease: 'power2.in',
            duration: 0.45,
          },
          0
        )
        .to(
          statementRef.current,
          {
            y: -22,
            opacity: 0,
            ease: 'power1.in',
            duration: 0.4,
          },
          0
        )
        .fromTo(
          portalHintRef.current,
          { opacity: 0, scale: 0.86, y: 24 },
          { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.42 },
          0.48
        );
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.to([wordFirstRef.current, wordSecondRef.current], {
        y: -28,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="act-overture"
      data-act="overture"
      ref={sectionRef}
      className="relative z-10 min-h-[100dvh] lg:min-h-[175vh] scroll-mt-12 text-[#F5F5EC] overflow-x-clip"
    >
      <div
        ref={stageRef}
        className="relative min-h-[100dvh] overflow-hidden flex flex-col justify-between pt-16 sm:pt-20 pb-8 sm:pb-12 px-5 sm:px-10 lg:pl-14 lg:pr-20"
        style={{ perspective: '1200px' }}
      >
        {/* Clean obsidian legibility mask keeping gyroscope gleaming on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 72% at 24% 48%, rgba(7, 8, 13, 0.9) 0%, rgba(7, 8, 13, 0.48) 68%, transparent 100%)',
          }}
        />

        {/* Quiet Top Folio Line */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 text-xs font-mono">
          <span className="text-white/75">
            Spatial Portfolio · {personal.location || 'Kottayam, Kerala'}
          </span>
          <span className="text-[#C9F31D]">
            {personal.availability || 'Available for Full-Stack Developer Roles'}
          </span>
        </div>

        {/* Center Monumental Perspective Typography */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-8 sm:py-12">
          <div className="space-y-3 sm:space-y-5">
            <div className="text-xs font-mono text-[#C9F31D] tracking-wide">
              01 · Overture
            </div>

            <h1 className="leading-[0.84] tracking-[-0.035em] select-none">
              <span
                ref={wordFirstRef}
                className="block font-display font-extrabold text-[#F5F5EC] text-[clamp(3.6rem,10.5vw,9.2rem)] will-change-transform"
              >
                Alfin
              </span>
              <span
                ref={wordSecondRef}
                className="block font-serif italic font-semibold text-[#C9F31D] text-[clamp(4.0rem,11.4vw,9.8rem)] sm:pl-14 lg:pl-24 -mt-1 sm:-mt-4 will-change-transform"
              >
                Sebastian
              </span>
            </h1>

            <div
              ref={statementRef}
              className="max-w-2xl pt-3 sm:pt-5 space-y-2 will-change-transform"
            >
              <p className="font-display font-bold text-xl sm:text-3xl text-[#F5F5EC]/95 tracking-tight leading-snug">
                {personal.title || 'AI-Native Full-Stack Developer'}
              </p>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                {personal.bio ||
                  'BCA graduate (2026) crafting practical, cleanly architected web applications across React, Node.js, Express, MongoDB, PHP, and MySQL.'}
              </p>
            </div>
          </div>

          {/* Portal Hint revealed cleanly AFTER title words fade out */}
          <div
            ref={portalHintRef}
            aria-hidden="true"
            className="hidden lg:flex pointer-events-none opacity-0 absolute inset-0 items-center justify-center"
          >
            <div className="text-center space-y-2 px-8 py-5 bg-[#07080D]/80 border border-white/15">
              <div className="text-xs font-mono text-[#C9F31D] tracking-widest uppercase">
                Entering Night Corridor
              </div>
              <div className="font-display font-extrabold text-5xl tracking-tight text-[#F5F5EC]">
                02 · SwipeRide
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Open Editorial Actions */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto border-t border-white/15 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs font-mono text-white/65">
            Scroll to fly through the 3D corridor · Keys 1–6 jump stages
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-mono text-white/85 hover:text-[#C9F31D] underline underline-offset-4 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume Sheet</span>
            </button>

            <button
              type="button"
              onClick={onAdvance}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9F31D] hover:bg-[#d8fa4d] text-[#090A0F] text-xs font-bold transition-colors"
            >
              <span>Enter SwipeRide</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
