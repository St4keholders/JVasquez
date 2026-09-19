import React from 'react';
import { OpenWindowState } from '@/hooks/useWindowManager';
import { Window } from '@/components/Window';

interface WindowManagerProps {
  windows: OpenWindowState[];
  desktopRef: React.RefObject<HTMLElement | null>;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onUpdatePosition: (id: string, x: number, y: number) => void;
}

export function WindowManager({
  windows,
  desktopRef,
  onClose,
  onFocus,
  onUpdatePosition,
}: WindowManagerProps) {
  return (
    <>
      {windows.map((win) => (
        <Window
          key={win.id}
          win={win}
          desktopRef={desktopRef}
          onClose={onClose}
          onFocus={onFocus}
          onUpdatePosition={onUpdatePosition}
        />
      ))}
    </>
  );
}
