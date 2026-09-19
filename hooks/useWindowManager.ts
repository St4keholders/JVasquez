import { useState, useRef, useEffect, useCallback } from 'react';
import { WindowContent } from '@/data/types';
import { EXPERIENCIA, DOCK, HEADER_WINDOWS } from '@/data/cv';

export interface OpenWindowState {
  id: string;
  data: WindowContent;
  x: number;
  y: number;
  z: number;
  triggerEl: HTMLElement | null;
  isClosing: boolean;
}

export function getData(id: string): WindowContent | null {
  if (HEADER_WINDOWS[id]) return HEADER_WINDOWS[id];
  const d = DOCK.find((k) => k.id === id);
  if (d && d.win) return d.win;
  const e = EXPERIENCIA.find((k) => k.id === id);
  if (e && e.win) {
    return { ...e.win, logo: e.logo };
  }
  return null;
}

export function useWindowManager(desktopRef: React.RefObject<HTMLElement | null>) {
  const [windows, setWindows] = useState<OpenWindowState[]>([]);
  const zTopRef = useRef<number>(100);

  const focusWindow = useCallback((id: string) => {
    zTopRef.current += 1;
    const newZ = zTopRef.current;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, z: newZ } : w))
    );
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isClosing: true } : w))
    );

    setTimeout(() => {
      setWindows((prev) => {
        const closingWin = prev.find((w) => w.id === id);
        if (closingWin?.triggerEl) {
          try {
            closingWin.triggerEl.focus();
          } catch {
            // Ignorar si el elemento ya no está en el DOM
          }
        }
        return prev.filter((w) => w.id !== id);
      });
    }, 200);
  }, []);

  const openWindow = useCallback(
    (id: string, triggerEl?: HTMLElement | null) => {
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === id);
        if (existing) {
          zTopRef.current += 1;
          const newZ = zTopRef.current;
          return prev.map((w) =>
            w.id === id ? { ...w, z: newZ, isClosing: false } : w
          );
        }

        const data = getData(id);
        if (!data) return prev;

        zTopRef.current += 1;
        const newZ = zTopRef.current;
        let left = 0;
        let top = 0;

        if (typeof window !== 'undefined' && window.innerWidth > 860) {
          const desktop = desktopRef.current;
          const r = desktop ? desktop.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight, left: 0, top: 0 };
          const n = prev.filter((w) => !w.isClosing).length;
          left = r.width / 2 - 220 + n * 30;
          top = 110 + n * 28;

          if (triggerEl && (triggerEl.getAttribute('data-is-icon') === 'true' || triggerEl.classList.contains('icon') || triggerEl.className.includes('icon'))) {
            const t = triggerEl.getBoundingClientRect();
            left = Math.min(Math.max(t.left - r.left - 170, 24), r.width - 464);
            top = Math.min(Math.max(t.top - r.top - 40, 90), r.height - 320);
          }
        }

        const newWin: OpenWindowState = {
          id,
          data,
          x: left,
          y: top,
          z: newZ,
          triggerEl: triggerEl || null,
          isClosing: false,
        };

        return [...prev, newWin];
      });
    },
    [desktopRef]
  );

  const updateWindowPosition = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  }, []);

  // Escape key handler: cierra la última ventana abierta
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setWindows((prev) => {
          const activeWins = prev.filter((w) => !w.isClosing);
          if (activeWins.length === 0) return prev;
          const last = activeWins[activeWins.length - 1];
          // Usar timeout para animación de cierre
          setTimeout(() => {
            setWindows((p) => {
              if (last.triggerEl) {
                try {
                  last.triggerEl.focus();
                } catch {
                  // ignore
                }
              }
              return p.filter((w) => w.id !== last.id);
            });
          }, 200);
          return prev.map((w) => (w.id === last.id ? { ...w, isClosing: true } : w));
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const hasOpenWindows = windows.some((w) => !w.isClosing);

  return {
    windows,
    openWindow,
    closeWindow,
    focusWindow,
    updateWindowPosition,
    hasOpenWindows,
  };
}
