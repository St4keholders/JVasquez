'use client';

import React, { useRef } from 'react';
import { HeroLayers } from '@/components/HeroLayers';
import { MenuBar } from '@/components/MenuBar';
import { Ribbon } from '@/components/Ribbon';
import { FloatingIcons } from '@/components/FloatingIcons';
import { Dock } from '@/components/Dock';
import { WindowManager } from '@/components/WindowManager';
import { useSpotlight } from '@/hooks/useSpotlight';
import { useHeroHeight } from '@/hooks/useHeroHeight';
import { useWindowManager } from '@/hooks/useWindowManager';
import styles from '@/styles/desktop.module.css';

export function Desktop() {
  const desktopRef = useRef<HTMLElement | null>(null);
  const sharpRef = useRef<HTMLDivElement | null>(null);

  useSpotlight(desktopRef, sharpRef, styles.isPointing);
  useHeroHeight(desktopRef);

  const {
    windows,
    openWindow,
    closeWindow,
    focusWindow,
    updateWindowPosition,
    hasOpenWindows,
  } = useWindowManager(desktopRef);

  return (
    <main ref={desktopRef} className={styles.desktop} id="desktop">
      <HeroLayers sharpRef={sharpRef} />
      <MenuBar onOpenWindow={openWindow} />
      <Ribbon onOpenWindow={openWindow} isPausedExternal={hasOpenWindows} />
      <FloatingIcons onOpenWindow={openWindow} />
      <Dock onOpenWindow={openWindow} />
      <WindowManager
        windows={windows}
        desktopRef={desktopRef}
        onClose={closeWindow}
        onFocus={focusWindow}
        onUpdatePosition={updateWindowPosition}
      />
    </main>
  );
}
