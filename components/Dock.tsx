import React from 'react';
import { DOCK } from '@/data/cv';
import { AppIcon } from '@/components/icons';
import styles from '@/styles/dock.module.css';

interface DockProps {
  onOpenWindow: (id: string, triggerEl?: HTMLElement | null) => void;
}

export function Dock({ onOpenWindow }: DockProps) {
  return (
    <nav className={`${styles.dock} glass`} id="dock" aria-label="Habilidades y perfil">
      {DOCK.map((item, idx) => {
        if (item.sep) {
          return <span key={`sep-${idx}`} className={styles.sep} />;
        }

        if (!item.id || !item.name || !item.icon) return null;

        return (
          <button
            key={item.id}
            type="button"
            className={styles.item}
            style={{ '--tile': item.tile } as React.CSSProperties}
            data-open={item.id}
            aria-label={item.name}
            onClick={(e) => onOpenWindow(item.id!, e.currentTarget)}
          >
            <AppIcon name={item.icon} />
            <span className={styles.tip}>{item.name}</span>
          </button>
        );
      })}
    </nav>
  );
}
