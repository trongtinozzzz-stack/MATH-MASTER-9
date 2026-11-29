import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Sigma,
  PenTool,
  Trophy,
  Clock,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEFAULT_LESSONS } from '../data/lessons';
import { DEFAULT_FORMULAS } from '../data/formulas';
import { DEFAULT_EXERCISES } from '../data/exercises';
import { MathText } from '../components/MathText';

function getIsoWeekLabel(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  const day = d.getDay() || 7;
  const monday = new Date(d);
  monday.setDate(d.getDate() - day + 1);
  const dd = String(monday.getDate()).padStart(2, '0');
  const mm = String(monday.getMonth() + 1).padStart(2, '0');
  return `Tuần ${dd}/${mm}`;
}

export const AnalyticsPage: React.FC = () => {
  const { state, resolveWrongAnswer, setActiveTab } = useApp();
  const [chartMode, setChartMode] = useState<'daily' | 'weekly'>('daily');

  const allLessons = [...DEFAULT_LESSONS, ...state.customLessons];
  const allFormulas = [...DEFAULT_FORMULAS, ...state.customFormulas];
  const allExercises = [...DEFAULT_EXERCISES, ...state.customExercises];

  const totalMinutes = state.dailyActivity.reduce((s, d) => s + d.minutes, 0);
  const accuracy =
    state.completedExerciseIds.length > 0
      ? Math.round(
          (state.correctExerciseIds.length / state.completedExerciseIds.length) * 100
        )
      : 0;

  const avgExamScore =
    state.examHistory.length > 0
      ? state.examHistory.reduce((s, e) => s + e.score, 0) / state.examHistory.length
      : 0;
  const bestExamScore =
    state.examHistory.length > 0
      ? Math.max(...state.examHistory.map((e) => e.score))
      : 0;

  const chartData = useMemo(() => {
    if (chartMode === 'daily') {
      return state.dailyActivity.slice(-7).map((d) => ({
        label: d.date.slice(5).replace('-', '/'),
        minutes: d.minutes,
        exercises: d.exercisesCompleted,
        correct: d.correctCount,
      }));
    }

    const weekMap = new Map<
      string,
      { label: string; minutes: number; exercises: number; correct: number }
    >();
    state.dailyActivity.forEach((d) => {
      const wk = getIsoWeekLabel(d.date);
      const prev = weekMap.get(wk) ?? {
        label: wk,
        minutes: 0,
        exercises: 0,
        correct: 0,
      };
      weekMap.set(wk, {
        label: wk,
        minutes: prev.minutes + d.minutes,
        exercises: prev.exercises + d.exercisesCompleted,
        correct: prev.correct + d.correctCount,
      });
    });
    return Array.from(weekMap.values()).slice(-6);
  }, [chartMode, state.dailyActivity]);

  const maxMinutes = Math.max(30, ...chartData.map((d) => d.minutes));
  const maxExercises = Math.max(5, ...chartData.map((d) => d.exercises));

  const unresolvedWrongs = state.wrongAnswers.filter((w) => !w.resolved);
  const resolvedWrongs = state.wrongAnswers.filter((w) => w.resolved);

  // Score chart points (chronological)
  const scoreSeries = useMemo(
    () => [...state.examHistory].reverse().slice(-8),
    [state.examHistory]
  );

  return (
    <div className="space-y-6">
      {/* Top 6 Metrics Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Bài học đã hoàn thành</span>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.completedLessonIds.length} / {allLessons.length}
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{
                width: `${Math.min(
                  100,
                  Math.round((state.completedLessonIds.length / Math.max(1, allLessons.length)) * 100)
                )}%`,
              }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Công thức đã thuộc</span>
            <Sigma className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.learnedFormulaIds.length} / {allFormulas.length}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            HĐT: {state.learnedFormulaIds.filter((id) => id.startsWith('hdt-')).length}/7 •
            Căn thức: {state.learnedFormulaIds.filter((id) => id.startsWith('rad-')).length}/11
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Bài tập & Độ chính xác</span>
            <PenTool className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.completedExerciseIds.length} / {allExercises.length}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Làm đúng {state.correctExerciseIds.length} bài ({accuracy}%)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Điểm thi thử</span>
            <Trophy className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.examHistory.length > 0 ? `${avgExamScore.toFixed(1)}đ (TB)` : '--'}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Cao nhất: {state.examHistory.length > 0 ? `${bestExamScore.toFixed(1)}đ` : '--'} •{' '}
            {state.examHistory.length} lượt thi
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Tổng thời gian học</span>
            <Clock className="h-4 w-4 text-sky-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalMinutes} phút
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tự động ghi nhận khi bạn học trên hệ thống
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Câu trả lời sai</span>
            <AlertCircle className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {unresolvedWrongs.length} chưa ôn
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Đã khắc phục: {resolvedWrongs.length} câu
          </p>
        </div>
      </section>

      {/* Progress Charts: Daily & Weekly */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Biểu đồ tiến độ học tập
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Thời gian học (phút) và số bài tập hoàn thành
              </p>
            </div>

            <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setChartMode('daily')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  chartMode === 'daily'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                Theo ngày
              </button>
              <button
                type="button"
                onClick={() => setChartMode('weekly')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  chartMode === 'weekly'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                Theo tuần
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <span className="h-3 w-3 rounded bg-blue-600" /> Thời gian học (phút)
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <span className="h-3 w-3 rounded bg-sky-400" /> Số bài tập đã làm
            </span>
          </div>

          {/* Crisp SVG/Flex Dual Bar Chart */}
          <div className="mt-4 flex h-56 items-end justify-between gap-3 border-b border-slate-200 pb-2 dark:border-slate-800">
            {chartData.map((d) => {
              const minH = Math.max(6, Math.round((d.minutes / maxMinutes) * 100));
              const exH = Math.max(6, Math.round((d.exercises / maxExercises) * 100));
              return (
                <div
                  key={d.label}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex h-44 w-full items-end justify-center gap-1.5 px-1">
                    <div className="flex h-full flex-1 flex-col items-center justify-end">
                      <span className="mb-1 text-[10px] font-bold text-blue-700 dark:text-blue-400">
                        {d.minutes}p
                      </span>
                      <div
                        className="w-full max-w-[24px] rounded-t-lg bg-gradient-to-t from-blue-700 to-blue-500 transition-all"
                        style={{ height: `${minH}%` }}
                        title={`${d.label}: ${d.minutes} phút`}
                      />
                    </div>
                    <div className="flex h-full flex-1 flex-col items-center justify-end">
                      <span className="mb-1 text-[10px] font-bold text-sky-600 dark:text-sky-400">
                        {d.exercises}b
                      </span>
                      <div
                        className="w-full max-w-[24px] rounded-t-lg bg-gradient-to-t from-sky-500 to-cyan-300 transition-all"
                        style={{ height: `${exH}%` }}
                        title={`${d.label}: ${d.exercises} bài (đúng ${d.correct})`}
                      />
                    </div>
                  </div>
                  <span className="truncate text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Score Trend SVG Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-4">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
            Biểu đồ điểm thi thử
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Mục tiêu: {state.settings.targetScore.toFixed(1)} điểm
          </p>

          {scoreSeries.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-700">
              Chưa có lượt thi thử nào. Hãy vào mục Thi thử vào 10 để làm bài kiểm tra đầu tiên!
            </div>
          ) : (
            <div className="mt-4">
              <svg viewBox="0 0 280 150" className="h-44 w-full overflow-visible">
                {/* Horizontal grid lines */}
                {[0, 2.5, 5, 7.5, 10].map((val) => {
                  const y = 130 - (val / 10) * 110;
                  return (
                    <g key={val}>
                      <line
                        x1="28"
                        y1={y}
                        x2="270"
                        y2={y}
                        stroke="currentColor"
                        className="text-slate-200 dark:text-slate-800"
                        strokeDasharray="3 3"
                      />
                      <text
                        x="22"
                        y={y + 3}
                        textAnchor="end"
                        className="fill-slate-400 text-[9px]"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Polyline */}
                {scoreSeries.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={scoreSeries
                      .map((s, idx) => {
                        const x =
                          40 +
                          (idx / Math.max(1, scoreSeries.length - 1)) * 215;
                        const y = 130 - (s.score / 10) * 110;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}

                {/* Data nodes */}
                {scoreSeries.map((s, idx) => {
                  const x =
                    scoreSeries.length === 1
                      ? 145
                      : 40 + (idx / (scoreSeries.length - 1)) * 215;
                  const y = 130 - (s.score / 10) * 110;
                  return (
                    <g key={s.id}>
                      <circle cx={x} cy={y} r="4.5" fill="#2563eb" stroke="#fff" strokeWidth="1.5" />
                      <text
                        x={x}
                        y={y - 9}
                        textAnchor="middle"
                        className="fill-blue-700 text-[10px] font-bold dark:fill-blue-300"
                      >
                        {s.score.toFixed(1)}
                      </text>
                      <text
                        x={x}
                        y="146"
                        textAnchor="middle"
                        className="fill-slate-400 text-[9px]"
                      >
                        Lần {idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>
      </section>

      {/* Wrong Answers Log */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Nhật ký câu trả lời sai cần khắc phục ({unresolvedWrongs.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hệ thống tự động ghi lại các câu làm chưa đúng khi Luyện tập hoặc Thi thử để bạn ôn lại chính xác lỗ hổng kiến thức.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('practice')}
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            Luyện tập khắc phục ngay
          </button>
        </div>

        {state.wrongAnswers.length === 0 ? (
          <div className="mt-4 rounded-xl bg-emerald-50 p-5 text-center text-sm font-semibold text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
            Tuyệt vời! Hiện chưa có câu trả lời sai nào trong danh sách cần ôn.
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {state.wrongAnswers.slice(0, 15).map((w) => (
              <div
                key={w.id}
                className={`flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${
                  w.resolved
                    ? 'border-emerald-200 bg-emerald-50/30 opacity-75 dark:border-emerald-900/40 dark:bg-emerald-950/15'
                    : 'border-amber-200 bg-amber-50/40 dark:border-amber-900/50 dark:bg-amber-950/20'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="rounded bg-slate-200 px-2 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {w.source === 'exam' ? 'Thi thử' : 'Luyện tập'}
                    </span>
                    <span className="text-blue-700 dark:text-blue-400">{w.topic}</span>
                    <span className="text-slate-400">
                      • {new Date(w.timestamp).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    <MathText text={w.question} />
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs">
                    <span className="text-rose-700 dark:text-rose-400">
                      Bạn chọn: <MathText text={w.userAnswer} />
                    </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      Đáp án đúng: <MathText text={w.correctAnswer} />
                    </span>
                  </div>
                </div>

                {!w.resolved ? (
                  <button
                    type="button"
                    onClick={() => resolveWrongAnswer(w.id)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-800 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Đã hiểu & Khắc phục
                  </button>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Đã ôn xong
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
