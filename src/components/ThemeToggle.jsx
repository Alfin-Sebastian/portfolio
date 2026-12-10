import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { toggleTheme, isLight } = useTheme();
  const [pulling, setPulling] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePull = () => {
    toggleTheme();
    setPulling(true);
    setTimeout(() => setPulling(false), 180);
  };

  return (
    <div
      className={`fixed right-2 xl:right-4 top-16 z-30 hidden lg:flex flex-col items-center select-none pointer-events-none transition-all duration-300 ${
        scrolled ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
      }`}
      style={{ userSelect: 'none' }}
      aria-hidden={scrolled}
    >
      <button
        type="button"
        onClick={handlePull}
        tabIndex={scrolled ? -1 : 0}
        aria-label={isLight ? 'Pull cord to switch to Dark Mode' : 'Pull cord to switch to Light Mode'}
        aria-pressed={!isLight}
        title={isLight ? 'Switch to Dark Studio' : 'Switch to Daylight Studio'}
        className={`lamp-pendulum flex flex-col items-center rounded-2xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 ${
          scrolled ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <span
          className={`relative block transition-transform duration-150 ${pulling ? 'scale-90' : 'hover:scale-105'}`}
          style={{
            filter: isLight
              ? 'drop-shadow(0 2px 8px rgba(245, 158, 11, 0.35))'
              : 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.45))',
          }}
        >
          <svg width="32" height="40" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="12" y="34" width="12" height="4" rx="1" fill={isLight ? '#D97706' : '#3B82F6'} />
            <rect x="13" y="38" width="10" height="3" rx="1" fill={isLight ? '#B45309' : '#2563EB'} />
            <rect x="14" y="41" width="8" height="2" rx="1" fill={isLight ? '#92400E' : '#1E3A8A'} />

            <ellipse
              cx="18"
              cy="20"
              rx="12"
              ry="14"
              fill={isLight ? '#FEF3C7' : '#18181B'}
              stroke={isLight ? '#F59E0B' : '#3B82F6'}
              strokeWidth="1.5"
            />

            {isLight && <ellipse cx="18" cy="20" rx="8" ry="10" fill="rgba(245, 158, 11, 0.25)" />}

            <path
              d="M14 22 Q16 18 18 22 Q20 26 22 22"
              stroke={isLight ? '#D97706' : '#60A5FA'}
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <span className={`block transition-transform duration-150 ${pulling ? 'translate-y-2' : 'hover:translate-y-1'}`}>
          <span
            className="block mx-auto"
            style={{
              width: '2px',
              height: pulling ? '44px' : '38px',
              background: isLight
                ? 'repeating-linear-gradient(180deg, #D97706 0px, #D97706 4px, #FBBF24 4px, #FBBF24 8px)'
                : 'repeating-linear-gradient(180deg, #3B82F6 0px, #3B82F6 4px, #60A5FA 4px, #60A5FA 8px)',
              borderRadius: '2px',
              transition: 'height 0.15s ease',
            }}
          />
          <span
            className="block mx-auto"
            style={{
              width: '9px',
              height: '9px',
              borderRadius: '50%',
              background: isLight ? '#D97706' : '#3B82F6',
            }}
          />
        </span>
      </button>
    </div>
  );
}
