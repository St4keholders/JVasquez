'use client';

import React, { useEffect, useRef } from 'react';
import styles from '@/styles/desktop.module.css';

/* ============================================================
   CIELO NOCTURNO
   - Capa base: estrellas que titilan sobre la noche.
   - Capa de constelaciones: líneas y nodos al estilo del logo SH,
     unidas por una red tenue. En escritorio solo se ve dentro del
     círculo que sigue al cursor (máscara en desktop.module.css).
   ============================================================ */

interface HeroLayersProps {
  sharpRef: React.RefObject<HTMLDivElement | null>;
}

type Star = { x: number; y: number; r: number; a: number; t: number };
type Node = { x: number; y: number; r: number; blue?: boolean };

const STAR_D = 'M0,-9 C1,-2 2,-1 9,0 C2,1 1,2 0,9 C-1,2 -2,1 -9,0 C-2,-1 -1,-2 0,-9Z';
const BLUE = '#3B6EFF';

/** Generador pseudoaleatorio con semilla: el cielo es el mismo en cada visita. */
function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function setupCanvas(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d');
  if (!ctx) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = cv.clientWidth;
  const h = cv.clientHeight;
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

/** Constelaciones: grupos de 4 a 7 estrellas unidas por un camino, como la S del logo. */
function drawConstellations(cv: HTMLCanvasElement) {
  const setup = setupCanvas(cv);
  if (!setup) return;
  const { ctx, w, h } = setup;
  ctx.clearRect(0, 0, w, h);
  const starPath = new Path2D(STAR_D);
  const rnd = seeded(1110);
  const mobile = w <= 860;
  const cols = mobile ? 3 : 6;
  const rows = mobile ? 5 : 4;
  const cw = w / cols;
  const ch = h / rows;
  const all: Node[] = [];
  const groups: Node[][] = [];

  for (let gy = 0; gy < rows; gy++) {
    for (let gx = 0; gx < cols; gx++) {
      if (rnd() < 0.18) continue;
      const cx = (gx + 0.2 + rnd() * 0.6) * cw;
      const cy = (gy + 0.2 + rnd() * 0.6) * ch;
      const n = 4 + Math.floor(rnd() * 4);
      const step = Math.min(cw, ch) * (0.2 + rnd() * 0.12);
      let ang = rnd() * Math.PI * 2;
      let x = cx - Math.cos(ang) * step * (n / 2);
      let y = cy - Math.sin(ang) * step * (n / 2);
      const g: Node[] = [];
      for (let i = 0; i < n; i++) {
        g.push({ x, y, r: i === 0 || i === n - 1 ? 2.4 : 1.6 + rnd() * 0.8 });
        ang += (rnd() - 0.5) * 1.6;
        x += Math.cos(ang) * step * (0.7 + rnd() * 0.6);
        y += Math.sin(ang) * step * (0.7 + rnd() * 0.6);
      }
      groups.push(g);
      all.push(...g);
    }
  }
  // Un solo nodo azul por cada tres constelaciones: el azul es acento, no fondo.
  groups.forEach((g, i) => {
    if (i % 3 === 0) g[g.length - 1].blue = true;
  });

  // Red tenue entre estrellas cercanas de distintas constelaciones.
  const link = Math.min(cw, ch) * 0.55;
  ctx.lineWidth = 0.6;
  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const d = Math.hypot(all[i].x - all[j].x, all[i].y - all[j].y);
      if (d < link && d > 20) {
        ctx.strokeStyle = `rgba(191,212,255,${0.13 * (1 - d / link)})`;
        ctx.beginPath();
        ctx.moveTo(all[i].x, all[i].y);
        ctx.lineTo(all[j].x, all[j].y);
        ctx.stroke();
      }
    }
  }

  // Trazos de cada constelación.
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const g of groups) {
    ctx.strokeStyle = 'rgba(255,255,255,.62)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    g.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.stroke();
  }

  // Nodos: círculo blanco con halo, o estrella azul de cuatro puntas.
  for (const p of all) {
    if (p.blue) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(0.95, 0.95);
      ctx.shadowColor = BLUE;
      ctx.shadowBlur = 14;
      ctx.fillStyle = BLUE;
      ctx.fill(starPath);
      ctx.restore();
      continue;
    }
    ctx.strokeStyle = 'rgba(255,255,255,.28)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Estrellas brillantes sueltas de la capa revelada.
  for (let i = 0; i < (w * h) / 9000; i++) {
    ctx.globalAlpha = 0.25 + rnd() * 0.6;
    ctx.fillStyle = rnd() < 0.3 ? '#BFD4FF' : '#fff';
    ctx.beginPath();
    ctx.arc(rnd() * w, rnd() * h, 0.5 + rnd() * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function HeroLayers({ sharpRef }: HeroLayersProps) {
  const starsRef = useRef<HTMLCanvasElement | null>(null);
  const constRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = starsRef.current;
    const cc = constRef.current;
    if (!cv || !cc) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars: Star[] = [];
    let setup: ReturnType<typeof setupCanvas> = null;
    let raf: number | null = null;
    let visible = true;

    const build = () => {
      setup = setupCanvas(cv);
      if (!setup) return;
      const { w, h } = setup;
      const rnd = seeded(2026);
      stars = Array.from({ length: Math.min(Math.round((w * h) / 4200), 520) }, () => ({
        x: rnd() * w,
        y: rnd() * h,
        r: rnd() < 0.9 ? rnd() * 0.7 + 0.25 : rnd() * 1.1 + 0.8,
        a: rnd() * 0.5 + 0.1,
        t: rnd() * Math.PI * 2,
      }));
      drawConstellations(cc);
    };

    const draw = () => {
      if (!setup) return;
      const { ctx, w, h } = setup;
      ctx.clearRect(0, 0, w, h);
      const time = performance.now() / 2600;
      for (const s of stars) {
        ctx.globalAlpha = s.a * (reduce ? 1 : 0.65 + 0.35 * Math.sin(time + s.t));
        ctx.fillStyle = s.r > 0.9 ? '#BFD4FF' : '#FFFFFF';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      raf = visible ? requestAnimationFrame(loop) : null;
    };

    build();
    if (reduce) draw();
    else loop();

    // Pausa la animación cuando el cielo sale de pantalla (al bajar a "Acerca de mí").
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduce && raf === null) loop();
    });
    io.observe(cv);

    let timer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        build();
        if (reduce) draw();
      }, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (raf !== null) cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
      io.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <div className={`${styles.layer} ${styles.layerNight}`} aria-hidden="true">
        <canvas ref={starsRef} className={styles.canvas} />
      </div>
      <div
        ref={sharpRef}
        id="sharpLayer"
        className={`${styles.layer} ${styles.layerSharp}`}
        aria-hidden="true"
      >
        <canvas ref={constRef} className={styles.canvas} />
      </div>
      <div className={`${styles.layer} ${styles.layerVignette}`} aria-hidden="true" />
    </>
  );
}
