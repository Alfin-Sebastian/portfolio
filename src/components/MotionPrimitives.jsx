import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion, useInView } from 'framer-motion';

export function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (reduced || isTouch) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const TRAIL_LIFETIME_MS = 620;
    const MAX_POINTS = 90;
    const points = [];
    let pointer = { x: -100, y: -100, active: false, hovering: false };
    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pushPoint = (x, y, now) => {
      const last = points[points.length - 1];
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 1.5) return;
        // Interpolate midpoints when moving fast so the ribbon stays dense and silky smooth
        if (dist > 28) {
          const steps = Math.min(6, Math.floor(dist / 16));
          for (let s = 1; s < steps; s++) {
            const k = s / steps;
            points.push({
              x: last.x + dx * k,
              y: last.y + dy * k,
              time: last.time + (now - last.time) * k,
            });
          }
        }
      }
      points.push({ x, y, time: now });
      if (points.length > MAX_POINTS) {
        points.splice(0, points.length - MAX_POINTS);
      }
    };

    const draw = () => {
      rafId = null;
      const now = performance.now();

      while (points.length > 0 && now - points[0].time > TRAIL_LIFETIME_MS) {
        points.shift();
      }

      ctx.clearRect(0, 0, width, height);

      if (points.length >= 2) {
        const isExhibition = Boolean(document.querySelector('[data-exhibition-root="true"]'));
        const isExhibitionLight =
          document.querySelector('[data-exhibition-root="true"]')?.getAttribute('data-exhibition-light') === 'true';
        const isDarkTheme = isExhibition
          ? !isExhibitionLight
          : document.documentElement.getAttribute('data-theme') === 'dark';

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const midX = (p0.x + p1.x) * 0.5;
          const midY = (p0.y + p1.y) * 0.5;
          const prevMidX = i === 1 ? p0.x : (points[i - 2].x + p0.x) * 0.5;
          const prevMidY = i === 1 ? p0.y : (points[i - 2].y + p0.y) * 0.5;

          const ageRatio = Math.min(1, Math.max(0, (now - p1.time) / TRAIL_LIFETIME_MS));
          const progress = i / points.length;
          const lifeAlpha = Math.pow(1 - ageRatio, 1.35) * Math.min(1, progress * 1.45);

          if (lifeAlpha <= 0.01) continue;

          // Subtle outer contrast/glow halo
          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
          ctx.lineWidth = (2 + progress * 5.2) * (1 - ageRatio * 0.35);
          ctx.strokeStyle = isDarkTheme
            ? `rgba(201, 243, 29, ${(lifeAlpha * 0.28).toFixed(3)})`
            : `rgba(74, 96, 13, ${(lifeAlpha * 0.22).toFixed(3)})`;
          ctx.stroke();

          // Crisp tapering core stroke
          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
          ctx.lineWidth = Math.max(1.0, progress * 3.4 * (1 - ageRatio * 0.28));
          ctx.strokeStyle = isDarkTheme
            ? `rgba(201, 243, 29, ${(lifeAlpha * 0.96).toFixed(3)})`
            : `rgba(74, 96, 13, ${(lifeAlpha * 0.9).toFixed(3)})`;
          ctx.stroke();
        }
      }

      if (pointer.active && pointer.x > -50) {
        const isExhibition = Boolean(document.querySelector('[data-exhibition-root="true"]'));
        const isExhibitionLight =
          document.querySelector('[data-exhibition-root="true"]')?.getAttribute('data-exhibition-light') === 'true';
        const isDarkTheme = isExhibition
          ? !isExhibitionLight
          : document.documentElement.getAttribute('data-theme') === 'dark';

        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, pointer.hovering ? 6 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = isDarkTheme
          ? 'rgba(201, 243, 29, 0.95)'
          : 'rgba(74, 96, 13, 0.9)';
        ctx.fill();

        if (pointer.hovering) {
          ctx.beginPath();
          ctx.arc(pointer.x, pointer.y, 13, 0, Math.PI * 2);
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = isDarkTheme
            ? 'rgba(201, 243, 29, 0.5)'
            : 'rgba(74, 96, 13, 0.45)';
          ctx.stroke();
        }
      }

      if (points.length > 0 || pointer.active) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e) => {
      const now = performance.now();
      const target = e.target;
      pointer.hovering = Boolean(
        target &&
          target.closest &&
          target.closest('a, button, [role="button"], input, textarea, select')
      );
      pointer.active = true;

      const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
      if (events && events.length > 0) {
        for (const ev of events) {
          pointer.x = ev.clientX;
          pointer.y = ev.clientY;
          pushPoint(ev.clientX, ev.clientY, now);
        }
      } else {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pushPoint(e.clientX, e.clientY, now);
      }
      ensureLoop();
    };

    const onLeave = () => {
      pointer.active = false;
      ensureLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('resize', resize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      id="cursor-trail-canvas"
      ref={canvasRef}
      aria-hidden="true"
      className="no-print fixed inset-0 pointer-events-none z-[60]"
    />
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div className="h-full origin-left bg-lime" style={{ scaleX }} />
    </div>
  );
}

export function CustomCursorFollower() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (reduced || isTouch) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHoveringInteractive = false;
    let rafId = null;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target;
      isHoveringInteractive = Boolean(
        target && target.closest && target.closest('a, button, [role="button"], input, textarea')
      );
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0)`;
        dotRef.current.style.opacity = '1';
      }
    };

    const onLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (dotRef.current) dotRef.current.style.opacity = '0';
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current && targetX > -50) {
        const scale = isHoveringInteractive ? 1.55 : 1;
        ringRef.current.style.opacity = '1';
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0) scale(${scale})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-accent/60 pointer-events-none z-50 hidden lg:block opacity-0 transition-[opacity] duration-150 will-change-transform mix-blend-difference"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-lime pointer-events-none z-50 hidden lg:block opacity-0 transition-[opacity] duration-150 will-change-transform"
      />
    </>
  );
}

export function CursorAura() {
  const auraRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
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
      currX += (targetX - currX) * 0.09;
      currY += (targetY - currY) * 0.09;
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
          'radial-gradient(circle, rgba(201, 243, 29, 0.1) 0%, rgba(201, 243, 29, 0.02) 45%, transparent 72%)',
      }}
    />
  );
}

export function KineticTextReveal({ text, className = '', accentWord = '' }) {
  const prefersReduced = useReducedMotion();
  const words = String(text || '').split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const isAccent = accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
        return (
          <motion.span
            key={idx}
            initial={{ y: 12, opacity: 0.01 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 'some', margin: '120px 0px 120px 0px' }}
            transition={{
              duration: 0.42,
              delay: Math.min(idx * 0.035, 0.2),
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block mr-[0.26em] ${isAccent ? 'text-accent' : ''}`}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}

export function Reveal({ children, delay = 0, className = '', y = 20, once = true }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.01, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 'some', margin: '100px 0px 100px 0px' }}
      transition={{
        duration: 0.45,
        delay: Math.min(delay, 180) / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className = '',
  as: Component = 'div',
  tilt = false,
  ...props
}) {
  const handleMouseMove = (e) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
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
        const rotY = (px * 3.2).toFixed(2);
        const rotX = (-py * 2.6).toFixed(2);
        e.currentTarget.style.transform = `perspective(1050px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px)`;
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
      className={`spotlight-card ${
        tilt ? 'transition-transform duration-200 ease-out will-change-transform' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CountUpValue({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    const match = String(value).match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    if (hasAnimated.current) {
      setDisplay(value);
      return;
    }

    hasAnimated.current = true;
    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    const duration = 450;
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
  }, [value, isInView, prefersReduced]);

  return <span ref={ref}>{display}</span>;
}

export function MagneticWrap({ children, strength = 0.22, className = '' }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const coarseOrReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      (window.matchMedia('(pointer: coarse)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (coarseOrReduced) return;

    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transition = 'transform 0.14s cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(
      dy * strength
    ).toFixed(1)}px, 0)`;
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
