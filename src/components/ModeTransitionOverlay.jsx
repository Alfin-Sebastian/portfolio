import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clapperboard, Zap } from 'lucide-react';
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
          className="fixed inset-0 z-[100] bg-[#090A0F] text-[#F5F5EC] flex items-center justify-center pointer-events-auto"
          aria-live="polite"
        >
          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="text-center space-y-3 px-6"
          >
            <div className="w-11 h-11 rounded-full bg-[#C9F31D] text-[#090A0F] flex items-center justify-center mx-auto">
              {transitionState.targetMode === 'interactive' ? (
                <Clapperboard className="w-5 h-5" />
              ) : (
                <Zap className="w-5 h-5" />
              )}
            </div>
            <div className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
              {transitionState.targetMode === 'interactive' ? (
                <>
                  The Exhibition{' '}
                  <span className="font-serif italic font-semibold text-[#C9F31D]">
                    Director’s Cut
                  </span>
                </>
              ) : (
                'Returning to Simple Mode'
              )}
            </div>
            <div className="text-xs font-mono text-[#A1A1AA]">
              {transitionState.targetMode === 'interactive'
                ? 'Scroll-Driven Portfolio · Six Art-Directed Acts'
                : 'Concise Recruiter Monograph & Printable CV'}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
