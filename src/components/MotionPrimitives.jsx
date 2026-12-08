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

export function Reveal({ children, delay = 0, className = '', y = 20 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80 && rect.bottom >= -80) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkInView()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
    );

    observer.observe(el);
    window.addEventListener('scroll', checkInView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkInView);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px) scale(1)' : `translateY(${y}px) scale(0.985)`,
        transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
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
