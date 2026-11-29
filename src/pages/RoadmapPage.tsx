import React, { useMemo } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  Flag,
  Target,
  FileCheck2,
  PenTool,
} from 'lucide-react';
import { DEFAULT_LESSONS, ROADMAP_STAGES } from '../data/lessons';
import { useApp } from '../context/AppContext';

export const RoadmapPage: React.FC = () => {
  const { state, openLesson, setActiveTab } = useApp();

  const allLessons = useMemo(
    () => [...DEFAULT_LESSONS, ...state.customLessons],
    [state.customLessons]
  );

  const completedSet = useMemo(
    () => new Set(state.completedLessonIds),
    [state.completedLessonIds]
  );

  const totalDone = allLessons.filter((l) => completedSet.has(l.id)).length;
  const overallPct =
    allLessons.length > 0 ? Math.round((totalDone / allLessons.length) * 100) : 0;

  const recommendedLesson =
    allLessons.find((l) => !completedSet.has(l.id)) ?? allLessons[0];

  return (
    <div className="space-y-6">
      {/* Header summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              <Flag className="h-3.5 w-3.5" />
              Lộ trình từ Nền tảng đến Chinh phục kỳ thi vào lớp 10
            </div>
            <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
              Lộ Trình Học Toán Lớp 9 Thông Minh
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Hoàn thành theo 5 chặng liên hoàn để làm chủ toàn bộ chuyên đề trọng tâm và tối ưu điểm số bài thi tuyển sinh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="min-w-[180px] rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Tiến độ tổng thể</span>
                <span className="text-blue-600 dark:text-blue-400">{overallPct}%</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400 transition-all"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                Đã hoàn thành {totalDone}/{allLessons.length} chuyên đề
              </div>
            </div>

            {recommendedLesson && (
              <button
                type="button"
                onClick={() => openLesson(recommendedLesson.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                Học bước tiếp theo
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 5 Stages Timeline */}
      <div className="space-y-5">
        {ROADMAP_STAGES.map((stageInfo) => {
          const stageLessons = allLessons.filter((l) => l.stage === stageInfo.stage);
          const stageDone = stageLessons.filter((l) => completedSet.has(l.id)).length;
          const stagePct =
            stageLessons.length > 0
              ? Math.round((stageDone / stageLessons.length) * 100)
              : stageInfo.stage === 5 && state.examHistory.length > 0
              ? 100
              : 0;

          return (
            <div
              key={stageInfo.stage}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-xs font-extrabold text-white">
                      {stageInfo.stage}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                      {stageInfo.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
                    {stageInfo.subtitle}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                    <Target className="h-3.5 w-3.5" />
                    {stageInfo.targetGoal}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {stageInfo.stage === 5
                      ? `Đã hoàn thành ${state.examHistory.length} đề thi thử`
                      : `${stageDone}/${stageLessons.length} bài hoàn thành (${stagePct}%)`}
                  </span>
                </div>
              </div>

              {stageInfo.stage === 5 ? (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('practice')}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-600"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-sky-100 p-2.5 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                        <PenTool className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          Luyện tập chuyên sâu theo mức độ
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Đã làm {state.completedExerciseIds.length} bài tập (Đúng {state.correctExerciseIds.length})
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('exam')}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-600"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-blue-100 p-2.5 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        <FileCheck2 className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          Thi thử đề vào lớp 10 bấm giờ
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Đề 45 phút, 60 phút, 90 phút & Đề tổng hợp chuẩn Sở GD
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </button>
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {stageLessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    const isNext = recommendedLesson?.id === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => openLesson(lesson.id)}
                        className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition ${
                          isDone
                            ? 'border-emerald-200 bg-emerald-50/40 hover:border-emerald-400 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                            : isNext
                            ? 'border-blue-400 bg-blue-50/60 shadow-xs hover:bg-blue-50 dark:border-blue-600 dark:bg-blue-950/30'
                            : 'border-slate-200 bg-slate-50/50 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800/40'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {isDone ? (
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold text-blue-700 dark:text-blue-400">
                                Bài {lesson.order}
                              </span>
                              {isNext && !isDone && (
                                <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white">
                                  Đề xuất tiếp theo
                                </span>
                              )}
                              <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                                {lesson.difficulty}
                              </span>
                            </div>
                            <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                              {lesson.title}
                            </div>
                            <div className="mt-1 flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {lesson.estimatedMinutes} phút
                              </span>
                              <span>{lesson.examples.length} ví dụ mẫu</span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
