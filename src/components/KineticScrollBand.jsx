import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export default function KineticScrollBand() {
  const bandRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  const leftRowX = useTransform(scrollYProgress, [0, 1], [60, prefersReduced ? 60 : -160]);
  const rightRowX = useTransform(scrollYProgress, [0, 1], [-140, prefersReduced ? -140 : 80]);
  const dialRotate = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 180]);
  const bandScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);

  return (
    <section
      ref={bandRef}
      aria-label="Interactive design statement"
      className="py-12 sm:py-16 overflow-hidden border-y border-hairline bg-[#090A0F] text-[#F5F5EC] relative"
    >
      <motion.div
        style={{ scale: bandScale }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex flex-col gap-5"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C9F31D]">
            Interactive Craft · Motion &amp; Structure
          </span>

          {/* Scroll-synced rotating precision dial */}
          <motion.div style={{ rotate: dialRotate }} className="shrink-0" aria-hidden="true">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
              <circle cx="21" cy="21" r="19" stroke="#222531" strokeWidth="1.2" />
              <circle cx="21" cy="21" r="13" stroke="#C9F31D" strokeOpacity="0.65" strokeDasharray="4 4" strokeWidth="1.2" />
              <line x1="21" y1="2" x2="21" y2="10" stroke="#C9F31D" strokeWidth="1.8" />
              <line x1="21" y1="32" x2="21" y2="40" stroke="#C9F31D" strokeWidth="1.8" />
              <line x1="2" y1="21" x2="10" y2="21" stroke="#F5F5EC" strokeOpacity="0.5" strokeWidth="1.4" />
              <line x1="32" y1="21" x2="40" y2="21" stroke="#F5F5EC" strokeOpacity="0.5" strokeWidth="1.4" />
              <circle cx="21" cy="21" r="3" fill="#C9F31D" />
            </svg>
          </motion.div>
        </div>

        {/* Opposing Scroll-Scrubbed Typographic Tracks */}
        <div className="space-y-2 select-none">
          <motion.div style={{ x: leftRowX }} className="whitespace-nowrap">
            <span className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#F5F5EC]">
              DESIGNED TO BE EXPLORED <span className="text-[#C9F31D]">·</span> NOT JUST READ{' '}
              <span className="text-[#C9F31D]">·</span> INTERACTIVE INTERFACES{' '}
              <span className="text-[#C9F31D]">·</span> REAL WORKFLOWS
            </span>
          </motion.div>

          <motion.div style={{ x: rightRowX }} className="whitespace-nowrap">
            <span className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#A1A1AA]/75">
              SWIPERIDE LIVE MATCHING <span className="text-[#C9F31D]">/</span> URBANSERVE PORTALS{' '}
              <span className="text-[#C9F31D]">/</span> CLAUDE CODE WORKFLOWS
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
