import React from 'react';
import {
  LayoutDashboard,
  Map,
  Sigma,
  BookOpen,
  Bot,
  PenTool,
  FileCheck2,
  BarChart3,
  Settings,
  X,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';
import { NavTab } from '../types';
import { useApp } from '../context/AppContext';

export interface NavItemConfig {
  id: NavTab;
  label: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Trang chủ', shortDesc: 'Tổng quan học tập', icon: LayoutDashboard },
  { id: 'roadmap', label: 'Lộ trình học', shortDesc: '5 chặng vào lớp 10', icon: Map },
  { id: 'formulas', label: 'Kho công thức', shortDesc: '7 HĐT & 11 căn thức', icon: Sigma },
  { id: 'lessons', label: 'Bài giảng', shortDesc: '14+ chuyên đề trọng tâm', icon: BookOpen },
  { id: 'tutor', label: 'Gia sư giải Toán', shortDesc: 'Giải chi tiết 7 bước', icon: Bot },
  { id: 'practice', label: 'Luyện tập', shortDesc: '4 cấp độ từ Dễ - Nâng cao', icon: PenTool },
  { id: 'exam', label: 'Thi thử vào 10', shortDesc: 'Đề 45p, 60p, 90p & Tổng hợp', icon: FileCheck2 },
  { id: 'analytics', label: 'Thống kê học tập', shortDesc: 'Biểu đồ ngày & tuần', icon: BarChart3 },
  { id: 'settings', label: 'Cài đặt', shortDesc: 'Giao diện & sao lưu', icon: Settings },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  immersive?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  onCloseMobile,
  collapsed,
  onToggleCollapse,
  immersive = false,
}) => {
  const { activeTab, setActiveTab, state } = useApp();

  const handleSelect = (id: NavTab) => {
    setActiveTab(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile / Fullscreen overlay */}
      {mobileOpen && (
        <div
          className={`fixed inset-0 z-40 bg-slate-950/60 ${immersive ? '' : 'lg:hidden'}`}
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-slate-900 text-white shadow-xl transition-all duration-200 dark:bg-slate-950 dark:border-r dark:border-slate-800 ${
          collapsed ? 'lg:w-20' : 'lg:w-72'
        } w-72 ${
          mobileOpen
            ? 'translate-x-0'
            : immersive
            ? '-translate-x-full'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-md shadow-blue-600/30">
              <GraduationCap className="h-6 w-6" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate text-sm font-extrabold tracking-wide text-white">
                  MATH MASTER 9
                </div>
                <div className="truncate text-[11px] font-medium text-blue-300">
                  Hệ thống học Toán thông minh
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            className={`rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white ${
              immersive ? '' : 'lg:hidden'
            }`}
            aria-label="Đóng menu"
          >
            <X className="h-5 w-5" />
          </button>

          {!immersive && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:inline-flex"
              aria-label={collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
              title={collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                title={collapsed ? item.label : undefined}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-700/30'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                } ${collapsed ? 'justify-center px-2' : ''}`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    isActive ? 'text-white' : 'text-blue-400 group-hover:text-blue-300'
                  }`}
                />
                {!collapsed && (
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold">
                        {idx + 1}. {item.label}
                      </span>
                    </div>
                    <div
                      className={`truncate text-[11px] ${
                        isActive ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      {item.shortDesc}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer student target badge */}
        {!collapsed && (
          <div className="border-t border-slate-800/80 p-3">
            <div className="rounded-xl bg-slate-800/70 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-blue-300">Mục tiêu vào lớp 10</span>
                <span className="rounded-full bg-blue-600/30 px-2 py-0.5 font-bold text-blue-200">
                  {state.settings.targetScore.toFixed(1)}đ
                </span>
              </div>
              <p className="mt-1 truncate text-xs text-slate-300">
                {state.settings.studentName}
              </p>
              <p className="truncate text-[11px] text-slate-400">
                {state.settings.targetSchool}
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
