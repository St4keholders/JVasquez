import React from 'react';
import styles from '@/styles/menubar.module.css';

interface MenuBarProps {
  onOpenWindow: (id: string, triggerEl?: HTMLElement | null) => void;
}

export function MenuBar({ onOpenWindow }: MenuBarProps) {
  return (
    <header className={`${styles.menubar} glass`}>
      <div className={styles.brand}>
        <span className={styles.dot} />
        <span className={styles.brandText}>Juan Vásquez</span>
      </div>
      <button
        type="button"
        className={styles.btn}
        onClick={(e) => onOpenWindow('resumen', e.currentTarget)}
      >
        Resumen
      </button>
      <button
        type="button"
        className={styles.btn}
        onClick={(e) => onOpenWindow('contacto', e.currentTarget)}
      >
        Contacto
      </button>
    </header>
  );
}
