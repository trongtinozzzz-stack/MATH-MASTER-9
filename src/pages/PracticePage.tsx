import React, { useMemo, useState } from 'react';
import {
  Search,
  Lightbulb,
  Eye,
  CheckCircle2,
  XCircle,
  Plus,
  X,
  Sigma,
  RotateCcw,
  Check,
  Filter,
} from 'lucide-react';
import {
  DEFAULT_EXERCISES,
  EXERCISE_LEVELS,
  EXERCISE_TYPES,
} from '../data/exercises';
import { ExerciseItem, ExerciseLevel, ExerciseType } from '../types';
import { useApp } from '../context/AppContext';
import { MathText } from '../components/MathText';

const LEVEL_BADGE_CLASS: Record<ExerciseLevel, string> = {
  'Dễ': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  'Trung bình': 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  'Khá': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  'Nâng cao': 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
};

export const PracticePage: React.FC = () => {
  const { state, recordExerciseResult, addCustomExercise } = useApp();

  const allExercises = useMemo(
    () => [...state.customExercises, ...DEFAULT_EXERCISES],
    [state.customExercises]
  );

  const [levelFilter, setLevelFilter] = useState<'all' | ExerciseLevel>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | ExerciseType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'correct' | 'wrong'>('all');
  const [search, setSearch] = useState('');

  // Local UI state for hints/solutions/attempts (never shown immediately!)
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [essayDrafts, setEssayDrafts] = useState<Record<string, string>>({});

  // Add exercise modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formLevel, setFormLevel] = useState<ExerciseLevel>('Trung bình');
  const [formType, setFormType] = useState<ExerciseType>('Tính toán');
  const [formTopic, setFormTopic] = useState('Biến đổi căn thức');
  const [formQuestion, setFormQuestion] = useState('');
  const [formHint, setFormHint] = useState('');
  const [formAnswer, setFormAnswer] = useState('');
  const [formSteps, setFormSteps] = useState('');
  const [formFormulas, setFormFormulas] = useState('');
  const [formOptionsText, setFormOptionsText] = useState('');

  const unresolvedWrongIds = useMemo(() => {
    const s = new Set<string>();
    state.wrongAnswers.forEach((w) => {
      if (!w.resolved && w.exerciseId) s.add(w.exerciseId);
    });
    return s;
  }, [state.wrongAnswers]);

  const filtered = useMemo(() => {
    return allExercises.filter((ex) => {
      if (levelFilter !== 'all' && ex.level !== levelFilter) return false;
      if (typeFilter !== 'all' && ex.type !== typeFilter) return false;
      const isDone = state.completedExerciseIds.includes(ex.id);
      const isCorrect = state.correctExerciseIds.includes(ex.id);
      const isWrong = unresolvedWrongIds.has(ex.id);
      if (statusFilter === 'todo' && isDone) return false;
      if (statusFilter === 'correct' && !isCorrect) return false;
      if (statusFilter === 'wrong' && !isWrong) return false;

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = `${ex.title} ${ex.topic} ${ex.question} ${ex.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    allExercises,
    levelFilter,
    typeFilter,
    statusFilter,
    search,
    state.completedExerciseIds,
    state.correctExerciseIds,
    unresolvedWrongIds,
  ]);

  const handleSelectMcq = (ex: ExerciseItem, optIdx: number) => {
    setSelectedOptions((prev) => ({ ...prev, [ex.id]: optIdx }));
    const isCorrect = optIdx === ex.correctOptionIndex;
    const pickedText = ex.options?.[optIdx] ?? '';
    recordExerciseResult(ex, isCorrect, pickedText);
  };

  const handleResetExercise = (exId: string) => {
    setSelectedOptions((prev) => {
      const copy = { ...prev };
      delete copy[exId];
      return copy;
    });
    setRevealedHints((prev) => ({ ...prev, [exId]: false }));
    setRevealedSolutions((prev) => ({ ...prev, [exId]: false }));
  };

  const handleAddExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formQuestion.trim() || !formAnswer.trim()) return;
    const opts = formOptionsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newEx: ExerciseItem = {
      id: `custom-ex-${Date.now()}`,
      title: formTitle.trim(),
      level: formLevel,
      type: formType,
      topic: formTopic.trim() || 'Toán lớp 9',
      question: formQuestion.trim(),
      hint: formHint.trim() || 'Vận dụng các công thức đã học để biến đổi từng bước.',
      answer: formAnswer.trim(),
      options: opts.length >= 2 ? opts : undefined,
      correctOptionIndex: opts.length >= 2 ? 0 : undefined,
      solutionSteps: formSteps
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      formulasUsed: formFormulas
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      isCustom: true,
    };

    addCustomExercise(newEx);
    setShowAddModal(false);
    setFormTitle('');
    setFormQuestion('');
    setFormHint('');
    setFormAnswer('');
    setFormSteps('');
    setFormFormulas('');
    setFormOptionsText('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Ngân Hàng Bài Tập ({allExercises.length} Bài)
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
            4 mức độ (Dễ – Trung bình – Khá – Nâng cao) với 7 dạng toán chuẩn. Đáp án được ẩn mặc định để bạn tự rèn tư duy trước khi xem gợi ý và lời giải.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-800 dark:bg-blue-950/60 dark:text-blue-200">
            Đã hoàn thành: {state.completedExerciseIds.length}/{allExercises.length} • Đúng:{' '}
            {state.correctExerciseIds.length}
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Thêm bài tập
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-400">
            <Filter className="h-3.5 w-3.5" />
            Mức độ:
          </span>
          {(['all', ...EXERCISE_LEVELS] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setLevelFilter(lv)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                levelFilter === lv
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lv === 'all' ? 'Tất cả mức độ' : lv}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'all' | ExerciseType)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              aria-label="Lọc theo dạng bài"
            >
              <option value="all">Tất cả 7 dạng bài</option>
              {EXERCISE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | 'todo' | 'correct' | 'wrong')
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              aria-label="Lọc theo trạng thái làm bài"
            >
              <option value="all">Mọi trạng thái</option>
              <option value="todo">Chưa làm</option>
              <option value="correct">Đã làm đúng</option>
              <option value="wrong">Làm sai cần ôn ({unresolvedWrongIds.size})</option>
            </select>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm đề bài, chủ đề..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {/* Exercise Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Không có bài tập nào khớp bộ lọc hiện tại.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((ex, index) => {
            const picked = selectedOptions[ex.id];
            const showHint = Boolean(revealedHints[ex.id]);
            const showSolution = Boolean(revealedSolutions[ex.id]);
            const isCorrectPreviously = state.correctExerciseIds.includes(ex.id);
            const isDonePreviously = state.completedExerciseIds.includes(ex.id);

            return (
              <article
                key={ex.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              >
                {/* Top metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold text-blue-700 dark:text-blue-400">
                      Bài #{index + 1}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        LEVEL_BADGE_CLASS[ex.level]
                      }`}
                    >
                      {ex.level}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {ex.type}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      • {ex.topic}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isDonePreviously && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          isCorrectPreviously
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                        }`}
                      >
                        {isCorrectPreviously ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Đã hoàn thành đúng
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" />
                            Cần làm lại
                          </>
                        )}
                      </span>
                    )}
                    {picked !== undefined && (
                      <button
                        type="button"
                        onClick={() => handleResetExercise(ex.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Làm lại
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                  {ex.title}
                </h3>

                {/* Question */}
                <div className="mt-2 rounded-xl bg-slate-50 p-4 text-sm font-medium leading-relaxed text-slate-900 dark:bg-slate-800/60 dark:text-slate-100 sm:text-base">
                  <MathText text={ex.question} />
                </div>

                {/* Answer area (MCQ or Essay Proof draft) */}
                {ex.options && ex.options.length > 0 ? (
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {ex.options.map((opt, oIdx) => {
                      const isPicked = picked === oIdx;
                      const isRight = oIdx === ex.correctOptionIndex;
                      const showFeedback = picked !== undefined;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelectMcq(ex, oIdx)}
                          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${
                            showFeedback && isRight
                              ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                              : showFeedback && isPicked && !isRight
                              ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100'
                          }`}
                        >
                          <span>
                            <strong className="mr-2">
                              {String.fromCharCode(65 + oIdx)}.
                            </strong>
                            <MathText text={opt} />
                          </span>
                          {showFeedback && isRight && (
                            <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                          )}
                          {showFeedback && isPicked && !isRight && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-4 space-y-2.5">
                    <textarea
                      rows={2}
                      value={essayDrafts[ex.id] ?? ''}
                      onChange={(e) =>
                        setEssayDrafts((prev) => ({
                          ...prev,
                          [ex.id]: e.target.value,
                        }))
                      }
                      placeholder="Nháp lời giải hoặc ghi chú các bước biến đổi của bạn trước khi xem đáp án..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          recordExerciseResult(
                            ex,
                            true,
                            essayDrafts[ex.id] || 'Tự hoàn thành đúng'
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Tự chấm: Đã làm đúng
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          recordExerciseResult(
                            ex,
                            false,
                            essayDrafts[ex.id] || 'Chưa làm được, cần ôn lại'
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Đánh dấu cần ôn lại
                      </button>
                    </div>
                  </div>
                )}

                {/* Action buttons: Xem gợi ý & Xem lời giải (Hidden by default!) */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedHints((prev) => ({
                          ...prev,
                          [ex.id]: !prev[ex.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50/70 px-3.5 py-2 text-xs font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                    >
                      <Lightbulb className="h-4 w-4" />
                      {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSolutions((prev) => ({
                          ...prev,
                          [ex.id]: !prev[ex.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-300 bg-blue-50/70 px-3.5 py-2 text-xs font-bold text-blue-800 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300"
                    >
                      <Eye className="h-4 w-4" />
                      {showSolution ? 'Ẩn lời giải' : 'Xem lời giải & Đáp án'}
                    </button>
                  </div>

                  {ex.formulasUsed.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <Sigma className="h-3.5 w-3.5 text-blue-600" />
                      <span>Công thức:</span>
                      {ex.formulasUsed.map((fName, fIdx) => (
                        <span
                          key={fIdx}
                          className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          <MathText text={fName} />
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Hint Panel */}
                {showHint && (
                  <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200 sm:text-sm">
                    <strong>Gợi ý phương pháp: </strong>
                    <MathText text={ex.hint} />
                  </div>
                )}

                {/* Solution & Answer Panel */}
                {showSolution && (
                  <div className="mt-3 space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/25">
                    <div className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                      Đáp án: <MathText text={ex.answer} />
                    </div>
                    <div className="space-y-1.5 border-l-2 border-emerald-500 pl-3 text-xs leading-relaxed text-slate-800 dark:text-slate-200 sm:text-sm">
                      {ex.solutionSteps.map((st, sIdx) => (
                        <div key={sIdx}>
                          <MathText text={st} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Modal Add Exercise */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Thêm bài tập mới
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddExercise} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Tên bài tập *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="VD: Rút gọn biểu thức chứa căn nâng cao"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mức độ
                  </label>
                  <select
                    value={formLevel}
                    onChange={(e) => setFormLevel(e.target.value as ExerciseLevel)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    {EXERCISE_LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Dạng bài
                  </label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as ExerciseType)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    {EXERCISE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Chủ đề
                  </label>
                  <input
                    type="text"
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Đề bài (hỗ trợ $LaTeX$) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formQuestion}
                  onChange={(e) => setFormQuestion(e.target.value)}
                  placeholder="VD: Tính $\sqrt{18} + \sqrt{50} - \sqrt{8}$"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
                {formQuestion.trim() && (
                  <div className="mt-1.5 rounded-lg bg-slate-50 p-2 text-xs dark:bg-slate-800">
                    Xem trước: <MathText text={formQuestion} />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Gợi ý
                  </label>
                  <input
                    type="text"
                    value={formHint}
                    onChange={(e) => setFormHint(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Đáp án đúng *
                  </label>
                  <input
                    type="text"
                    required
                    value={formAnswer}
                    onChange={(e) => setFormAnswer(e.target.value)}
                    placeholder="VD: $6\sqrt{2}$"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Các lựa chọn trắc nghiệm (tùy chọn, mỗi dòng 1 đáp án, dòng đầu là đáp án đúng)
                </label>
                <textarea
                  rows={3}
                  value={formOptionsText}
                  onChange={(e) => setFormOptionsText(e.target.value)}
                  placeholder={'$6\\sqrt{2}$\n$5\\sqrt{2}$\n$8\\sqrt{2}$\n$4\\sqrt{2}$'}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Lời giải chi tiết (mỗi dòng 1 bước)
                </label>
                <textarea
                  rows={3}
                  value={formSteps}
                  onChange={(e) => setFormSteps(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Công thức sử dụng (ngăn cách bằng dấu phẩy)
                </label>
                <input
                  type="text"
                  value={formFormulas}
                  onChange={(e) => setFormFormulas(e.target.value)}
                  placeholder="VD: Đưa thừa số ra ngoài dấu căn, Hằng đẳng thức"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  Lưu bài tập
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
