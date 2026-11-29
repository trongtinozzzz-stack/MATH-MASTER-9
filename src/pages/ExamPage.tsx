import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  Clock,
  Play,
  Shuffle,
  Flag,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Send,
  Award,
  FileCheck2,
  RotateCcw,
} from 'lucide-react';
import { EXAM_TEMPLATES, generateCompositeV10Exam } from '../data/exams';
import { ExamAttempt, ExamTemplate, WrongAnswerRecord } from '../types';
import { useApp } from '../context/AppContext';
import { MathText } from '../components/MathText';

function formatCountdown(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ExamPage: React.FC = () => {
  const { state, addExamAttempt } = useApp();

  const [compositeExam, setCompositeExam] = useState<ExamTemplate>(() =>
    generateCompositeV10Exam()
  );

  const [activeExam, setActiveExam] = useState<ExamTemplate | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [essayAnswers, setEssayAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState<ExamAttempt | null>(null);

  const examList = useMemo(
    () => [...EXAM_TEMPLATES, compositeExam],
    [compositeExam]
  );

  const startExam = (template: ExamTemplate) => {
    setActiveExam(template);
    setCurrentIdx(0);
    setSecondsLeft(template.durationMinutes * 60);
    setMcqAnswers({});
    setEssayAnswers({});
    setFlaggedIds({});
    setSubmittedAttempt(null);
  };

  const handleSubmitExam = useCallback(() => {
    if (!activeExam || submittedAttempt) return;

    const mcqs = activeExam.questions.filter((q) => q.kind === 'mcq');
    let mcqCorrect = 0;
    const wrongItems: WrongAnswerRecord[] = [];
    const wrongIds: string[] = [];

    mcqs.forEach((q) => {
      const picked = mcqAnswers[q.id];
      if (picked === q.correctIndex) {
        mcqCorrect += 1;
      } else {
        wrongIds.push(q.id);
        wrongItems.push({
          id: `wrong-exam-${Date.now()}-${q.id}`,
          source: 'exam',
          topic: q.topic,
          question: q.question,
          userAnswer:
            picked !== undefined && q.options
              ? q.options[picked]
              : 'Chưa chọn đáp án',
          correctAnswer: q.answer,
          timestamp: new Date().toISOString(),
          resolved: false,
        });
      }
    });

    const mcqCount = mcqs.length;
    const score =
      mcqCount > 0 ? Math.round((mcqCorrect / mcqCount) * 100) / 10 : 0;
    const usedSeconds = Math.max(
      1,
      activeExam.durationMinutes * 60 - secondsLeft
    );

    const attempt: ExamAttempt = {
      id: `attempt-${Date.now()}`,
      examId: activeExam.id,
      examTitle: activeExam.title,
      examType: activeExam.type,
      dateIso: new Date().toISOString(),
      durationSecondsUsed: usedSeconds,
      totalQuestions: activeExam.questions.length,
      mcqCorrect,
      mcqTotal: mcqCount,
      score,
      wrongQuestionIds: wrongIds,
    };

    setSubmittedAttempt(attempt);
    addExamAttempt(attempt, wrongItems);
  }, [activeExam, submittedAttempt, mcqAnswers, secondsLeft, addExamAttempt]);

  // Countdown timer
  useEffect(() => {
    if (!activeExam || submittedAttempt) return;

    if (secondsLeft <= 0) {
      handleSubmitExam();
      return;
    }

    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(id);
  }, [activeExam, submittedAttempt, secondsLeft, handleSubmitExam]);

  // Lobby Screen
  if (!activeExam) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Phòng Thi Thử Tuyển Sinh Vào Lớp 10
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
                Đồng hồ đếm ngược thực tế, tự động chấm điểm trắc nghiệm và chỉ mở lời giải chi tiết sau khi nộp bài.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCompositeExam(generateCompositeV10Exam())}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
            >
              <Shuffle className="h-4 w-4" />
              Tạo mã đề tổng hợp mới
            </button>
          </div>
        </div>

        {/* 4 Exam Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {examList.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold text-white">
                    {exam.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {exam.durationMinutes} phút • {exam.questions.length} câu
                  </span>
                </div>
                <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                  {exam.title}
                </h3>
                <div className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {exam.subtitle}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {exam.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => startExam(exam)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <Play className="h-4 w-4" />
                  Bắt đầu làm bài
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Attempts */}
        {state.examHistory.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <FileCheck2 className="h-4 w-4 text-blue-600" />
              Lịch sử thi thử gần đây
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-3">Đề thi</th>
                    <th className="py-2 pr-3">Ngày thi</th>
                    <th className="py-2 pr-3">Trắc nghiệm</th>
                    <th className="py-2 pr-3">Thời gian</th>
                    <th className="py-2">Điểm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {state.examHistory.slice(0, 6).map((att) => (
                    <tr key={att.id}>
                      <td className="py-2.5 pr-3 font-semibold text-slate-800 dark:text-slate-200">
                        {att.examTitle}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-500 dark:text-slate-400">
                        {new Date(att.dateIso).toLocaleDateString('vi-VN')}
                      </td>
                      <td className="py-2.5 pr-3 font-medium">
                        {att.mcqCorrect}/{att.mcqTotal} câu
                      </td>
                      <td className="py-2.5 pr-3 text-slate-500 dark:text-slate-400">
                        {Math.round(att.durationSecondsUsed / 60)} phút
                      </td>
                      <td className="py-2.5 font-extrabold text-blue-600 dark:text-blue-400">
                        {att.score.toFixed(1)}đ
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Review / Results Screen after submission
  if (submittedAttempt) {
    const hasEssay = activeExam.questions.some((q) => q.kind === 'essay');
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-900 via-blue-900 to-blue-700 p-6 text-white shadow-lg">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                <Award className="h-4 w-4 text-amber-300" />
                Đã hoàn thành bài thi
              </div>
              <h2 className="mt-2 text-xl font-extrabold">{activeExam.title}</h2>
              <p className="mt-1 text-xs text-blue-100">
                Thời gian làm bài: {Math.floor(submittedAttempt.durationSecondsUsed / 60)} phút{' '}
                {submittedAttempt.durationSecondsUsed % 60} giây •{' '}
                {hasEssay
                  ? 'Phần trắc nghiệm được chấm tự động; hãy đối chiếu bài tự luận với biểu điểm chuẩn bên dưới.'
                  : 'Hệ thống đã tự động chấm điểm và lưu tiến độ.'}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-white/15 px-5 py-3 text-center backdrop-blur-xs">
                <div className="text-[11px] font-semibold uppercase text-blue-100">
                  Điểm Trắc Nghiệm
                </div>
                <div className="text-3xl font-extrabold text-white">
                  {submittedAttempt.score.toFixed(1)}
                </div>
                <div className="text-xs text-blue-100">
                  {submittedAttempt.mcqCorrect}/{submittedAttempt.mcqTotal} câu đúng
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => startExam(activeExam)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-blue-900 hover:bg-blue-50"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại đề này
            </button>
            <button
              type="button"
              onClick={() => setActiveExam(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
            >
              Chọn đề khác
            </button>
          </div>
        </div>

        {/* Detailed Question-by-Question Review */}
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Đáp án & Lời giải chi tiết từng câu
          </h3>
          {activeExam.questions.map((q, idx) => {
            const picked = mcqAnswers[q.id];
            const isMcqCorrect = q.kind === 'mcq' && picked === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-blue-700 dark:text-blue-400">
                      Câu {idx + 1} ({q.kind === 'mcq' ? 'Trắc nghiệm' : 'Tự luận'})
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {q.topic}
                    </span>
                  </div>
                  {q.kind === 'mcq' && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isMcqCorrect
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}
                    >
                      {isMcqCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Chính xác
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          Chưa đúng
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div className="mt-2 whitespace-pre-line text-sm font-semibold text-slate-900 dark:text-white">
                  <MathText text={q.question} />
                </div>

                {q.kind === 'mcq' && q.options && (
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oIdx) => {
                      const isRight = oIdx === q.correctIndex;
                      const isPicked = oIdx === picked;
                      return (
                        <div
                          key={oIdx}
                          className={`rounded-xl border px-3.5 py-2 text-xs sm:text-sm ${
                            isRight
                              ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : isPicked
                              ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                              : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                          }`}
                        >
                          <strong className="mr-1.5">
                            {String.fromCharCode(65 + oIdx)}.
                          </strong>
                          <MathText text={opt} />
                        </div>
                      );
                    })}
                  </div>
                )}

                {q.kind === 'essay' && essayAnswers[q.id] && (
                  <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <strong>Bài làm của bạn:</strong>
                    <div className="mt-1 whitespace-pre-line">{essayAnswers[q.id]}</div>
                  </div>
                )}

                <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 text-xs leading-relaxed text-slate-800 dark:border-blue-900/50 dark:bg-blue-950/20 dark:text-slate-200 sm:text-sm">
                  <div className="font-bold text-blue-800 dark:text-blue-300">
                    Đáp án chuẩn: <MathText text={q.answer} />
                  </div>
                  <div className="mt-1.5 space-y-1">
                    {q.solutionSteps.map((st, sIdx) => (
                      <div key={sIdx}>
                        <MathText text={st} />
                      </div>
                    ))}
                  </div>
                  {q.rubric && q.rubric.length > 0 && (
                    <div className="mt-2 border-t border-blue-200/70 pt-2 text-xs dark:border-blue-800">
                      <strong>Biểu điểm tham khảo:</strong>
                      <ul className="mt-1 list-disc pl-5">
                        {q.rubric.map((r, rIdx) => (
                          <li key={rIdx}>
                            <MathText text={r} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Exam Taking Screen
  const currentQ = activeExam.questions[currentIdx];
  const isLowTime = secondsLeft <= 300;
  const answeredCount = activeExam.questions.filter((q) =>
    q.kind === 'mcq' ? mcqAnswers[q.id] !== undefined : Boolean(essayAnswers[q.id]?.trim())
  ).length;

  return (
    <div className="space-y-5">
      {/* Top Exam Bar */}
      <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="min-w-0">
          <div className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
            {activeExam.title}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Đã làm {answeredCount}/{activeExam.questions.length} câu
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-base font-extrabold ${
              isLowTime
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                : 'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200'
            }`}
          >
            <Clock className="h-4 w-4" />
            {formatCountdown(secondsLeft)}
          </div>

          <button
            type="button"
            onClick={handleSubmitExam}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
          >
            <Send className="h-4 w-4" />
            Nộp bài
          </button>
        </div>
      </div>

      {/* Main Question + Palette */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-extrabold text-white">
                Câu {currentIdx + 1} / {activeExam.questions.length}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {currentQ.topic}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setFlaggedIds((prev) => ({
                  ...prev,
                  [currentQ.id]: !prev[currentQ.id],
                }))
              }
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                flaggedIds[currentQ.id]
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {flaggedIds[currentQ.id] ? 'Đã đánh dấu' : 'Xem lại sau'}
            </button>
          </div>

          <div className="whitespace-pre-line text-base font-semibold leading-relaxed text-slate-900 dark:text-white">
            <MathText text={currentQ.question} />
          </div>

          {currentQ.kind === 'mcq' && currentQ.options ? (
            <div className="grid grid-cols-1 gap-3 pt-2">
              {currentQ.options.map((opt, oIdx) => {
                const isSelected = mcqAnswers[currentQ.id] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() =>
                      setMcqAnswers((prev) => ({
                        ...prev,
                        [currentQ.id]: oIdx,
                      }))
                    }
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 font-bold text-blue-900 shadow-xs dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span>
                      <MathText text={opt} />
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">
                Trình bày bài tự luận của bạn (sau khi nộp bài sẽ hiển thị đáp án & biểu điểm chuẩn):
              </label>
              <textarea
                rows={7}
                value={essayAnswers[currentQ.id] ?? ''}
                onChange={(e) =>
                  setEssayAnswers((prev) => ({
                    ...prev,
                    [currentQ.id]: e.target.value,
                  }))
                }
                placeholder="Nhập các bước giải và đáp số của bạn..."
                className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          )}

          {/* Prev / Next */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" />
              Câu trước
            </button>

            <button
              type="button"
              disabled={currentIdx === activeExam.questions.length - 1}
              onClick={() =>
                setCurrentIdx((i) =>
                  Math.min(activeExam.questions.length - 1, i + 1)
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-40"
            >
              Câu tiếp theo
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Question Palette */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
              Danh sách câu hỏi
            </h3>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {activeExam.questions.map((q, idx) => {
                const isDone =
                  q.kind === 'mcq'
                    ? mcqAnswers[q.id] !== undefined
                    : Boolean(essayAnswers[q.id]?.trim());
                const isFlagged = flaggedIds[q.id];
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`relative flex h-10 items-center justify-center rounded-xl text-xs font-extrabold transition ${
                      isCurrent
                        ? 'ring-2 ring-blue-600 bg-blue-600 text-white'
                        : isDone
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                    {isFlagged && (
                      <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-amber-500" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded bg-emerald-500" /> Đã làm
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded bg-slate-300 dark:bg-slate-700" /> Chưa làm
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Cắm cờ
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveExam(null)}
              className="mt-4 w-full rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              Thoát phòng thi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
