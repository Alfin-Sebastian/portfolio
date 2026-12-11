import React from 'react';
import { Car, Briefcase, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from './MotionPrimitives';
import SwipeRideDeepDive from './SwipeRideDeepDive';
import UrbanServeSimulator from './UrbanServeSimulator';

export default function InteractiveLabsStage({
  activeLab = 'swiperide',
  onSelectLab,
  swipeRideProject,
  urbanServeProject,
}) {
  const tabs = [
    {
      id: 'swiperide',
      label: '01 · SwipeRide Showcase',
      sub: 'MERN · Socket.io · SOS Audio',
      icon: Car,
      available: Boolean(swipeRideProject),
    },
    {
      id: 'urbanserve',
      label: '02 · UrbanServe Portal',
      sub: 'PHP · 11-Table 3NF MySQL',
      icon: Briefcase,
      available: Boolean(urbanServeProject),
    },
  ].filter((t) => t.available);

  if (tabs.length === 0) return null;

  const currentTab = tabs.some((t) => t.id === activeLab) ? activeLab : tabs[0].id;

  return (
    <section id="deep-dive" className="py-20 relative border-t border-hairline">
      <span id="urbanserve-deep-dive" className="absolute -top-24" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-accent font-semibold">
                <Layers className="w-3.5 h-3.5" />
                <span>Interactive Product Showcases</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
                Experience the{' '}
                <span className="text-accent">Live Prototypes</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Step through the full ride lifecycle in SwipeRide or switch between Customer, Provider, and Admin dashboards in UrbanServe.
              </p>
            </div>

            {tabs.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-surface border border-hairline self-start w-full sm:w-auto max-w-full">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = currentTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSelectLab?.(tab.id)}
                      className={`relative group flex-1 sm:flex-initial flex items-center gap-3 px-4 py-2.5 rounded-xl text-left transition-colors min-w-0 ${
                        isActive ? 'text-accent-ink' : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="lab-tab-bg"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-accent"
                        />
                      )}
                      <span
                        className={`relative z-10 p-2 rounded-lg transition-colors ${
                          isActive
                            ? 'bg-canvas/20 text-accent-ink'
                            : 'bg-subtle border border-hairline text-ink-muted group-hover:text-accent'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="relative z-10">
                        <div className="text-xs font-display font-bold leading-tight">
                          {tab.label}
                        </div>
                        <div
                          className={`text-[10px] font-mono mt-0.5 ${
                            isActive ? 'text-accent-ink/80' : 'text-ink-muted'
                          }`}
                        >
                          {tab.sub}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentTab === 'swiperide' && swipeRideProject && (
              <SwipeRideDeepDive project={swipeRideProject} embedded />
            )}
            {currentTab === 'urbanserve' && urbanServeProject && (
              <UrbanServeSimulator project={urbanServeProject} embedded />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
