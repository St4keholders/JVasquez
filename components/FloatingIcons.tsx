import React from 'react';
import Image from 'next/image';
import { EXPERIENCIA } from '@/data/cv';
import { AppIcon } from '@/components/icons';
import styles from '@/styles/icons.module.css';

interface FloatingIconsProps {
  onOpenWindow: (id: string, triggerEl?: HTMLElement | null) => void;
}

export function FloatingIcons({ onOpenWindow }: FloatingIconsProps) {
  return (
    <div className={styles.icons} id="icons">
      {EXPERIENCIA.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`${styles.icon} ${item.mobile ? styles.iconMobile : ''}`}
          style={
            {
              '--x': item.x,
              '--y': item.y,
              '--xm': item.xm ?? '',
              '--ym': item.ym ?? '',
            } as React.CSSProperties
          }
          data-open={item.id}
          data-is-icon="true"
          onClick={(e) => onOpenWindow(item.id, e.currentTarget)}
        >
          {item.logo ? (
            <span
              className={`${styles.tile} ${styles.tileLogo}`}
              style={{ '--tile': item.tile } as React.CSSProperties}
            >
              <Image
                src={item.logo}
                alt=""
                fill
                sizes="(max-width: 860px) 44px, 56px"
                style={{ objectFit: 'cover' }}
              />
            </span>
          ) : (
            <span
              className={styles.tile}
              style={{ '--tile': item.tile } as React.CSSProperties}
            >
              {item.icon && <AppIcon name={item.icon} />}
            </span>
          )}
          <span className={styles.label}>{item.label}</span>
          <span className={styles.years}>{item.tag}</span>
        </button>
      ))}
    </div>
  );
}
