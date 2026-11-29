import React from 'react';
import {
  BookOpen,
  Sigma,
  Bot,
  PenTool,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Trophy,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MathText } from '../components/MathText';

interface DashboardPageProps {
  totalFormulas: number;
  totalLessons: number;
  totalExercises: number;
  nextLessonTitle: string;
  nextLessonId: string;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  totalFormulas,
  totalLessons,
  totalExercises,
  nextLessonTitle,
  nextLessonId,
}) => {
  const { state, setActiveTab, openLesson } = useApp();

  const totalMinutes = state.dailyActivity.reduce((sum, d) => sum + d.minutes, 0);
  const activeDays = state.dailyActivity.filter((d) => d.minutes > 0).length;
  const accuracy =
    state.completedExerciseIds.length > 0
      ? Math.round(
          (state.correctExerciseIds.length / state.completedExerciseIds.length) * 100
        )
      : 0;
  const unresolvedWrong = state.wrongAnswers.filter((w) => !w.resolved).length;
  const latestExam = state.examHistory[0];

  const recent7 = state.dailyActivity.slice(-7);
  const maxMinutes = Math.max(30, ...recent7.map((d) => d.minutes));

  const lessonPct =
    totalLessons > 0
      ? Math.min(100, Math.round((state.completedLessonIds.length / totalLessons) * 100))
      : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-blue-900 to-blue-700 p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-blue-100">
              <Flame className="h-3.5 w-3.5 text-amber-300" />
              Chuỗi học tập: {activeDays} ngày tích cực • Luyện thi vào lớp 10
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Chào mừng {state.settings.studentName} trở lại MATH MASTER 9!
            </h2>
            <p className="text-sm text-blue-100/90 sm:text-base">
              Chinh phục toàn bộ kiến thức Toán lớp 9 từ căn bậc hai, hằng đẳng thức,
              hàm số đến hình học đường tròn — sẵn sàng đạt mục tiêu{' '}
              <span className="font-bold text-white">
                {state.settings.targetScore.toFixed(1)} điểm
              </span>{' '}
              kỳ thi tuyển sinh lớp 10.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => openLesson(nextLessonId)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-blue-900 shadow-sm transition hover:bg-blue-50"
              >
                Học tiếp: {nextLessonTitle}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('exam')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <FileCheck2 className="h-4 w-4" />
                Làm đề thi thử vào 10
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-[260px]">
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-xs">
              <div className="text-xs text-blue-200">Tiến độ bài giảng</div>
              <div className="mt-1 text-2xl font-extrabold">{lessonPct}%</div>
              <div className="mt-1 text-xs text-blue-100">
                {state.completedLessonIds.length}/{totalLessons} bài học
              </div>
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-xs">
              <div className="text-xs text-blue-200">Điểm thi gần nhất</div>
              <div className="mt-1 text-2xl font-extrabold">
                {latestExam ? latestExam.score.toFixed(1) : '--'}
              </div>
              <div className="mt-1 text-xs text-blue-100">
                {latestExam ? `${latestExam.mcqCorrect}/${latestExam.mcqTotal} câu đúng` : 'Chưa thi thử'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 KPI cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Công thức đã thuộc
            </span>
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <Sigma className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.learnedFormulaIds.length} / {totalFormulas}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Gồm 7 HĐT đáng nhớ & 11 biến đổi căn
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Bài tập đã làm
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.completedExerciseIds.length} / {totalExercises}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tỷ lệ chính xác: <strong className="text-emerald-600 dark:text-emerald-400">{accuracy}%</strong>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tổng thời gian học
            </span>
            <div className="rounded-xl bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalMinutes} phút
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tương đương {(totalMinutes / 60).toFixed(1)} giờ tích lũy
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Câu cần ôn lại
            </span>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
              <AlertCircle className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
            {unresolvedWrong} câu
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('analytics')}
            className="mt-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Xem danh sách câu làm sai →
          </button>
        </div>
      </section>

      {/* Main grid: Quick Actions + 7-day chart */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Quick Modules */}
        <div className="space-y-4 lg:col-span-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Trung tâm học nhanh
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setActiveTab('formulas')}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
            >
              <div>
                <div className="inline-flex rounded-xl bg-blue-50 p-2.5 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <Sigma className="h-5 w-5" />
                </div>
                <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Kho Công Thức Toán 9
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Đầy đủ 7 hằng đẳng thức đáng nhớ & 11 công thức biến đổi căn thức kèm
                  lỗi sai thường gặp và bài tập thực hành.
                </p>
              </div>
              <div className="mt-4 flex items-center text-xs font-bold text-blue-600 dark:text-blue-400">
                Mở kho công thức
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('tutor')}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
            >
              <div>
                <div className="inline-flex rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                  <Bot className="h-5 w-5" />
                </div>
                <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Gia Sư Giải Toán 7 Bước
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Nhập biểu thức hoặc phương trình, nhận lời giải chi tiết không bỏ bước
                  trung gian, mẹo làm nhanh và bài tương tự.
                </p>
              </div>
              <div className="mt-4 flex items-center text-xs font-bold text-blue-600 dark:text-blue-400">
                Hỏi gia sư ngay
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
            >
              <div>
                <div className="inline-flex rounded-xl bg-sky-50 p-2.5 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400">
                  <PenTool className="h-5 w-5" />
                </div>
                <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Ngân Hàng Luyện Tập
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  7 dạng toán trọng tâm với 4 cấp độ Dễ – Trung bình – Khá – Nâng cao.
                  Tích hợp nút Xem gợi ý và Xem lời giải từng bước.
                </p>
              </div>
              <div className="mt-4 flex items-center text-xs font-bold text-blue-600 dark:text-blue-400">
                Vào luyện tập
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('lessons')}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
            >
              <div>
                <div className="inline-flex rounded-xl bg-teal-50 p-2.5 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Kho Bài Giảng Lớp 9
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  14 chuyên đề bài giảng chuẩn kiến thức từ căn thức, hàm số bậc nhất,
                  hệ phương trình đến hình học đường tròn.
                </p>
              </div>
              <div className="mt-4 flex items-center text-xs font-bold text-blue-600 dark:text-blue-400">
                Xem danh sách bài giảng
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          </div>
        </div>

        {/* Weekly Mini Activity & Formula Highlight */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Thời gian học 7 ngày qua
              </h3>
              <button
                type="button"
                onClick={() => setActiveTab('analytics')}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Chi tiết
              </button>
            </div>
            <div className="mt-4 flex h-36 items-end justify-between gap-2">
              {recent7.map((day) => {
                const hPct = Math.max(8, Math.round((day.minutes / maxMinutes) * 100));
                const shortLabel = day.date.slice(5).replace('-', '/');
                return (
                  <div key={day.date} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      {day.minutes}p
                    </span>
                    <div className="flex h-24 w-full items-end justify-center rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                      <div
                        className="w-full rounded-md bg-gradient-to-t from-blue-700 to-sky-400 transition-all"
                        style={{ height: `${hPct}%` }}
                        title={`${day.date}: ${day.minutes} phút, ${day.exercisesCompleted} bài`}
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {shortLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900/60 dark:bg-blue-950/30">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300">
              <Trophy className="h-4 w-4" />
              Mẹo vàng thi vào 10
            </div>
            <div className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <MathText text="Luôn nhớ hằng đẳng thức căn thức $\sqrt{A^2} = |A|$ và xét dấu của $A$ trước khi phá trị tuyệt đối. Đây là lỗi hay gặp nhất ở Câu 1 đề thi tuyển sinh!" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
