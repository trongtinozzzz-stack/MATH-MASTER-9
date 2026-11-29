import React, { useEffect, useState, useCallback } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useApp } from '../context/AppContext';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { activeTab } = useApp();

  useEffect(() => {
    const syncFullscreen = () => {
      const nativeFs = Boolean(
        document.fullscreenElement || document.webkitFullscreenElement
      );
      setIsFullscreen(nativeFs);
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const nativeFs = Boolean(
      document.fullscreenElement || document.webkitFullscreenElement
    );

    if (isFullscreen || nativeFs) {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        }
      } catch {
        // Fallback immersive state already turned off
      }
      return;
    }

    setIsFullscreen(true);
    try {
      const root = document.documentElement;
      if (root.requestFullscreen) {
        await root.requestFullscreen();
      } else if (root.webkitRequestFullscreen) {
        await root.webkitRequestFullscreen();
      }
    } catch {
      // On browsers that block native fullscreen (e.g. iPhone Safari), CSS expanded immersive mode stays active
    }
  }, [isFullscreen]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        immersive={isFullscreen}
      />

      <div
        className={`flex min-h-screen flex-col transition-all duration-200 ${
          isFullscreen ? 'pl-0' : collapsed ? 'lg:pl-20' : 'lg:pl-72'
        }`}
      >
        <Header
          onOpenMobile={() => setMobileOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => void handleToggleFullscreen()}
        />

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <div
            key={activeTab}
            className={`page-enter mx-auto ${isFullscreen ? 'max-w-full' : 'max-w-7xl'}`}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
