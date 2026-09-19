import React, { useRef } from 'react';
import Image from 'next/image';
import { EXPERIENCIA } from '@/data/cv';
import { AppIcon } from '@/components/icons';
import { useMarquee } from '@/hooks/useMarquee';
import styles from '@/styles/ribbon.module.css';

interface RibbonProps {
  onOpenWindow: (id: string, triggerEl?: HTMLElement | null) => void;
  isPausedExternal?: boolean;
}

// 4 repeticiones garantizan cubrir holgadamente > 2 anchos de pantalla móvil
const REPEATED_SETS = [0, 1, 2, 3];

export function Ribbon({ onOpenWindow, isPausedExternal = false }: RibbonProps) {
  const ribbonRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useMarquee({
    ribbonRef,
    trackRef,
    isPausedExternal,
    pausedClass: styles.isPaused,
  });

  return (
    <nav
      ref={ribbonRef}
      className={styles.ribbon}
      id="ribbon"
      aria-label="Experiencia laboral"
    >
      <div ref={trackRef} className={styles.track} id="ribbonTrack">
        {REPEATED_SETS.flatMap((setIndex) =>
          EXPERIENCIA.map((item) => (
            <button
              key={`${setIndex}-${item.id}`}
              type="button"
              className={styles.item}
              data-open={item.id}
              onClick={(e) => onOpenWindow(item.id, e.currentTarget)}
            >
              {item.logo ? (
                <span
                  className={`${styles.ico} ${styles.icoLogo}`}
                  style={{ '--tile': item.tile } as React.CSSProperties}
                >
                  <Image
                    src={item.logo}
                    alt=""
                    fill
                    sizes="26px"
                    style={{ objectFit: 'cover' }}
                  />
                </span>
              ) : (
                <span
                  className={styles.ico}
                  style={{ '--tile': item.tile } as React.CSSProperties}
                >
                  {item.icon && <AppIcon name={item.icon} />}
                </span>
              )}
              <span>{item.label}</span>
            </button>
          ))
        )}
      </div>
    </nav>
  );
}
