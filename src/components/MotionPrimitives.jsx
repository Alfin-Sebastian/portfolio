import React, { useEffect, useRef, useState } from 'react';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = null;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(ratio);
      frame = null;
    };

    const onScroll = () => {
      if (frame === null) {
        frame = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left transition-transform duration-75 ease-out"
        style={{
          transform: `scaleX(${progress})`,
          background: 'linear-gradient(90deg, #2563EB 0%, #3B82F6 60%, #F59E0B 100%)',
        }}
      />
    </div>
  );
}

export function CursorAura() {
  const auraRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (reduced || isTouch) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currX = targetX;
    let currY = targetY;
    let rafId = null;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currX += (targetX - currX) * 0.1;
      currY += (targetY - currY) * 0.1;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${currX - 240}px, ${currY - 240}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={auraRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none z-0 hidden md:block will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(37, 99, 235, 0.085) 0%, rgba(245, 158, 11, 0.04) 38%, transparent 70%)',
      }}
    />
  );
}

export function KineticCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'pointer' | 'drag' | 'media' | 'text'
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.5;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = null;
    let isActive = false;
    let currentMode = 'default';

    const updateMode = (target) => {
      if (!target || typeof target.closest !== 'function') return;
      let nextMode = 'default';
      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        nextMode = 'text';
      } else if (target.closest('.cursor-grab, .cursor-grabbing, [data-cursor="drag"]')) {
        nextMode = 'drag';
      } else if (target.closest('a, button, [role="button"], label')) {
        nextMode = 'pointer';
      } else if (target.closest('img, svg.cursor-interactive')) {
        nextMode = 'media';
      }

      if (nextMode !== currentMode) {
        currentMode = nextMode;
        setMode(nextMode);
      }
    };

    const syncPositions = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isActive) {
        isActive = true;
        ringX = mouseX;
        ringY = mouseY;
        setVisible(true);
        document.documentElement.classList.add('custom-cursor-active');
      }
      updateMode(e.target);
    };

    const onMouseDown = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      ringX = e.clientX;
      ringY = e.clientY;
      syncPositions();
      setPressed(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-2), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 540);
    };

    const onMouseUp = () => setPressed(false);

    const onMouseLeave = () => {
      isActive = false;
      setVisible(false);
      document.documentElement.classList.remove('custom-cursor-active');
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.32;
      ringY += (mouseY - ringY) * 0.32;
      syncPositions();
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.classList.remove('custom-cursor-active');
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled || !visible) return null;

  const isText = mode === 'text';
  const isPointer = mode === 'pointer';
  const isDrag = mode === 'drag';
  const isMedia = mode === 'media';

  const ringSize = isDrag ? 58 : isPointer ? 48 : isMedia ? 52 : 34;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]" aria-hidden="true">
      {/* Click Ripple Bursts */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="fixed w-8 h-8 rounded-full border-2 border-cobalt-500/80 animate-cursor-pulse"
          style={{ left: `${r.x}px`, top: `${r.y}px` }}
        />
      ))}

      {/* Spring-Trailing Outer Ring Anchor */}
      <div ref={ringRef} className="fixed top-0 left-0 w-0 h-0 will-change-transform">
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            width: `${ringSize}px`,
            height: `${ringSize}px`,
            opacity: isText ? 0 : 1,
            transform: `translate(-50%, -50%) scale(${pressed ? 0.82 : 1})`,
            border: isDrag
              ? '1.75px solid rgba(245, 158, 11, 0.95)'
              : isPointer
              ? '1.75px solid rgba(37, 99, 235, 0.9)'
              : isMedia
              ? '1.5px dashed rgba(245, 158, 11, 0.85)'
              : '1.5px solid rgba(37, 99, 235, 0.55)',
            backgroundColor: isDrag
              ? 'rgba(245, 158, 11, 0.14)'
              : isPointer
              ? 'rgba(37, 99, 235, 0.1)'
              : isMedia
              ? 'rgba(15, 23, 42, 0.25)'
              : 'transparent',
            backdropFilter: isPointer || isDrag || isMedia ? 'blur(2px)' : 'none',
            boxShadow: isPointer
              ? '0 0 18px rgba(37, 99, 235, 0.28)'
              : isDrag
              ? '0 0 20px rgba(245, 158, 11, 0.28)'
              : 'none',
            transition:
              'width 0.22s cubic-bezier(0.16, 1, 0.3, 1), height 0.22s cubic-bezier(0.16, 1, 0.3, 1), transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background-color 0.2s ease, opacity 0.15s ease',
          }}
        >
          {isDrag && (
            <span className="text-[9px] font-mono font-extrabold tracking-widest text-amber-500 uppercase select-none">
              Drag
            </span>
          )}
          {isMedia && (
            <span className="text-[9px] font-mono font-bold tracking-wider text-white uppercase select-none">
              View
            </span>
          )}
        </div>
      </div>

      {/* Zero-Lag Precision Core Dot Anchor */}
      <div ref={dotRef} className="fixed top-0 left-0 w-0 h-0 will-change-transform">
        <div
          className="rounded-full"
          style={{
            width: isPointer ? '6px' : '7px',
            height: isPointer ? '6px' : '7px',
            opacity: isText || isDrag || isMedia ? 0 : 1,
            transform: `translate(-50%, -50%) scale(${pressed ? 0.82 : 1})`,
            backgroundColor: isPointer ? '#F59E0B' : '#2563EB',
            boxShadow: isPointer
              ? '0 0 10px rgba(245, 158, 11, 0.9)'
              : '0 0 8px rgba(37, 99, 235, 0.75)',
            transition: 'opacity 0.15s ease, background-color 0.2s ease, transform 0.14s ease',
          }}
        />
      </div>
    </div>
  );
}

export function KineticParallax({ children, speed = 0.08, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = null;
    const update = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const viewportMid = window.innerHeight * 0.5;
        const delta = (rect.top + rect.height * 0.5 - viewportMid) * speed;
        const clamped = Math.max(-28, Math.min(28, delta));
        ref.current.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = '', y = 32, once = false }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      setVisible(true);
      return;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    let rafId = null;

    const evaluate = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const enterLine = vh * 0.93;

      if (rect.top <= enterLine && rect.bottom >= -40) {
        setVisible(true);
      } else if (rect.bottom < 0) {
        // Already scrolled past above the viewport: keep visible
        setVisible(true);
      } else if (!once && rect.top > vh + 90) {
        // Cleanly below the fold again: reset so scrolling down replays ScrollTrigger entrance
        setVisible(false);
      }
    };

    const scheduleEvaluate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(evaluate);
      }
    };

    evaluate();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
          } else {
            evaluate();
          }
        }
      },
      { threshold: [0, 0.08], rootMargin: '0px 0px -7% 0px' }
    );

    observer.observe(el);
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
    };
  }, [once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : `translate3d(0, ${y}px, 0) scale(0.975)`,
        transition: `opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

export function SpotlightCard({ children, className = '', as: Component = 'div', tilt = false, ...props }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);

    if (tilt && rect.width > 0 && rect.height > 0) {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        const rotY = (px * 2.8).toFixed(2);
        const rotX = (-py * 2.4).toFixed(2);
        e.currentTarget.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;
      }
    }
  };

  const handleMouseLeave = (e) => {
    if (tilt) {
      e.currentTarget.style.transform = '';
    }
  };

  return (
    <Component
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card ${tilt ? 'tilt-card' : ''} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function ScrollFillBar({ level = 75, delay = 0 }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const ratio = Math.min(Math.max((Number(level) || 0) / 100, 0), 1);

  return (
    <div ref={ref} className="w-full bg-subtle rounded-full h-2 overflow-hidden">
      <div
        className="h-full w-full rounded-full origin-left"
        style={{
          transform: `scaleX(${active ? ratio : 0})`,
          transition: `transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
          background: 'linear-gradient(90deg, #2563EB 0%, #3B82F6 65%, #F59E0B 100%)',
        }}
      />
    </div>
  );
}

export function CountUpValue({ value }) {
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    const match = String(value).match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    hasAnimated.current = true;
    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    const duration = 850;
    const start = performance.now();

    let rafId;
    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.max(1, Math.round(eased * target));
      setDisplay(`${current}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return <>{display}</>;
}

export function MagneticWrap({ children, strength = 0.24, className = '' }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transition = 'transform 0.14s cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
    el.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function ImageCurtainReveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setRevealed(true);
      return;
    }

    let done = false;
    let observer = null;
    let rafId = null;

    const cleanup = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', checkRect);
      window.removeEventListener('resize', checkRect);
    };

    const trigger = () => {
      if (done) return;
      done = true;
      setRevealed(true);
      cleanup();
    };

    function checkRect() {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && rect.top <= window.innerHeight + 100 && rect.bottom >= -100) {
        trigger();
        return true;
      }
      return false;
    }

    if (checkRect()) return;

    rafId = requestAnimationFrame(() => checkRect());

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trigger();
        }
      },
      { threshold: 0.01, rootMargin: '100px 0px 100px 0px' }
    );

    observer.observe(el);
    window.addEventListener('scroll', checkRect, { passive: true });
    window.addEventListener('resize', checkRect, { passive: true });

    return cleanup;
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div
        className="relative w-full h-full"
        style={{
          clipPath: revealed ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)',
          transform: revealed ? 'scale(1)' : 'scale(1.06)',
          transition: `clip-path 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.95s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
          willChange: 'clip-path, transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
