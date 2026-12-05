import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { toggleTheme, isLight } = useTheme();
  const [pulling, setPulling] = useState(false);

  const handlePull = () => {
    // Switch theme immediately with zero delay; animate the pull bounce alongside
    toggleTheme();
    setPulling(true);
    setTimeout(() => {
      setPulling(false);
    }, 180);
  };

  return (
    <div
      className="fixed right-2 top-16 sm:right-6 sm:top-24 z-40 flex flex-col items-center select-none pointer-events-none scale-75 sm:scale-100 origin-top-right"
      style={{ userSelect: 'none' }}
    >
      <button
        type="button"
        onClick={handlePull}
        aria-label={isLight ? 'Pull cord to switch to Dark Mode' : 'Pull cord to switch to Light Mode'}
        aria-pressed={!isLight}
        title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        className="pointer-events-auto flex flex-col items-center rounded-2xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4573a]"
      >
        {/* Bulb */}
        <span
          className={`relative block transition-transform duration-150 ${pulling ? 'scale-90' : 'hover:scale-110'}`}
          style={{
            filter: isLight
              ? 'drop-shadow(0 0 10px rgba(251,191,36,0.55))'
              : 'drop-shadow(0 0 6px rgba(100,116,139,0.35))'
          }}
        >
          <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="12" y="34" width="12" height="4" rx="1" fill={isLight ? '#d97706' : '#475569'} />
            <rect x="13" y="38" width="10" height="3" rx="1" fill={isLight ? '#b45309' : '#334155'} />
            <rect x="14" y="41" width="8" height="2" rx="1" fill={isLight ? '#92400e' : '#1e293b'} />

            <ellipse
              cx="18"
              cy="20"
              rx="12"
              ry="14"
              fill={isLight ? '#fef3c7' : '#1e293b'}
              stroke={isLight ? '#f59e0b' : '#475569'}
              strokeWidth="1.5"
            />

            {isLight && <ellipse cx="18" cy="20" rx="8" ry="10" fill="rgba(251,191,36,0.3)" />}

            <path
              d="M14 22 Q16 18 18 22 Q20 26 22 22"
              stroke={isLight ? '#f59e0b' : '#475569'}
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />

            <ellipse
              cx="13"
              cy="15"
              rx="2.5"
              ry="3.5"
              fill={isLight ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.08)'}
              transform="rotate(-20 13 15)"
            />
          </svg>
        </span>

        {/* Pull String */}
        <span className={`block transition-transform duration-150 ${pulling ? 'translate-y-2.5' : 'hover:translate-y-1'}`}>
          <span
            className="block mx-auto"
            style={{
              width: '2px',
              height: pulling ? '50px' : '44px',
              background: isLight
                ? 'repeating-linear-gradient(180deg, #d97706 0px, #d97706 4px, #fbbf24 4px, #fbbf24 8px)'
                : 'repeating-linear-gradient(180deg, #475569 0px, #475569 4px, #64748b 4px, #64748b 8px)',
              borderRadius: '2px',
              transition: 'height 0.15s ease',
            }}
          />
          <span
            className="block mx-auto"
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: isLight ? '#d97706' : '#475569',
              boxShadow: isLight ? '0 0 6px rgba(217,119,6,0.6)' : 'none',
            }}
          />
        </span>

        {/* Label */}
        <span
          className="mt-3 block text-[9px] font-mono tracking-widest rotate-90 origin-center whitespace-nowrap"
          style={{ color: isLight ? '#92400e' : '#64748b' }}
        >
          {isLight ? 'DARK →' : '← LIGHT'}
        </span>
      </button>
    </div>
  );
}
