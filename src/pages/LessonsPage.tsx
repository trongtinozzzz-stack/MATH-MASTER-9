import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  CheckCircle2,
  Circle,
  Clock,
  BookOpen,
  AlertTriangle,
  Plus,
  X,
  Sigma,
  Target,
  Check,
  PenTool,
} from 'lucide-react';
import { DEFAULT_LESSONS } from '../data/lessons';
import { DEFAULT_FORMULAS } from '../data/formulas';
import { LessonItem } from '../types';
import { useApp } from '../context/AppContext';
import { MathBlock, MathText } from '../components/MathText';

export const LessonsPage: React.FC = () => {
  const {
    state,
    selectedLessonId,
    setSelectedLessonId,
    toggleLessonComplete,
    addCustomLesson,
    openFormula,
    setActiveTab,
  } = useApp();

  const allLessons = useMemo(
    () => [...DEFAULT_LESSONS, ...state.customLessons],
    [state.customLessons]
  );

  const allFormulas = useMemo(
    () => [...DEFAULT_FORMULAS.map((f) => state.editedFormulas[f.id] ?? f), ...state.customFormulas],
    [state.editedFormulas, state.customFormulas]
  );

  const [activeId, setActiveId] = useState<string>(allLessons[0]?.id ?? '');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [quickCheckChoice, setQuickCheckChoice] = useState<Record<string, number>>({});
  const [showAddModal, setShowAddModal] = useState(false);

  // New lesson form state
  const [newTitle, setNewTitle] = useState('');
  const [newChapter, setNewChapter] = useState('Chuyên đề bổ sung');
  const [newDifficulty, setNewDifficulty] = useState<'Cơ bản' | 'Trung bình' | 'Khá' | 'Nâng cao'>('Trung bình');
  const [newSummary, setNewSummary] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newFormulaLatex, setNewFormulaLatex] = useState('');
  const [newExampleProblem, setNewExampleProblem] = useState('');
  const [newExampleSteps, setNewExampleSteps] = useState('');
  const [newExampleAnswer, setNewExampleAnswer] = useState('');

  useEffect(() => {
    if (selectedLessonId) {
      setActiveId(selectedLessonId);
      setChapterFilter('all');
      setSelectedLessonId(null);
    }
  }, [selectedLessonId, setSelectedLessonId]);

  const chapters = useMemo(() => {
    const map = new Map<string, string>();
    allLessons.forEach((l) => map.set(l.chapterId, l.chapterName));
    return Array.from(map.entries());
  }, [allLessons]);

  const filteredLessons = useMemo(() => {
    return allLessons.filter((l) => {
      if (chapterFilter !== 'all' && l.chapterId !== chapterFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = `${l.title} ${l.summary} ${l.chapterName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allLessons, chapterFilter, search]);

  const currentLesson =
    filteredLessons.find((l) => l.id === activeId) ??
    filteredLessons[0] ??
    allLessons[0];

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    const lesson: LessonItem = {
      id: `custom-lesson-${Date.now()}`,
      chapterId: 'ch-custom',
      chapterName: newChapter.trim() || 'Chuyên đề bổ sung',
      stage: 4,
      order: allLessons.length + 1,
      title: newTitle.trim(),
      summary: newSummary.trim() || 'Bài giảng được thêm bởi người dùng / giáo viên.',
      difficulty: newDifficulty,
      estimatedMinutes: 20,
      objectives: ['Nắm vững kiến thức trọng tâm và ví dụ minh họa của bài giảng.'],
      sections: [
        {
          heading: 'Nội dung trọng tâm',
          content: newContent.trim(),
          keyFormulaLatex: newFormulaLatex.trim() || undefined,
        },
      ],
      examples: newExampleProblem.trim()
        ? [
            {
              title: 'Ví dụ minh họa',
              problem: newExampleProblem.trim(),
              steps: newExampleSteps
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean),
              answer: newExampleAnswer.trim() || 'Xem các bước giải trên',
            },
          ]
        : [],
      commonPitfalls: [],
      quickCheck: {
        question: 'Bạn đã nắm vững nội dung bài giảng này chưa?',
        options: ['Đã hiểu rõ và sẵn sàng làm bài tập', 'Cần xem lại ví dụ thêm'],
        correctIndex: 0,
        explanation: 'Hãy chuyển sang mục Luyện tập để thực hành ngay!',
      },
      relatedFormulaIds: [],
      isCustom: true,
    };

    addCustomLesson(lesson);
    setActiveId(lesson.id);
    setChapterFilter('all');
    setShowAddModal(false);
    setNewTitle('');
    setNewSummary('');
    setNewContent('');
    setNewFormulaLatex('');
    setNewExampleProblem('');
    setNewExampleSteps('');
    setNewExampleAnswer('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Kho Bài Giảng Toán Lớp 9 ({allLessons.length} Chuyên đề)
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
            Nội dung chi tiết theo từng chương, ví dụ minh họa từng bước, lưu ý tránh mất điểm và câu kiểm tra nhanh.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            Hoàn thành: {state.completedLessonIds.length}/{allLessons.length} bài
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Thêm bài giảng
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setChapterFilter('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              chapterFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Tất cả chương
          </button>
          {chapters.map(([cid, cname]) => (
            <button
              key={cid}
              type="button"
              onClick={() => setChapterFilter(cid)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                chapterFilter === cid
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {cname}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm bài giảng..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Lesson Sidebar List */}
        <div className="lg:col-span-4">
          <div className="max-h-[75vh] space-y-2 overflow-y-auto pr-1">
            {filteredLessons.map((lesson) => {
              const isSelected = currentLesson?.id === lesson.id;
              const isDone = state.completedLessonIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setActiveId(lesson.id)}
                  className={`w-full rounded-2xl border p-3.5 text-left transition ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/80 shadow-sm dark:border-blue-500 dark:bg-blue-950/40'
                      : 'border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                      Bài {lesson.order} • {lesson.difficulty}
                    </span>
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                    )}
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {lesson.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                    <MathText text={lesson.summary} />
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lesson Content View */}
        {currentLesson && (
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-8">
            {/* Lesson Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                  <BookOpen className="h-4 w-4" />
                  <span>{currentLesson.chapterName}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {currentLesson.estimatedMinutes} phút
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                  Bài {currentLesson.order}: {currentLesson.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  <MathText text={currentLesson.summary} />
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleLessonComplete(currentLesson.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  state.completedLessonIds.includes(currentLesson.id)
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {state.completedLessonIds.includes(currentLesson.id)
                  ? 'Đã hoàn thành bài học'
                  : 'Đánh dấu hoàn thành'}
              </button>
            </div>

            {/* Learning Objectives */}
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/25">
              <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-blue-800 dark:text-blue-300">
                <Target className="h-4 w-4" />
                Mục tiêu bài học
              </h4>
              <ul className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                {currentLesson.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>
                      <MathText text={obj} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Theory Sections */}
            <div className="space-y-4">
              {currentLesson.sections.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 p-4 dark:border-slate-800 sm:p-5"
                >
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {sec.heading}
                  </h4>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <MathText text={sec.content} />
                  </p>
                  {sec.keyFormulaLatex && (
                    <div className="mt-3 overflow-x-auto rounded-xl bg-slate-50 px-4 py-3 text-center dark:bg-slate-800/70">
                      <MathBlock latex={sec.keyFormulaLatex} displayMode={true} />
                    </div>
                  )}
                  {sec.note && (
                    <div className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                      <strong>Ghi nhớ: </strong>
                      <MathText text={sec.note} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Worked Examples */}
            {currentLesson.examples.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Ví dụ minh họa giải chi tiết
                </h4>
                {currentLesson.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300">
                      {ex.title}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      <MathText text={ex.problem} />
                    </div>
                    <div className="mt-3 space-y-1.5 border-l-2 border-blue-500 pl-3 text-sm text-slate-700 dark:text-slate-300">
                      {ex.steps.map((st, sidx) => (
                        <div key={sidx}>
                          <MathText text={st} />
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Đáp số: <MathText text={ex.answer} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Common Pitfalls */}
            {currentLesson.commonPitfalls.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/25">
                <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4" />
                  Sai lầm cần tránh khi đi thi
                </h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-amber-950 dark:text-amber-200">
                  {currentLesson.commonPitfalls.map((p, idx) => (
                    <li key={idx}>
                      <MathText text={p} />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Related Formulas */}
            {currentLesson.relatedFormulaIds.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-400">
                  <Sigma className="h-4 w-4 text-blue-600" />
                  Công thức liên quan:
                </span>
                {currentLesson.relatedFormulaIds.map((fid) => {
                  const found = allFormulas.find((f) => f.id === fid);
                  if (!found) return null;
                  return (
                    <button
                      key={fid}
                      type="button"
                      onClick={() => openFormula(fid)}
                      className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
                    >
                      <MathText text={found.name} />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Quick Check */}
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 dark:border-blue-900/50 dark:bg-blue-950/20">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Kiểm tra nhanh cuối bài
                </h4>
                <button
                  type="button"
                  onClick={() => setActiveTab('practice')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <PenTool className="h-3.5 w-3.5" />
                  Làm thêm bài tập
                </button>
              </div>
              <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                <MathText text={currentLesson.quickCheck.question} />
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {currentLesson.quickCheck.options.map((opt, idx) => {
                  const picked = quickCheckChoice[currentLesson.id];
                  const isPicked = picked === idx;
                  const isRight = idx === currentLesson.quickCheck.correctIndex;
                  const showResult = picked !== undefined;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setQuickCheckChoice((prev) => ({
                          ...prev,
                          [currentLesson.id]: idx,
                        }));
                        if (
                          idx === currentLesson.quickCheck.correctIndex &&
                          !state.completedLessonIds.includes(currentLesson.id)
                        ) {
                          toggleLessonComplete(currentLesson.id);
                        }
                      }}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                        showResult && isRight
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : showResult && isPicked && !isRight
                          ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                      }`}
                    >
                      <span>
                        <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>
                        <MathText text={opt} />
                      </span>
                      {showResult && isRight && <Check className="h-4 w-4 text-emerald-600" />}
                    </button>
                  );
                })}
              </div>
              {quickCheckChoice[currentLesson.id] !== undefined && (
                <div className="mt-3 rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  <strong className="text-blue-700 dark:text-blue-300">Giải thích: </strong>
                  <MathText text={currentLesson.quickCheck.explanation} />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add Lesson Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Thêm bài giảng mới
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateLesson} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Tiêu đề bài giảng *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="VD: Bất đẳng thức Cô-si trong bài toán GTLN/GTNN"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mức độ
                  </label>
                  <select
                    value={newDifficulty}
                    onChange={(e) =>
                      setNewDifficulty(e.target.value as 'Cơ bản' | 'Trung bình' | 'Khá' | 'Nâng cao')
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Cơ bản">Cơ bản</option>
                    <option value="Trung bình">Trung bình</option>
                    <option value="Khá">Khá</option>
                    <option value="Nâng cao">Nâng cao</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Thuộc chương
                  </label>
                  <input
                    type="text"
                    value={newChapter}
                    onChange={(e) => setNewChapter(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Tóm tắt ngắn
                  </label>
                  <input
                    type="text"
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    placeholder="Mô tả ngắn gọn nội dung bài"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Nội dung lý thuyết (hỗ trợ $LaTeX$) *
                </label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="VD: Với $a, b \ge 0$ ta luôn có $a + b \ge 2\sqrt{ab}$..."
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Công thức trọng tâm LaTeX (tùy chọn)
                </label>
                <input
                  type="text"
                  value={newFormulaLatex}
                  onChange={(e) => setNewFormulaLatex(e.target.value)}
                  placeholder="VD: a + b \ge 2\sqrt{ab}"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Đề bài ví dụ (tùy chọn)
                  </label>
                  <input
                    type="text"
                    value={newExampleProblem}
                    onChange={(e) => setNewExampleProblem(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Đáp số ví dụ
                  </label>
                  <input
                    type="text"
                    value={newExampleAnswer}
                    onChange={(e) => setNewExampleAnswer(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Các bước giải ví dụ (mỗi dòng 1 bước)
                </label>
                <textarea
                  rows={2}
                  value={newExampleSteps}
                  onChange={(e) => setNewExampleSteps(e.target.value)}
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
                  Lưu bài giảng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
