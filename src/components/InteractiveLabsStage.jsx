import React from 'react';
import { Car, Briefcase, Sparkles } from 'lucide-react';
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
      label: '01 · SwipeRide Simulator',
      sub: 'MERN · Socket.io · SOS Audio',
      icon: Car,
      available: Boolean(swipeRideProject),
    },
    {
      id: 'urbanserve',
      label: '02 · UrbanServe 3NF Portal',
      sub: 'PHP · 11-Table MySQL · Roles',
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
        {/* Unified Studio Stage Switcher */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive Product Labs</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
                Try the{' '}
                <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
                  Live Architecture
                </span>
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Switch between flagship applications to test ride-matching flows, live SOS uploads, and relational role portals directly in the browser.
              </p>
            </div>

            {tabs.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-subtle border border-hairline self-start w-full sm:w-auto max-w-full">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = currentTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSelectLab?.(tab.id)}
                      className={`group flex-1 sm:flex-initial flex items-center gap-3 px-3.5 sm:px-4 py-2.5 rounded-xl text-left transition-all duration-200 min-w-0 ${
                        isActive
                          ? 'bg-surface text-ink shadow-md border border-cobalt-600/30 scale-[1.01]'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      <span
                        className={`p-2 rounded-lg transition-colors ${
                          isActive
                            ? 'bg-cobalt-600 text-white'
                            : 'bg-surface border border-hairline text-ink-muted group-hover:text-cobalt-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs font-display font-bold leading-tight">
                          {tab.label}
                        </div>
                        <div className="text-[10px] font-mono text-ink-muted mt-0.5">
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

        {/* Active Interactive Lab Stage */}
        <div key={currentTab} className="animate-fadeIn">
          {currentTab === 'swiperide' && swipeRideProject && (
            <SwipeRideDeepDive project={swipeRideProject} embedded />
          )}
          {currentTab === 'urbanserve' && urbanServeProject && (
            <UrbanServeSimulator project={urbanServeProject} embedded />
          )}
        </div>
      </div>
    </section>
  );
}
