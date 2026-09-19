import { useEffect } from 'react';

export function useHeroHeight(desktopRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const desktop = desktopRef.current;
    if (!desktop) return;

    let lockedWidth = window.innerWidth;

    const lockHeroHeight = () => {
      if (!desktop) return;
      if (window.innerWidth <= 860) {
        desktop.style.height = `${window.innerHeight}px`;
      } else {
        desktop.style.height = '';
      }
    };

    lockHeroHeight();

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      if (window.innerWidth === lockedWidth) return;
      lockedWidth = window.innerWidth;
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        lockHeroHeight();
      }, 200);
    };

    const handleOrientationChange = () => {
      setTimeout(() => {
        lockedWidth = window.innerWidth;
        lockHeroHeight();
      }, 300);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, [desktopRef]);
}
