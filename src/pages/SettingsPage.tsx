import React, { useRef, useState } from 'react';
import {
  User,
  Moon,
  Sun,
  Download,
  Upload,
  RotateCcw,
  Trash2,
  Cpu,
  HardDrive,
  CheckCircle2,
  AlertTriangle,
  Smartphone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePwaInstall } from '../utils/useAppDisplay';

export const SettingsPage: React.FC = () => {
  const {
    state,
    updateSettings,
    exportAllData,
    importAllData,
    resetToSampleData,
    clearAllProgress,
  } = useApp();
  const { canInstall, isStandalone, triggerInstall } = usePwaInstall();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const storageBytes = new Blob([JSON.stringify(state)]).size;

  const handleDownloadBackup = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `math-master-9-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage({
      type: 'ok',
      text: 'Đã xuất tệp sao lưu dữ liệu học tập (.json) thành công!',
    });
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importAllData(String(reader.result ?? ''));
      setStatusMessage({
        type: result.ok ? 'ok' : 'err',
        text: result.message,
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {statusMessage && (
        <div
          className={`flex items-center gap-2 rounded-2xl border p-4 text-sm font-semibold ${
            statusMessage.type === 'ok'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
              : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
          }`}
        >
          {statusMessage.type === 'ok' ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-rose-600" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Profile Settings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
          <User className="h-5 w-5 text-blue-600" />
          Hồ sơ học tập cá nhân (Không cần đăng nhập)
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Tên học sinh
            </label>
            <input
              type="text"
              value={state.settings.studentName}
              onChange={(e) => updateSettings({ studentName: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Trường THPT mục tiêu
            </label>
            <input
              type="text"
              value={state.settings.targetSchool}
              onChange={(e) => updateSettings({ targetSchool: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Mục tiêu điểm Toán vào 10
            </label>
            <input
              type="number"
              min={5}
              max={10}
              step={0.5}
              value={state.settings.targetScore}
              onChange={(e) =>
                updateSettings({
                  targetScore: Math.min(10, Math.max(1, Number(e.target.value) || 8)),
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>
      </section>

      {/* Appearance & Performance */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
          <Cpu className="h-5 w-5 text-blue-600" />
          Giao diện & Tối ưu hiệu năng
        </h3>

        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Chế độ màu sắc (Light / Dark Mode)
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Chuyển đổi giao diện sáng ban ngày hoặc tối dịu mắt ban đêm.
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => updateSettings({ theme: 'light' })}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                  state.settings.theme === 'light'
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <Sun className="h-4 w-4" />
                Light Mode
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ theme: 'dark' })}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                  state.settings.theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <Moon className="h-4 w-4" />
                Dark Mode
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Kích thước công thức Toán học (KaTeX)
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Phóng to các biểu thức căn thức và phân số cho dễ đọc hơn.
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => updateSettings({ mathScale: 'normal' })}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                  state.settings.mathScale === 'normal'
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                Tiêu chuẩn
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ mathScale: 'large' })}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                  state.settings.mathScale === 'large'
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                Cỡ lớn (+22%)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Chế độ tối ưu cho máy cấu hình thấp
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Tắt hiệu ứng chuyển động và làm mờ nền để tiết kiệm CPU/RAM.
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({ lowPowerMode: !state.settings.lowPowerMode })
              }
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                state.settings.lowPowerMode
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {state.settings.lowPowerMode ? 'Đang bật (Siêu nhẹ)' : 'Đang tắt'}
            </button>
          </div>
        </div>
      </section>

      {/* Install as Standalone App (PWA) */}
      <section className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/80 to-white p-6 shadow-xs dark:border-blue-900/60 dark:from-blue-950/30 dark:to-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
              <Smartphone className="h-5 w-5 text-blue-600" />
              Cài đặt thành Ứng dụng độc lập (App trên Tablet / Điện thoại / PC)
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Cài đặt MATH MASTER 9 như một app riêng biệt ngoài màn hình chính — mở tràn màn hình, không có thanh tab của Chrome và học Offline hoàn toàn.
            </p>
          </div>

          {isStandalone ? (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 px-3.5 py-2 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Đang mở ở chế độ App độc lập
            </span>
          ) : canInstall ? (
            <button
              type="button"
              onClick={() => void triggerInstall()}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
            >
              <Download className="h-4 w-4" />
              Cài đặt ứng dụng ngay
            </button>
          ) : (
            <span className="rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-blue-800 dark:border-blue-800 dark:bg-slate-800 dark:text-blue-200">
              Mở menu trình duyệt (⋮ hoặc Chia sẻ) → Chọn &quot;Cài đặt ứng dụng / Add to Home Screen&quot;
            </span>
          )}
        </div>
      </section>

      {/* Data Backup & Storage */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <HardDrive className="h-5 w-5 text-blue-600" />
            Lưu trữ Offline & Đồng bộ dữ liệu
          </h3>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            Dung lượng đã dùng: {(storageBytes / 1024).toFixed(1)} KB (LocalStorage)
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Toàn bộ tiến độ học, bài thi, công thức và bài tập tự thêm được lưu tự động trên trình duyệt, không bị mất khi tải lại trang. Bạn có thể xuất file JSON để sao lưu hoặc chuyển sang thiết bị khác.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            <Download className="h-4 w-4" />
            Xuất file sao lưu (.json)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Upload className="h-4 w-4" />
            Nhập dữ liệu từ file (.json)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={handleImportFile}
          />

          <button
            type="button"
            onClick={() => {
              resetToSampleData();
              setConfirmClear(false);
              setStatusMessage({
                type: 'ok',
                text: 'Đã khôi phục bộ dữ liệu mẫu thực tế ban đầu!',
              });
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
          >
            <RotateCcw className="h-4 w-4" />
            Khôi phục dữ liệu mẫu
          </button>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <Trash2 className="h-4 w-4" />
              Bắt đầu lại từ 0
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-rose-400 bg-rose-50 px-3 py-1.5 dark:border-rose-800 dark:bg-rose-950/60">
              <span className="text-xs font-bold text-rose-800 dark:text-rose-200">
                Chắc chắn xóa hết tiến độ?
              </span>
              <button
                type="button"
                onClick={() => {
                  clearAllProgress();
                  setConfirmClear(false);
                  setStatusMessage({
                    type: 'ok',
                    text: 'Đã đặt lại toàn bộ tiến độ học tập về 0.',
                  });
                }}
                className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-bold text-white hover:bg-rose-700"
              >
                Xác nhận
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
