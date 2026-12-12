"use client";

import React, { useEffect, useRef } from "react";
import { useAppPreferences } from "./ThemeProvider";

interface ConfettiPiece {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  color: string;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

const BOCA_COLORS = ["#f3b200", "#ffd147", "#0050ad", "#1d74e8", "#ffffff"];

export function StadiumEffectsCanvas() {
  const { stadiumEffectsEnabled } = useAppPreferences();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!stadiumEffectsEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Papelitos de cancha suaves
    const confetti: ConfettiPiece[] = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      w: 5 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: -0.4 + Math.random() * 0.8,
      vy: 0.7 + Math.random() * 1.1,
      angle: Math.random() * Math.PI * 2,
      spin: -0.04 + Math.random() * 0.08,
      color: BOCA_COLORS[Math.floor(Math.random() * BOCA_COLORS.length)],
    }));

    const sparks: FireworkParticle[] = [];

    const spawnFirework = () => {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.12 + Math.random() * 0.35);
      const baseColor = Math.random() > 0.35 ? "#ffd147" : "#3b82f6";
      for (let i = 0; i < 24; i++) {
        const angle = (Math.PI * 2 * i) / 24 + Math.random() * 0.15;
        const speed = 1.2 + Math.random() * 2.4;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.9,
          color: baseColor,
          size: 1.5 + Math.random() * 1.8,
        });
      }
    };

    // Primer destello al entrar y luego periódico
    const fwTimer = setInterval(spawnFirework, 4800);
    setTimeout(spawnFirework, 800);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Dibujar papelitos
      for (const p of confetti) {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 20) {
          p.y = -15;
          p.x = Math.random() * width;
        }
        if (p.x > width + 15) p.x = -10;
        if (p.x < -15) p.x = width + 10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      // Dibujar fuegos artificiales sutiles
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.03; // gravedad sutil
        s.alpha -= 0.016;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha * 0.65;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(fwTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [stadiumEffectsEnabled]);

  if (!stadiumEffectsEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-10"
      aria-hidden="true"
    />
  );
}
