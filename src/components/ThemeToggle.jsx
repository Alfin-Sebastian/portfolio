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
      className={`fixed right-2 xl:right-5 top-16 z-30 hidden xl:flex flex-col items-center select-none pointer-events-none transition-all duration-300 ${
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
        title={isLight ? 'Switch to Dark Studio' : 'Switch to Editorial Ivory'}
        className={`lamp-pendulum flex flex-col items-center rounded-2xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          scrolled ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <span
          className={`relative block transition-transform duration-150 ${pulling ? 'scale-90' : 'hover:scale-105'}`}
          style={{
            filter: isLight
              ? 'drop-shadow(0 2px 8px rgba(74, 96, 13, 0.28))'
              : 'drop-shadow(0 0 10px rgba(201, 243, 29, 0.45))',
          }}
        >
          <svg width="32" height="40" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="12" y="34" width="12" height="4" rx="1" fill={isLight ? '#4A600D' : '#C9F31D'} />
            <rect x="13" y="38" width="10" height="3" rx="1" fill={isLight ? '#3B4E08' : '#A3C914'} />
            <rect x="14" y="41" width="8" height="2" rx="1" fill={isLight ? '#090A0F' : '#657D0B'} />

            <ellipse
              cx="18"
              cy="20"
              rx="12"
              ry="14"
              fill={isLight ? '#FFFFFF' : '#11131A'}
              stroke={isLight ? '#4A600D' : '#C9F31D'}
              strokeWidth="1.6"
            />

            <ellipse cx="18" cy="20" rx="7" ry="9" fill={isLight ? 'rgba(201, 243, 29, 0.35)' : 'rgba(201, 243, 29, 0.14)'} />

            <path
              d="M14 22 Q16 18 18 22 Q20 26 22 22"
              stroke={isLight ? '#090A0F' : '#C9F31D'}
              strokeWidth="1.6"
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
                ? 'repeating-linear-gradient(180deg, #4A600D 0px, #4A600D 4px, #C9F31D 4px, #C9F31D 8px)'
                : 'repeating-linear-gradient(180deg, #C9F31D 0px, #C9F31D 4px, #D6F849 4px, #D6F849 8px)',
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
              background: isLight ? '#4A600D' : '#C9F31D',
            }}
          />
        </span>
      </button>
    </div>
  );
}
