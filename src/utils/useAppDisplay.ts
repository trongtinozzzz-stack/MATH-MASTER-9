import { useEffect, useState, useCallback } from 'react';

export function usePwaInstall() {
  const [canInstall, setCanInstall] = useState<boolean>(
    () => typeof window !== 'undefined' && Boolean(window.__mm9InstallPrompt)
  );
  const [isStandalone, setIsStandalone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const nav = navigator as Navigator & { standalone?: boolean };
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      nav.standalone === true
    );
  });

  useEffect(() => {
    const onReady = () => setCanInstall(Boolean(window.__mm9InstallPrompt));
    const onInstalled = () => {
      setCanInstall(false);
      setIsStandalone(true);
    };

    const media = window.matchMedia('(display-mode: standalone)');
    const onMediaChange = (e: MediaQueryListEvent) => setIsStandalone(e.matches);

    window.addEventListener('mm9-install-ready', onReady);
    window.addEventListener('mm9-app-installed', onInstalled);
    media.addEventListener?.('change', onMediaChange);

    return () => {
      window.removeEventListener('mm9-install-ready', onReady);
      window.removeEventListener('mm9-app-installed', onInstalled);
      media.removeEventListener?.('change', onMediaChange);
    };
  }, []);

  const triggerInstall = useCallback(async (): Promise<
    'accepted' | 'dismissed' | 'unavailable'
  > => {
    const promptEvent = window.__mm9InstallPrompt;
    if (!promptEvent) return 'unavailable';
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === 'accepted') {
      window.__mm9InstallPrompt = null;
      setCanInstall(false);
    }
    return choice.outcome;
  }, []);

  return { canInstall, isStandalone, triggerInstall };
}
