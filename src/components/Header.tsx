import React, { useEffect, useState } from 'react';
import {
  Menu,
  Moon,
  Sun,
  Wifi,
  WifiOff,
  Target,
  Maximize2,
  Minimize2,
  Download,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NAV_ITEMS } from './Sidebar';
import { usePwaInstall } from '../utils/useAppDisplay';

interface HeaderProps {
  onOpenMobile: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMobile,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const { activeTab, state, toggleTheme, setActiveTab } = useApp();
  const { canInstall, isStandalone, triggerInstall } = usePwaInstall();
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0];
  const todayMinutes =
    state.dailyActivity[state.dailyActivity.length - 1]?.minutes ?? 0;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          className={`inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 ${
            isFullscreen ? '' : 'lg:hidden'
          }`}
          aria-label="Mở menu điều hướng"
          title="Mở menu điều hướng"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-bold text-slate-900 dark:text-white sm:text-lg">
            {currentNav.label}
          </h1>
          <p className="hidden truncate text-xs text-slate-500 dark:text-slate-400 sm:block">
            {currentNav.shortDesc}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Install PWA App Button when browser offers install prompt */}
        {canInstall && !isStandalone && (
          <button
            type="button"
            onClick={() => void triggerInstall()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
            title="Cài đặt MATH MASTER 9 thành ứng dụng độc lập"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Cài App</span>
          </button>
        )}

        {/* Offline / Online pill */}
        <span
          className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium md:inline-flex ${
            isOnline
              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
              : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
          }`}
          title="Ứng dụng hỗ trợ học Offline sau khi tải dữ liệu"
        >
          {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
          {isOnline ? 'Sẵn sàng Offline' : 'Chế độ Offline'}
        </span>

        {/* Study time today */}
        <button
          type="button"
          onClick={() => setActiveTab('analytics')}
          className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-700 xl:inline-flex"
          title="Xem thống kê học tập"
        >
          <Target className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          Hôm nay: {todayMinutes} phút
        </button>

        {/* Fullscreen / Immersive toggle */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-sm transition ${
            isFullscreen
              ? 'border-blue-500 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:bg-blue-950/60 dark:text-blue-300'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
          aria-label={
            isFullscreen ? 'Thu nhỏ màn hình' : 'Phóng to tràn màn hình'
          }
          title={
            isFullscreen ? 'Thu nhỏ khỏi tràn màn hình' : 'Phóng to tràn màn hình'
          }
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-4 w-4" />
              <span className="hidden sm:inline">Thu nhỏ</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="hidden sm:inline">Tràn màn hình</span>
            </>
          )}
        </button>

        {/* Dark / Light Mode toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          aria-label="Chuyển đổi giao diện Sáng / Tối"
          title={
            state.settings.theme === 'dark'
              ? 'Chuyển sang Light Mode'
              : 'Chuyển sang Dark Mode'
          }
        >
          {state.settings.theme === 'dark' ? (
            <>
              <Sun className="h-4 w-4 text-amber-400" />
              <span className="hidden sm:inline">Sáng</span>
            </>
          ) : (
            <>
              <Moon className="h-4 w-4 text-blue-700" />
              <span className="hidden sm:inline">Tối</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
