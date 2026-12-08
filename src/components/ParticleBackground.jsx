import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ParticleBackground() {
  const { isLight } = useTheme();
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = { x: null, y: null, radius: 130 };
    const handleMouseMove = (e) => {
      if (isCoarse) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    if (!isCoarse) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    const maxParticles = isMobile ? 14 : isLight ? 28 : 34;
    const particleCount = Math.min(Math.floor((width * height) / 34000), maxParticles);
    const particles = [];

    const colors = isLight
      ? [
          'rgba(37, 99, 235, 0.24)',
          'rgba(100, 116, 139, 0.20)',
          'rgba(217, 119, 6, 0.22)',
        ]
      : [
          'rgba(59, 130, 246, 0.45)',
          'rgba(148, 163, 184, 0.35)',
          'rgba(245, 158, 11, 0.35)',
        ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        size: Math.random() * 1.8 + 0.9,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const maxDist = 115;
    const maxDistSq = maxDist * maxDist;
    const mouseRadiusSq = mouse.radius * mouse.radius;

    const render = () => {
      if (document.hidden) {
        animationFrameId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < mouseRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (mouse.radius - dist) / mouse.radius;
            p.x -= (dx / dist) * force * 1.6;
            p.y -= (dy / dist) * force * 1.6;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const distance = Math.sqrt(distSq);
            const maxAlpha = isLight ? 0.085 : 0.14;
            const alpha = (1 - distance / maxDist) * maxAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isLight
              ? `rgba(37, 99, 235, ${alpha})`
              : `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (!document.hidden && animationFrameId === null) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (!isCoarse) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      }
      document.removeEventListener('visibilitychange', handleVisibility);
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    };
  }, [isLight]);

  if (isLight) {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="hidden sm:block absolute -top-48 -right-40 w-[34rem] h-[34rem] rounded-full opacity-45 blur-3xl animate-ambient-drift"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.13) 0%, transparent 70%)' }}
        />
        <div
          className="hidden sm:block absolute top-1/2 -left-40 w-[28rem] h-[28rem] rounded-full opacity-40 blur-3xl animate-ambient-drift"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
            animationDelay: '-6s',
          }}
        />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        className="hidden sm:block absolute -top-40 -left-40 w-96 h-96 rounded-full blur-[90px] animate-ambient-drift"
        style={{ background: 'rgba(37, 99, 235, 0.13)' }}
      />
      <div
        className="hidden sm:block absolute top-1/3 -right-40 w-[26rem] h-[26rem] rounded-full blur-[100px] animate-ambient-drift"
        style={{ background: 'rgba(245, 158, 11, 0.07)', animationDelay: '-6s' }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
