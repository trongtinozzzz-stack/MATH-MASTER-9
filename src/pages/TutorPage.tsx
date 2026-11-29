import React, { useState } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  Lightbulb,
  Eye,
  BookOpen,
  History,
  AlertCircle,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { ExerciseLevel, TutorSolution } from '../types';
import { EXERCISE_LEVELS } from '../data/exercises';
import { solveWithTutor, TUTOR_SAMPLES } from '../utils/mathTutorEngine';
import { useApp } from '../context/AppContext';
import { MathBlock, MathText } from '../components/MathText';

const TUTOR_TYPES = [
  'Tự động nhận diện',
  'Tìm điều kiện xác định',
  'Tính / Rút gọn biểu thức chứa căn',
  'Trục căn thức ở mẫu',
  'Hằng đẳng thức & Phân tích đa thức',
  'Giải phương trình',
  'Giải hệ phương trình',
  'Hàm số bậc nhất & Đồ thị',
  'Hình học tam giác vuông',
];

const QUICK_INSERTS = [
  { label: '√( )', insert: 'sqrt()' },
  { label: 'x²', insert: 'x^2' },
  { label: 'x³', insert: 'x^3' },
  { label: 'Phân số /', insert: ' / ' },
  { label: 'Hệ ;', insert: '; ' },
  { label: '= 0', insert: ' = 0' },
];

export const TutorPage: React.FC = () => {
  const { state, addTutorSolution } = useApp();

  const [problemInput, setProblemInput] = useState('sqrt(48) - 2*sqrt(27) + sqrt(12)');
  const [selectedType, setSelectedType] = useState('Tự động nhận diện');
  const [difficulty, setDifficulty] = useState<ExerciseLevel>('Trung bình');
  const [currentSolution, setCurrentSolution] = useState<TutorSolution | null>(() => {
    if (state.tutorHistory.length > 0) return state.tutorHistory[0];
    return solveWithTutor('sqrt(48) - 2*sqrt(27) + sqrt(12)', 'Tự động nhận diện', 'Trung bình')
      .solution;
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showSimilarHint, setShowSimilarHint] = useState(false);
  const [showSimilarAnswer, setShowSimilarAnswer] = useState(false);

  const handleSolve = (
    customProblem?: string,
    customType?: string
  ) => {
    const pText = customProblem ?? problemInput;
    const pType = customType ?? selectedType;
    const result = solveWithTutor(pText, pType, difficulty);
    if (result.solution) {
      setCurrentSolution(result.solution);
      setErrorMsg(null);
      setShowSimilarHint(false);
      setShowSimilarAnswer(false);
      addTutorSolution(result.solution);
    } else {
      setErrorMsg(result.error ?? 'Không thể phân tích bài toán.');
    }
  };

  const handleInsertSnippet = (snippet: string) => {
    setProblemInput((prev) => `${prev}${prev && !prev.endsWith(' ') ? '' : ''}${snippet}`);
  };

  return (
    <div className="space-y-6">
      {/* Input Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">
                Gia Sư Giải Toán Thông Minh (Chuẩn 7 Bước)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Giải từng bước tường minh, tuyệt đối không bỏ qua phép biến đổi trung gian — hoạt động 100% Offline.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {/* Controls */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Chọn dạng toán
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {TUTOR_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Mức độ giải thích
              </label>
              <div className="mt-1 grid grid-cols-4 gap-1.5">
                {EXERCISE_LEVELS.map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => setDifficulty(lv)}
                    className={`rounded-xl py-2 text-xs font-bold transition ${
                      difficulty === lv
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {lv}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Problem Input */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Nhập đề bài toán (hỗ trợ `sqrt(...)`, `√(...)`, `^2`, phân số `/`, hệ `;`)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_INSERTS.map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => handleInsertSnippet(q.insert)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] font-bold text-blue-700 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <textarea
                rows={2}
                value={problemInput}
                onChange={(e) => setProblemInput(e.target.value)}
                placeholder="VD: sqrt(48) - 2*sqrt(27) + sqrt(12)  hoặc  x^2 - 5x + 6 = 0  hoặc  2x + y = 5; x - y = 1"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => handleSolve()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 sm:self-stretch"
              >
                <Send className="h-4 w-4" />
                Giải bài toán
              </button>
            </div>
          </div>

          {/* Sample chips */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Bài mẫu thử nhanh:
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {TUTOR_SAMPLES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setProblemInput(s.problem);
                    setSelectedType(s.mathType);
                    handleSolve(s.problem, s.mathType);
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-600"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 sm:text-sm">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </section>

      {/* Main 7-Step Solution + Recent History */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-9">
          {currentSolution && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
              {/* Solution banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    <Sparkles className="h-3 w-3" />
                    {currentSolution.mathType} • Mức độ {currentSolution.difficulty}
                  </span>
                  <h3 className="mt-2 font-mono text-base font-extrabold text-slate-900 dark:text-white">
                    Đề bài: {currentSolution.problemText}
                  </h3>
                </div>
              </div>

              {/* Bước 1 */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="text-xs font-extrabold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                  Bước 1: Phân tích đề bài
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  <MathText text={currentSolution.step1Analysis} />
                </p>
              </div>

              {/* Bước 2 */}
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  Bước 2: Xác định kiến thức và công thức cần sử dụng
                </div>
                <div className="mt-2.5 space-y-2.5">
                  {currentSolution.step2Knowledge.map((k, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-blue-50/60 p-3 dark:bg-blue-950/30"
                    >
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {k.name}
                      </div>
                      <div className="my-1.5 overflow-x-auto text-slate-900 dark:text-slate-100">
                        <MathBlock latex={k.latex} displayMode={false} />
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300">
                        <MathText text={k.reason} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bước 3 */}
              <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50/50 to-white p-4 dark:border-blue-900/60 dark:from-blue-950/25 dark:to-slate-900">
                <div className="text-xs font-extrabold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                  Bước 3: Trình bày phép biến đổi (Đầy đủ các bước trung gian)
                </div>
                <div className="mt-3 space-y-2.5">
                  {currentSolution.step3Transformations.map((line, idx) => (
                    <div
                      key={idx}
                      className="overflow-x-auto rounded-lg border border-slate-200/80 bg-white px-4 py-2.5 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                    >
                      <MathBlock latex={line} displayMode={false} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Bước 4 */}
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="text-xs font-extrabold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                  Bước 4: Giải thích từng bước
                </div>
                <div className="mt-2.5 space-y-2.5">
                  {currentSolution.step4Explanations.map((item, idx) => (
                    <div
                      key={idx}
                      className="border-l-2 border-blue-500 pl-3 text-sm"
                    >
                      <div className="font-bold text-slate-900 dark:text-white">
                        <MathText text={item.line} />
                      </div>
                      <div className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                        <MathText text={item.explanation} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bước 5 */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Bước 5: Kết luận
                </div>
                <p className="mt-1.5 text-sm font-bold text-emerald-950 dark:text-emerald-100">
                  <MathText text={currentSolution.step5Conclusion} />
                </p>
              </div>

              {/* Bước 6 */}
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/25">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                  <Zap className="h-4 w-4" />
                  Bước 6: Mẹo làm nhanh & Lưu ý tránh sai sót
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-amber-950 dark:text-amber-200">
                  <MathText text={currentSolution.step6QuickTip} />
                </p>
              </div>

              {/* Bước 7 */}
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/25">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
                    Bước 7: Bài tập tương tự để tự luyện
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSimilarHint((v) => !v)}
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-bold text-amber-800 hover:bg-amber-50 dark:border-amber-800 dark:bg-slate-800 dark:text-amber-300"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      {showSimilarHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSimilarAnswer((v) => !v)}
                      className="inline-flex items-center gap-1 rounded-lg border border-blue-300 bg-white px-2.5 py-1 text-xs font-bold text-blue-800 hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-800 dark:text-blue-300"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {showSimilarAnswer ? 'Ẩn đáp án' : 'Xem đáp án & lời giải'}
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <MathText text={currentSolution.step7SimilarProblem.question} />
                </p>

                {showSimilarHint && (
                  <div className="mt-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                    <strong>Gợi ý: </strong>
                    <MathText text={currentSolution.step7SimilarProblem.hint} />
                  </div>
                )}

                {showSimilarAnswer && (
                  <div className="mt-2 rounded-lg bg-white p-3 text-xs leading-relaxed text-slate-800 shadow-xs dark:bg-slate-900 dark:text-slate-200 sm:text-sm">
                    <div className="font-bold text-emerald-700 dark:text-emerald-400">
                      Đáp án: <MathText text={currentSolution.step7SimilarProblem.answer} />
                    </div>
                    <div className="mt-1">
                      <MathText text={currentSolution.step7SimilarProblem.solution} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* History Sidebar */}
        <div className="space-y-3 lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
              <History className="h-4 w-4 text-blue-600" />
              Bài toán đã giải gần đây
            </h3>
            {state.tutorHistory.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Các bài toán bạn hỏi Gia sư sẽ được lưu lại tại đây để xem lại bất cứ lúc nào.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {state.tutorHistory.slice(0, 8).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCurrentSolution(item);
                      setProblemInput(item.problemText);
                      setShowSimilarHint(false);
                      setShowSimilarAnswer(false);
                    }}
                    className={`w-full rounded-xl border p-2.5 text-left transition ${
                      currentSolution?.id === item.id
                        ? 'border-blue-400 bg-blue-50/70 dark:border-blue-600 dark:bg-blue-950/30'
                        : 'border-slate-200 hover:border-blue-300 dark:border-slate-800'
                    }`}
                  >
                    <div className="truncate font-mono text-xs font-bold text-slate-900 dark:text-white">
                      {item.problemText}
                    </div>
                    <div className="mt-1 truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {item.mathType}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
