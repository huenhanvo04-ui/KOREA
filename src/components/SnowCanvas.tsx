// Hiệu ứng tuyết trắng rơi nhẹ nhàng liên tục trên toàn website (không cản thao tác người dùng)

import React, { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  opacity: number;
}

export const SnowCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      return;
    }

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    // Số lượng bông tuyết vừa phải để tinh tế, không rối mắt hoặc làm chậm máy
    const flakeCount = width < 640 ? 34 : 58;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, idx) => ({
      x: ((idx * 97) % 100) * (width / 100),
      y: ((idx * 53) % 100) * (height / 100),
      radius: 1.2 + (idx % 4) * 0.75,
      speedY: 0.45 + (idx % 5) * 0.22,
      driftX: 0.25 + (idx % 3) * 0.14,
      phase: idx * 0.7,
      opacity: 0.35 + (idx % 4) * 0.13,
    }));

    let tick = 0;
    const render = () => {
      tick += 0.014;
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.x += Math.sin(tick + flake.phase) * flake.driftX;

        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = (flake.x + width * 0.37) % width;
        }
        if (flake.x > width + 8) flake.x = -8;
        if (flake.x < -8) flake.x = width + 8;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 252, 245, ${flake.opacity})`;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="snow-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
};
