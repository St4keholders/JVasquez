import React from 'react';
import styles from '@/styles/desktop.module.css';

interface HeroLayersProps {
  sharpRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroLayers({ sharpRef }: HeroLayersProps) {
  return (
    <>
      <div className={`${styles.layer} ${styles.layerBlur}`} />
      <div
        ref={sharpRef}
        id="sharpLayer"
        className={`${styles.layer} ${styles.layerSharp}`}
      />
      <div className={`${styles.layer} ${styles.layerVignette}`} />
    </>
  );
}
