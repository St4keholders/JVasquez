import React from 'react';
import styles from '@/styles/menubar.module.css';
import { CV_PDF } from '@/data/hero';

interface MenuBarProps {
  onOpenWindow: (id: string, triggerEl?: HTMLElement | null) => void;
}

export function MenuBar({ onOpenWindow }: MenuBarProps) {
  return (
    <header className={`${styles.menubar} glass`}>
      <div className={styles.brand}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.mark} src="/jv.svg" alt="" width={22} height={22} />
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
      <a className={`${styles.btn} ${styles.cta}`} href={CV_PDF} download>
        CV en PDF
      </a>
    </header>
  );
}
