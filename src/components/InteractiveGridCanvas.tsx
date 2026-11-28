import { useEffect, useRef } from 'react';

interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

export function InteractiveGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isDirty = true;

    const pointer: PointerState = { x: -1000, y: -1000, active: false };
    const smoothPointer = { x: -1000, y: -1000 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      isDirty = true;
      drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const spacing = 38;
      const radius = 140;

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dx = x - smoothPointer.x;
          const dy = y - smoothPointer.y;
          const dist = Math.hypot(dx, dy);

          if (!prefersReducedMotion && dist < radius) {
            const influence = 1 - dist / radius;
            const eased = influence * influence;
            const push = eased * 5;
            const angle = Math.atan2(dy, dx);
            const drawX = x + Math.cos(angle) * push;
            const drawY = y + Math.sin(angle) * push;

            ctx.beginPath();
            ctx.arc(drawX, drawY, 1.3 + eased * 1.9, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(252, 163, 17, ${0.22 + eased * 0.65})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(x, y, 1.15, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(20, 33, 61, 0.13)';
            ctx.fill();
          }
        }
      }
    };

    const tick = () => {
      if (prefersReducedMotion) return;

      const targetX = pointer.active ? pointer.x : -1000;
      const targetY = pointer.active ? pointer.y : -1000;

      const dx = targetX - smoothPointer.x;
      const dy = targetY - smoothPointer.y;

      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        smoothPointer.x += dx * 0.16;
        smoothPointer.y += dy * 0.16;
        isDirty = true;
      }

      if (isDirty) {
        drawStatic();
        isDirty = false;
      }

      if (pointer.active || Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height;
      startLoop();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      startLoop();
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-interactive-grid"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
