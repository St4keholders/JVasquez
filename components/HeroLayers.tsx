'use client';

import React, { useEffect, useRef } from 'react';
import styles from '@/styles/desktop.module.css';
import { HERO_IMAGES } from '@/data/hero';

/* ============================================================
   CAPAS DEL HÉROE
   - Computador: foto de día borrosa de base; donde está el cursor
     se ve la misma foto, nítida y de noche (máscara en CSS).
   - Celular y pantallas sin cursor: foto de día de base; al hacer
     scroll cruzan estrellas fugaces y por su estela se ve la
     versión de noche durante un momento.
   ============================================================ */

interface HeroLayersProps {
  sharpRef: React.RefObject<HTMLDivElement | null>;
}

type Meteor = {
  x0: number; y0: number; x1: number; y1: number;
  born: number; dur: number; width: number;
};

const MOBILE_Q = '(max-width: 860px)';
const NO_HOVER_Q = '(hover: none), (pointer: coarse)';
const FLIGHT = 1100;   // ms que tarda en cruzar
const FADE = 1300;     // ms que tarda en desvanecerse la estela
const TAIL = 0.5;      // largo de la estela respecto al recorrido
const SOFT_PASSES = 9; // pasadas para difuminar el borde de la estela

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Estrellas fugaces que revelan la foto de noche por donde pasan. */
function useShootingStars(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    if (!window.matchMedia(NO_HOVER_Q).matches && !window.matchMedia(MOBILE_Q).matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const isMobile = window.matchMedia(MOBILE_Q).matches;
    const img = new Image();
    img.decoding = 'async';
    img.src = isMobile ? HERO_IMAGES.nightMobile : HERO_IMAGES.nightDesktop;
    // Mismo encuadre que el CSS: cover, centrado y un poco hacia arriba.
    const posY = isMobile ? 0.2 : 0.28;

    let w = 0, h = 0, raf: number | null = null, lastSpawn = 0;
    let meteors: Meteor[] = [];
    let inView = true;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawImageCover = () => {
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const iw = img.naturalWidth * s, ih = img.naturalHeight * s;
      ctx.drawImage(img, (w - iw) * 0.5, (h - ih) * posY, iw, ih);
    };

    const frame = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      meteors = meteors.filter((m) => now - m.born < m.dur + FADE);
      if (!meteors.length) { raf = null; return; }

      // 1) Estelas: una forma suave que luego se rellena con la foto de noche.
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineCap = 'round';
      for (const m of meteors) {
        const age = now - m.born;
        const p = easeOut(Math.min(1, age / m.dur));
        const fade = age > m.dur ? 1 - (age - m.dur) / FADE : 1;
        const hx = m.x0 + (m.x1 - m.x0) * p, hy = m.y0 + (m.y1 - m.y0) * p;
        const tp = Math.max(0, p - TAIL);
        const tx = m.x0 + (m.x1 - m.x0) * tp, ty = m.y0 + (m.y1 - m.y0) * tp;
        const g = ctx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, `rgba(0,0,0,${fade})`);
        ctx.strokeStyle = g;
        // Varias pasadas finas que se suman: borde difuminado y barato.
        for (let i = 0; i < SOFT_PASSES; i++) {
          ctx.globalAlpha = 0.2;
          ctx.lineWidth = m.width * (1 - (i / SOFT_PASSES) * 0.85);
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // 2) Rellena solo la estela con la foto de noche.
      if (img.complete && img.naturalWidth) {
        ctx.globalCompositeOperation = 'source-in';
        drawImageCover();
      }

      // 3) La cabeza de la estrella y su brillo.
      ctx.globalCompositeOperation = 'source-over';
      for (const m of meteors) {
        const age = now - m.born;
        if (age > m.dur) continue;
        const p = easeOut(age / m.dur);
        const hx = m.x0 + (m.x1 - m.x0) * p, hy = m.y0 + (m.y1 - m.y0) * p;
        const tp = Math.max(0, p - 0.08);
        const tx = m.x0 + (m.x1 - m.x0) * tp, ty = m.y0 + (m.y1 - m.y0) * tp;
        const g = ctx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(1, 'rgba(255,255,255,.95)');
        ctx.strokeStyle = g; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
        const r = ctx.createRadialGradient(hx, hy, 0, hx, hy, 14);
        r.addColorStop(0, 'rgba(255,255,255,1)');
        r.addColorStop(0.35, 'rgba(191,212,255,.65)');
        r.addColorStop(1, 'rgba(59,110,255,0)');
        ctx.fillStyle = r;
        ctx.beginPath(); ctx.arc(hx, hy, 14, 0, Math.PI * 2); ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    };

    const spawn = (now: number) => {
      if (meteors.length >= 2 || now - lastSpawn < 650) return;
      lastSpawn = now;
      // De arriba a la derecha hacia abajo a la izquierda, con algo de variación.
      const x0 = w * (0.55 + Math.random() * 0.55);
      const y0 = -h * 0.05 + Math.random() * h * 0.35;
      const len = Math.hypot(w, h) * (0.55 + Math.random() * 0.25);
      const ang = Math.PI * (0.68 + Math.random() * 0.1);
      meteors.push({
        x0, y0,
        x1: x0 + Math.cos(ang) * len,
        y1: y0 + Math.sin(ang) * len,
        born: now, dur: FLIGHT, width: Math.min(w, h) * (0.2 + Math.random() * 0.08),
      });
      if (raf === null) raf = requestAnimationFrame(frame);
    };

    size();

    // Solo hay animación cuando la persona hace scroll (más una de bienvenida).
    const onScroll = () => { if (inView) spawn(performance.now()); };
    const intro = setTimeout(() => spawn(performance.now()), 1200);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; });
    io.observe(cv);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchmove', onScroll, { passive: true });
    window.addEventListener('resize', size, { passive: true });

    return () => {
      clearTimeout(intro);
      if (raf !== null) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchmove', onScroll);
      window.removeEventListener('resize', size);
    };
  }, [canvasRef]);
}

export function HeroLayers({ sharpRef }: HeroLayersProps) {
  const meteorRef = useRef<HTMLCanvasElement | null>(null);
  useShootingStars(meteorRef);

  return (
    <>
      <div className={`${styles.layer} ${styles.layerBlur}`} />
      <div
        ref={sharpRef}
        id="sharpLayer"
        className={`${styles.layer} ${styles.layerSharp}`}
      />
      <canvas ref={meteorRef} className={`${styles.layer} ${styles.meteors}`} aria-hidden="true" />
      <div className={`${styles.layer} ${styles.layerVignette}`} />
    </>
  );
}
