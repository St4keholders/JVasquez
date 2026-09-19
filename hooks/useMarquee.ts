import { useEffect, useRef } from 'react';
import { EXPERIENCIA } from '@/data/cv';

interface UseMarqueeOptions {
  ribbonRef: React.RefObject<HTMLElement | null>;
  trackRef: React.RefObject<HTMLDivElement | null>;
  isPausedExternal?: boolean;
  pausedClass: string;
}

export function useMarquee({
  ribbonRef,
  trackRef,
  isPausedExternal = false,
  pausedClass,
}: UseMarqueeOptions) {
  const pauseReasonsRef = useRef<Set<string>>(new Set());

  // Sincronizar pausa externa (ej. ventana abierta)
  useEffect(() => {
    const ribbon = ribbonRef.current;
    if (!ribbon) return;

    if (isPausedExternal) {
      pauseReasonsRef.current.add('window');
    } else {
      pauseReasonsRef.current.delete('window');
    }

    ribbon.classList.toggle(pausedClass, pauseReasonsRef.current.size > 0);
  }, [isPausedExternal, ribbonRef, pausedClass]);

  useEffect(() => {
    const ribbon = ribbonRef.current;
    const track = trackRef.current;
    if (!ribbon || !track) return;

    const setRibbonPaused = (paused: boolean, reason: string) => {
      if (paused) {
        pauseReasonsRef.current.add(reason);
      } else {
        pauseReasonsRef.current.delete(reason);
      }
      ribbon.classList.toggle(pausedClass, pauseReasonsRef.current.size > 0);
    };

    let rafId: number | null = null;

    const buildMarquee = (attempt = 0) => {
      if (!ribbon || !track) return;

      // La cinta solo existe en móvil (<=860px). Medir mientras está oculta
      // devuelve offsetLeft = 0 y la animación queda en 0s (no se mueve).
      if (getComputedStyle(ribbon).display === 'none') return;

      const setSize = EXPERIENCIA.length;
      const second = track.children[setSize] as HTMLElement | undefined;
      const shift = second ? second.offsetLeft : 0;

      if (!shift) {
        if (attempt < 10) {
          rafId = requestAnimationFrame(() => buildMarquee(attempt + 1));
        }
        return;
      }

      track.style.setProperty('--shift', `${shift}px`);
      track.style.setProperty('--dur', `${shift / 42}s`); // ~42 px/s
      track.style.animation = 'none';
      void track.offsetWidth; // forzar reflujo para reiniciar ciclo
      track.style.animation = '';
    };

    buildMarquee();

    // Reintentar cuando se carguen las fuentes e imágenes
    const handleLoad = () => buildMarquee();
    window.addEventListener('load', handleLoad);

    // Mouse listeners (solo en dispositivos con puntero fino)
    let hasMouseListeners = false;
    const handleMouseEnter = () => setRibbonPaused(true, 'hover');
    const handleMouseLeave = () => setRibbonPaused(false, 'hover');

    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      ribbon.addEventListener('mouseenter', handleMouseEnter);
      ribbon.addEventListener('mouseleave', handleMouseLeave);
      hasMouseListeners = true;
    }

    // Touch listeners
    let touchTimer: ReturnType<typeof setTimeout> | null = null;
    const handleTouchStart = () => {
      if (touchTimer) clearTimeout(touchTimer);
      setRibbonPaused(true, 'touch');
    };

    const handleTouchEnd = () => {
      if (touchTimer) clearTimeout(touchTimer);
      touchTimer = setTimeout(() => {
        setRibbonPaused(false, 'touch');
      }, 1000);
    };

    ribbon.addEventListener('touchstart', handleTouchStart, { passive: true });
    ribbon.addEventListener('touchend', handleTouchEnd, { passive: true });
    ribbon.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    // Resize listener comparando ancho
    let lockedWidth = window.innerWidth;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      if (window.innerWidth === lockedWidth) return;
      lockedWidth = window.innerWidth;
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        buildMarquee();
      }, 200);
    };

    const handleOrientationChange = () => {
      setTimeout(() => {
        lockedWidth = window.innerWidth;
        buildMarquee();
      }, 300);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (touchTimer) clearTimeout(touchTimer);
      if (resizeTimer) clearTimeout(resizeTimer);

      window.removeEventListener('load', handleLoad);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);

      if (hasMouseListeners) {
        ribbon.removeEventListener('mouseenter', handleMouseEnter);
        ribbon.removeEventListener('mouseleave', handleMouseLeave);
      }

      ribbon.removeEventListener('touchstart', handleTouchStart);
      ribbon.removeEventListener('touchend', handleTouchEnd);
      ribbon.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [ribbonRef, trackRef, pausedClass]);
}
