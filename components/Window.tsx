import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { OpenWindowState } from '@/hooks/useWindowManager';
import { AppIcon } from '@/components/icons';
import styles from '@/styles/window.module.css';

interface WindowProps {
  win: OpenWindowState;
  desktopRef: React.RefObject<HTMLElement | null>;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onUpdatePosition: (id: string, x: number, y: number) => void;
}

const LINK_LABEL: Record<string, string> = {
  web: 'Visitar sitio',
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
};

export function Window({
  win,
  desktopRef,
  onClose,
  onFocus,
  onUpdatePosition,
}: WindowProps) {
  const windowRef = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLElement | null>(null);
  const dragInfoRef = useRef<{
    dragging: boolean;
    sx: number;
    sy: number;
    ox: number;
    oy: number;
  }>({
    dragging: false,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
  });

  // Inicializar coordenadas en estilo inline (solo escritorio)
  useEffect(() => {
    const w = windowRef.current;
    if (!w) return;
    if (typeof window !== 'undefined' && window.innerWidth > 860) {
      w.style.left = `${win.x}px`;
      w.style.top = `${win.y}px`;
    }
  }, [win.x, win.y]);

  useEffect(() => {
    const bar = barRef.current;
    const w = windowRef.current;
    if (!bar || !w) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (window.innerWidth <= 860) return;
      // REGLA CRÍTICA: no iniciar arrastre si el click es en el botón de cierre
      const target = e.target as HTMLElement | null;
      if (target?.closest(`.${styles.closeBtn}`)) {
        return;
      }

      dragInfoRef.current = {
        dragging: true,
        sx: e.clientX,
        sy: e.clientY,
        ox: parseFloat(w.style.left) || win.x,
        oy: parseFloat(w.style.top) || win.y,
      };

      try {
        bar.setPointerCapture(e.pointerId);
      } catch {
        // En caso de que el pointerId ya no sea válido
      }
      onFocus(win.id);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!dragInfoRef.current.dragging || !w) return;
      const desktop = desktopRef.current;
      const r = desktop
        ? desktop.getBoundingClientRect()
        : { width: window.innerWidth, height: window.innerHeight };

      const { sx, sy, ox, oy } = dragInfoRef.current;
      const nx = Math.min(Math.max(ox + e.clientX - sx, 8), r.width - w.offsetWidth - 8);
      const ny = Math.min(Math.max(oy + e.clientY - sy, 8), r.height - 60);

      w.style.left = `${nx}px`;
      w.style.top = `${ny}px`;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (dragInfoRef.current.dragging) {
        dragInfoRef.current.dragging = false;
        try {
          if (bar.hasPointerCapture(e.pointerId)) {
            bar.releasePointerCapture(e.pointerId);
          }
        } catch {
          // ignore
        }
        if (w) {
          const fx = parseFloat(w.style.left) || win.x;
          const fy = parseFloat(w.style.top) || win.y;
          onUpdatePosition(win.id, fx, fy);
        }
      }
    };

    bar.addEventListener('pointerdown', handlePointerDown);
    bar.addEventListener('pointermove', handlePointerMove);
    bar.addEventListener('pointerup', handlePointerUp);
    bar.addEventListener('pointercancel', handlePointerUp);

    return () => {
      bar.removeEventListener('pointerdown', handlePointerDown);
      bar.removeEventListener('pointermove', handlePointerMove);
      bar.removeEventListener('pointerup', handlePointerUp);
      bar.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [desktopRef, win.id, win.x, win.y, onFocus, onUpdatePosition]);

  const { data } = win;

  return (
    <article
      ref={windowRef}
      className={`${styles.window} ${win.isClosing ? styles.isClosing : ''}`}
      style={{ zIndex: win.z }}
      role="dialog"
      aria-label={data.title}
      onPointerDown={() => onFocus(win.id)}
    >
      <header ref={barRef} className={styles.bar}>
        <span className={styles.title}>{data.title}</span>
        <button
          type="button"
          className={styles.closeBtn}
          aria-label={`Cerrar ${data.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onClose(win.id);
          }}
        >
          <AppIcon name="close" />
        </button>
      </header>

      <div className={styles.body}>
        {data.logo && (
          <div className="w-logo">
            <Image
              src={data.logo}
              alt=""
              width={58}
              height={58}
              style={{ objectFit: 'cover' }}
            />
          </div>
        )}
        <p className="w-eyebrow">{data.eyebrow}</p>
        <h3 className="w-title">{data.heading}</h3>
        <p className="w-meta">{data.meta}</p>
        <div
          className="w-body"
          dangerouslySetInnerHTML={{ __html: data.body }}
        />

        {data.links && data.links.length > 0 && (
          <div className="w-links">
            {data.links.map((link, i) => (
              <a
                key={i}
                className="w-link"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${LINK_LABEL[link.type] || 'Enlace'}: ${link.label}`}
              >
                <AppIcon name={link.type === 'web' ? 'link' : link.type} />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
