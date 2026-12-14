import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Zap } from 'lucide-react';
import { useExperienceMode } from '../context/ExperienceModeContext';

export default function ModeTransitionOverlay() {
  const { transitionState } = useExperienceMode();

  return (
    <AnimatePresence>
      {transitionState.active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-[#07080D] text-[#F5F5EC] flex items-center justify-center pointer-events-auto overflow-hidden"
          aria-live="polite"
        >
          {/* Ambient radial glow + aperture frame */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 48%, rgba(201, 243, 29, 0.16), transparent 55%)',
            }}
          />
          <motion.div
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1.05, opacity: 0.35 }}
            exit={{ scale: 1.2, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-72 h-72 rounded-full border border-[#C9F31D]/30 pointer-events-none"
          />
          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 text-center space-y-3 px-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#C9F31D] text-[#07080D] flex items-center justify-center mx-auto shadow-[0_0_32px_rgba(201,243,29,0.45)]">
              {transitionState.targetMode === 'interactive' ? (
                <Compass className="w-6 h-6" />
              ) : (
                <Zap className="w-6 h-6" />
              )}
            </div>
            <div className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
              {transitionState.targetMode === 'interactive' ? (
                <>
                  Entering{' '}
                  <span className="font-serif italic font-semibold text-[#C9F31D]">
                    Spatial Exhibition
                  </span>
                </>
              ) : (
                'Returning to Simple Mode'
              )}
            </div>
            <div className="text-xs font-mono text-[#A1A1AA]">
              {transitionState.targetMode === 'interactive'
                ? '3D Spatial Studio · Interactive Labs · ⌘K Finder'
                : 'Concise Recruiter Layout & 1-Page CV'}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
