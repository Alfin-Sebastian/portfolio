import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme, isLight } = useTheme();
  const [pulling, setPulling] = useState(false);

  const handlePull = () => {
    setPulling(true);
    setTimeout(() => {
      toggleTheme();
      setPulling(false);
    }, 300);
  };

  return (
    <div className="fixed right-6 top-24 z-40 flex flex-col items-center select-none" style={{ userSelect: 'none' }}>
      {/* Bulb */}
      <div
        className={`relative cursor-pointer transition-all duration-500 ${pulling ? 'scale-90' : 'hover:scale-110'}`}
        onClick={handlePull}
        title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        style={{ filter: isLight ? 'drop-shadow(0 0 12px rgba(251,191,36,0.6))' : 'drop-shadow(0 0 8px rgba(100,116,139,0.4))' }}
      >
        {/* Bulb SVG */}
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cap/base */}
          <rect x="12" y="34" width="12" height="4" rx="1"
            fill={isLight ? '#d97706' : '#475569'} />
          <rect x="13" y="38" width="10" height="3" rx="1"
            fill={isLight ? '#b45309' : '#334155'} />
          <rect x="14" y="41" width="8" height="2" rx="1"
            fill={isLight ? '#92400e' : '#1e293b'} />

          {/* Bulb glass */}
          <ellipse cx="18" cy="20" rx="12" ry="14"
            fill={isLight ? '#fef3c7' : '#1e293b'}
            stroke={isLight ? '#f59e0b' : '#475569'}
            strokeWidth="1.5" />

          {/* Glow when light */}
          {isLight && (
            <ellipse cx="18" cy="20" rx="8" ry="10"
              fill="rgba(251,191,36,0.3)" />
          )}

          {/* Filament */}
          <path
            d="M14 22 Q16 18 18 22 Q20 26 22 22"
            stroke={isLight ? '#f59e0b' : '#475569'}
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Shine */}
          <ellipse cx="13" cy="15" rx="2.5" ry="3.5"
            fill={isLight ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.08)'}
            transform="rotate(-20 13 15)" />
        </svg>
      </div>

      {/* String */}
      <div
        className={`cursor-pointer transition-all duration-300 ${pulling ? 'translate-y-3' : 'hover:translate-y-1'}`}
        onClick={handlePull}
      >
        {/* Cord */}
        <div
          style={{
            width: '2px',
            height: pulling ? '52px' : '44px',
            background: isLight
              ? 'repeating-linear-gradient(180deg, #d97706 0px, #d97706 4px, #fbbf24 4px, #fbbf24 8px)'
              : 'repeating-linear-gradient(180deg, #475569 0px, #475569 4px, #64748b 4px, #64748b 8px)',
            borderRadius: '2px',
            margin: '0 auto',
            transition: 'height 0.3s ease',
          }}
        />
        {/* Pull bead */}
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: isLight ? '#d97706' : '#475569',
            margin: '0 auto',
            boxShadow: isLight ? '0 0 6px rgba(217,119,6,0.6)' : 'none',
          }}
        />
      </div>

      {/* Label */}
      <div
        className="mt-2 text-[9px] font-mono tracking-widest rotate-90 origin-center whitespace-nowrap"
        style={{
          color: isLight ? '#92400e' : '#475569',
          marginTop: '12px',
        }}
      >
        {isLight ? 'DARK →' : '← LIGHT'}
      </div>
    </div>
  );
}
