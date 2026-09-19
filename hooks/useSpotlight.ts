import { useEffect } from 'react';

export function useSpotlight(
  desktopRef: React.RefObject<HTMLElement | null>,
  sharpRef: React.RefObject<HTMLElement | null>,
  isPointingClass: string
) {
  useEffect(() => {
    const desktop = desktopRef.current;
    const sharp = sharpRef.current;
    if (!desktop || !sharp) return;

    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      return;
    }

    let rafId: number | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        if (!desktop || !sharp) return;
        const r = desktop.getBoundingClientRect();
        sharp.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
        sharp.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
        rafId = null;
      });
    };

    const handlePointerEnter = () => {
      desktop.classList.add(isPointingClass);
    };

    const handlePointerLeave = () => {
      desktop.classList.remove(isPointingClass);
    };

    desktop.addEventListener('pointermove', handlePointerMove);
    desktop.addEventListener('pointerenter', handlePointerEnter);
    desktop.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      desktop.removeEventListener('pointermove', handlePointerMove);
      desktop.removeEventListener('pointerenter', handlePointerEnter);
      desktop.removeEventListener('pointerleave', handlePointerLeave);
      desktop.classList.remove(isPointingClass);
    };
  }, [desktopRef, sharpRef, isPointingClass]);
}
