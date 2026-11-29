import React, { useMemo, useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Edit3,
  RotateCcw,
  Trash2,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Lightbulb,
  Eye,
  BookMarked,
  X,
  Check,
  Sparkles,
} from 'lucide-react';
import { DEFAULT_FORMULAS } from '../data/formulas';
import { FormulaCategory, FormulaItem } from '../types';
import { useApp } from '../context/AppContext';
import { MathBlock, MathText } from '../components/MathText';

type FilterTab = 'all' | 'identity' | 'radical' | 'custom';

interface FormulaModalState {
  mode: 'add' | 'edit';
  formula: FormulaItem;
}

function createBlankFormula(): FormulaItem {
  return {
    id: `custom-formula-${Date.now()}`,
    category: 'custom',
    order: 1,
    name: '',
    latex: 'a^2 + b^2 \\ge 2ab',
    conditions: 'Với mọi số thực $a, b \\in \\mathbb{R}$.',
    symbols: [
      { symbol: '$a, b$', meaning: 'Hai số thực bất kỳ' },
    ],
    explanation: '',
    recognition: '',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: '',
        steps: [''],
        result: '',
      },
    ],
    practice: {
      question: '',
      hint: '',
      answer: '',
      solution: '',
    },
    commonMistakes: [''],
    isCustom: true,
  };
}

export const FormulasPage: React.FC = () => {
  const {
    state,
    selectedFormulaId,
    setSelectedFormulaId,
    toggleFormulaLearned,
    addCustomFormula,
    updateFormula,
    resetEditedFormula,
    deleteCustomFormula,
  } = useApp();

  const [tab, setTab] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');
  const [learnedFilter, setLearnedFilter] = useState<'all' | 'learned' | 'unlearned'>('all');
  const [activeFormulaId, setActiveFormulaId] = useState<string>('hdt-1');

  // Interactive practice state per formula card
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [showHintMap, setShowHintMap] = useState<Record<string, boolean>>({});
  const [showSolutionMap, setShowSolutionMap] = useState<Record<string, boolean>>({});

  // Modal add/edit state
  const [modal, setModal] = useState<FormulaModalState | null>(null);

  const allFormulas = useMemo<FormulaItem[]>(() => {
    const base = DEFAULT_FORMULAS.map((f) => state.editedFormulas[f.id] ?? f);
    return [...base, ...state.customFormulas];
  }, [state.editedFormulas, state.customFormulas]);

  useEffect(() => {
    if (selectedFormulaId) {
      const target = allFormulas.find((f) => f.id === selectedFormulaId);
      if (target) {
        setActiveFormulaId(target.id);
        setTab('all');
      }
      setSelectedFormulaId(null);
    }
  }, [selectedFormulaId, allFormulas, setSelectedFormulaId]);

  const filteredFormulas = useMemo(() => {
    return allFormulas.filter((f) => {
      if (tab !== 'all' && f.category !== tab) return false;
      const isLearned = state.learnedFormulaIds.includes(f.id);
      if (learnedFilter === 'learned' && !isLearned) return false;
      if (learnedFilter === 'unlearned' && isLearned) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = `${f.name} ${f.explanation} ${f.latex} ${f.conditions ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allFormulas, tab, learnedFilter, search, state.learnedFormulaIds]);

  const activeFormula = useMemo(() => {
    return (
      filteredFormulas.find((f) => f.id === activeFormulaId) ??
      filteredFormulas[0] ??
      allFormulas[0]
    );
  }, [filteredFormulas, activeFormulaId, allFormulas]);

  const identityCount = allFormulas.filter((f) => f.category === 'identity').length;
  const radicalCount = allFormulas.filter((f) => f.category === 'radical').length;
  const customCount = state.customFormulas.length;
  const learnedCount = allFormulas.filter((f) =>
    state.learnedFormulaIds.includes(f.id)
  ).length;

  const openAddModal = () => {
    const blank = createBlankFormula();
    blank.order = state.customFormulas.length + 1;
    setModal({ mode: 'add', formula: blank });
  };

  const openEditModal = (formula: FormulaItem) => {
    setModal({
      mode: 'edit',
      formula: JSON.parse(JSON.stringify(formula)) as FormulaItem,
    });
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modal) return;
    const f = modal.formula;
    if (!f.name.trim() || !f.latex.trim() || !f.explanation.trim()) return;

    const cleaned: FormulaItem = {
      ...f,
      name: f.name.trim(),
      latex: f.latex.trim(),
      explanation: f.explanation.trim(),
      conditions: f.conditions?.trim() || undefined,
      recognition: f.recognition?.trim() || undefined,
      symbols: (f.symbols ?? []).filter((s) => s.symbol.trim() && s.meaning.trim()),
      commonMistakes: f.commonMistakes.map((m) => m.trim()).filter(Boolean),
      examples: f.examples.filter((ex) => ex.problem.trim()),
    };

    if (modal.mode === 'add') {
      addCustomFormula(cleaned);
      setTab('custom');
      setActiveFormulaId(cleaned.id);
    } else {
      updateFormula(cleaned);
      setActiveFormulaId(cleaned.id);
    }
    setModal(null);
  };

  const isEditedBuiltIn =
    activeFormula && Boolean(state.editedFormulas[activeFormula.id]);

  return (
    <div className="space-y-6">
      {/* Header bar & summary */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Kho Công Thức Toán Lớp 9
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
            Đầy đủ <strong className="text-blue-600 dark:text-blue-400">7 Hằng đẳng thức đáng nhớ</strong> &{' '}
            <strong className="text-blue-600 dark:text-blue-400">11 Công thức biến đổi căn thức</strong> chuẩn xác. Cho phép giáo viên và học sinh chỉnh sửa, bổ sung.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-800 dark:bg-blue-950/60 dark:text-blue-200">
            Đã thuộc: {learnedCount}/{allFormulas.length} công thức
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Thêm công thức
          </button>
        </div>
      </div>

      {/* Category tabs + Search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as FilterTab, label: `Tất cả (${allFormulas.length})` },
            { id: 'identity' as FilterTab, label: `7 Hằng đẳng thức (${identityCount})` },
            { id: 'radical' as FilterTab, label: `11 Biến đổi căn thức (${radicalCount})` },
            { id: 'custom' as FilterTab, label: `Bổ sung (${customCount})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                tab === item.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên công thức, ký hiệu..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <select
            value={learnedFilter}
            onChange={(e) => setLearnedFilter(e.target.value as 'all' | 'learned' | 'unlearned')}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Lọc trạng thái thuộc công thức"
          >
            <option value="all">Mọi trạng thái</option>
            <option value="learned">Đã thuộc</option>
            <option value="unlearned">Chưa thuộc</option>
          </select>
        </div>
      </div>

      {/* Main Split View: Formula List + Detail Panel */}
      {filteredFormulas.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Không tìm thấy công thức phù hợp trong mục này.
          </p>
          {tab === 'custom' && (
            <button
              type="button"
              onClick={openAddModal}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Thêm công thức đầu tiên của bạn
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left list */}
          <div className="space-y-2 lg:col-span-4">
            <div className="max-h-[72vh] space-y-2 overflow-y-auto pr-1">
              {filteredFormulas.map((f) => {
                const isSelected = activeFormula?.id === f.id;
                const isLearned = state.learnedFormulaIds.includes(f.id);
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFormulaId(f.id)}
                    className={`w-full rounded-2xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/80 shadow-sm dark:border-blue-500 dark:bg-blue-950/40'
                        : 'border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                        {f.category === 'identity'
                          ? `HĐT #${f.order}`
                          : f.category === 'radical'
                          ? `Căn thức #${f.order}`
                          : `Bổ sung #${f.order}`}
                        {state.editedFormulas[f.id] && (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                            Đã sửa
                          </span>
                        )}
                      </span>
                      {isLearned ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                      )}
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      <MathText text={f.name} />
                    </div>
                    <div className="mt-2 overflow-x-auto rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 dark:bg-slate-800/80 dark:text-slate-100">
                      <MathBlock latex={f.latex} displayMode={false} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right detail panel */}
          {activeFormula && (
            <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-8">
              {/* Top actions */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    <BookMarked className="h-3 w-3" />
                    {activeFormula.category === 'identity'
                      ? `Hằng đẳng thức đáng nhớ số ${activeFormula.order}`
                      : activeFormula.category === 'radical'
                      ? `Công thức biến đổi căn thức số ${activeFormula.order}`
                      : 'Công thức bổ sung'}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                    <MathText text={activeFormula.name} />
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleFormulaLearned(activeFormula.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      state.learnedFormulaIds.includes(activeFormula.id)
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {state.learnedFormulaIds.includes(activeFormula.id)
                      ? 'Đã thuộc công thức'
                      : 'Đánh dấu đã thuộc'}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(activeFormula)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    title="Chỉnh sửa công thức"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Sửa
                  </button>

                  {isEditedBuiltIn && (
                    <button
                      type="button"
                      onClick={() => resetEditedFormula(activeFormula.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Khôi phục gốc
                    </button>
                  )}

                  {activeFormula.isCustom && (
                    <button
                      type="button"
                      onClick={() => deleteCustomFormula(activeFormula.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Xóa
                    </button>
                  )}
                </div>
              </div>

              {/* Formula Box */}
              <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-5 text-center dark:border-blue-900/60 dark:from-blue-950/40 dark:via-slate-900 dark:to-slate-900">
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Công thức tổng quát
                </div>
                <div className="mt-2 overflow-x-auto text-lg font-medium text-slate-900 dark:text-white sm:text-xl">
                  <MathBlock latex={activeFormula.latex} displayMode={true} />
                </div>
                {activeFormula.conditions && (
                  <div className="mt-3 inline-block rounded-xl bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs dark:bg-slate-800/90 dark:text-slate-200">
                    <span className="font-bold text-blue-700 dark:text-blue-300">Điều kiện áp dụng: </span>
                    <MathText text={activeFormula.conditions} />
                  </div>
                )}
              </div>

              {/* Symbols (especially for 11 radical formulas) */}
              {activeFormula.symbols && activeFormula.symbols.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                    Giải thích từng ký hiệu
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {activeFormula.symbols.map((sym, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-semibold text-blue-700 dark:text-blue-300">
                          <MathText text={sym.symbol} />:
                        </span>
                        <span>
                          <MathText text={sym.meaning} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Explanation & Recognition */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                    Giải thích dễ hiểu
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <MathText text={activeFormula.explanation} />
                  </p>
                </div>

                {activeFormula.recognition && (
                  <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Cách nhận dạng nhanh
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <MathText text={activeFormula.recognition} />
                    </p>
                  </div>
                )}
              </div>

              {/* Worked Examples */}
              {activeFormula.examples.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Ví dụ minh họa
                  </h4>
                  <div className="space-y-3">
                    {activeFormula.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div className="text-xs font-bold text-blue-700 dark:text-blue-300">
                          {ex.title}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                          <MathText text={ex.problem} />
                        </div>
                        <div className="mt-2.5 space-y-1.5 border-l-2 border-blue-400 pl-3 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                          {ex.steps.map((st, idx) => (
                            <div key={idx}>
                              <MathText text={st} />
                            </div>
                          ))}
                        </div>
                        <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Kết quả: <MathText text={ex.result} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Common Mistakes */}
              {activeFormula.commonMistakes.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/25">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="h-4 w-4" />
                    Lỗi sai thường gặp cần tránh
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-amber-950 dark:text-amber-200/90">
                    {activeFormula.commonMistakes.map((m, idx) => (
                      <li key={idx}>
                        <MathText text={m} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Interactive Practice */}
              {activeFormula.practice.question && (
                <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4 dark:border-blue-900/50 dark:bg-blue-950/20 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Bài tập áp dụng nhanh
                    </h4>
                    <div className="flex gap-2">
                      {activeFormula.practice.hint && (
                        <button
                          type="button"
                          onClick={() =>
                            setShowHintMap((prev) => ({
                              ...prev,
                              [activeFormula.id]: !prev[activeFormula.id],
                            }))
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-50 dark:border-amber-800 dark:bg-slate-800 dark:text-amber-300"
                        >
                          <Lightbulb className="h-3.5 w-3.5" />
                          Xem gợi ý
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setShowSolutionMap((prev) => ({
                            ...prev,
                            [activeFormula.id]: !prev[activeFormula.id],
                          }))
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-blue-300 bg-white px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-800 dark:text-blue-300"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Xem lời giải
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                    <MathText text={activeFormula.practice.question} />
                  </p>

                  {activeFormula.practice.options &&
                    activeFormula.practice.options.length > 0 && (
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {activeFormula.practice.options.map((opt, idx) => {
                          const picked = selectedOptions[activeFormula.id];
                          const isPicked = picked === idx;
                          const isCorrect =
                            idx === activeFormula.practice.correctOptionIndex;
                          const showStatus = picked !== undefined;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setSelectedOptions((prev) => ({
                                  ...prev,
                                  [activeFormula.id]: idx,
                                }));
                                if (
                                  idx === activeFormula.practice.correctOptionIndex &&
                                  !state.learnedFormulaIds.includes(activeFormula.id)
                                ) {
                                  toggleFormulaLearned(activeFormula.id);
                                }
                              }}
                              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                                showStatus && isCorrect
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                                  : showStatus && isPicked && !isCorrect
                                  ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                              }`}
                            >
                              <span>
                                <strong className="mr-2">
                                  {String.fromCharCode(65 + idx)}.
                                </strong>
                                <MathText text={opt} />
                              </span>
                              {showStatus && isCorrect && (
                                <Check className="h-4 w-4 text-emerald-600" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                  {showHintMap[activeFormula.id] && activeFormula.practice.hint && (
                    <div className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                      <strong>Gợi ý: </strong>
                      <MathText text={activeFormula.practice.hint} />
                    </div>
                  )}

                  {showSolutionMap[activeFormula.id] && (
                    <div className="mt-3 rounded-xl bg-white p-3.5 text-xs leading-relaxed text-slate-800 shadow-xs dark:bg-slate-900 dark:text-slate-200 sm:text-sm">
                      <div className="font-bold text-emerald-700 dark:text-emerald-400">
                        Đáp án: <MathText text={activeFormula.practice.answer} />
                      </div>
                      <div className="mt-1">
                        <MathText text={activeFormula.practice.solution} />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Modal Add / Edit Formula */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {modal.mode === 'add'
                  ? 'Bổ sung công thức mới'
                  : 'Chỉnh sửa công thức'}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Tên công thức *
                  </label>
                  <input
                    type="text"
                    required
                    value={modal.formula.name}
                    onChange={(e) =>
                      setModal({
                        ...modal,
                        formula: { ...modal.formula, name: e.target.value },
                      })
                    }
                    placeholder="VD: Bất đẳng thức Cô-si cho 2 số không âm"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Phân loại
                  </label>
                  <select
                    value={modal.formula.category}
                    disabled={modal.mode === 'edit' && !modal.formula.isCustom}
                    onChange={(e) =>
                      setModal({
                        ...modal,
                        formula: {
                          ...modal.formula,
                          category: e.target.value as FormulaCategory,
                        },
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="custom">Công thức bổ sung</option>
                    <option value="identity">Hằng đẳng thức</option>
                    <option value="radical">Biến đổi căn thức</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Biểu thức LaTeX (hiển thị KaTeX) *
                </label>
                <input
                  type="text"
                  required
                  value={modal.formula.latex}
                  onChange={(e) =>
                    setModal({
                      ...modal,
                      formula: { ...modal.formula, latex: e.target.value },
                    })
                  }
                  placeholder="VD: \frac{a + b}{2} \ge \sqrt{ab}"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                />
                <div className="mt-2 rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/70">
                  <span className="mr-2 text-[11px] font-semibold text-slate-500">
                    Xem trước:
                  </span>
                  <MathBlock latex={modal.formula.latex || '\\dots'} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Điều kiện áp dụng (hỗ trợ $LaTeX$)
                </label>
                <input
                  type="text"
                  value={modal.formula.conditions ?? ''}
                  onChange={(e) =>
                    setModal({
                      ...modal,
                      formula: { ...modal.formula, conditions: e.target.value },
                    })
                  }
                  placeholder="VD: $a \ge 0, b \ge 0$"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Giải thích dễ hiểu *
                </label>
                <textarea
                  required
                  rows={3}
                  value={modal.formula.explanation}
                  onChange={(e) =>
                    setModal({
                      ...modal,
                      formula: { ...modal.formula, explanation: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Ví dụ bài toán (tùy chọn)
                  </label>
                  <input
                    type="text"
                    value={modal.formula.examples[0]?.problem ?? ''}
                    onChange={(e) => {
                      const prevEx = modal.formula.examples[0] ?? {
                        title: 'Ví dụ minh họa',
                        problem: '',
                        steps: [''],
                        result: '',
                      };
                      setModal({
                        ...modal,
                        formula: {
                          ...modal.formula,
                          examples: [{ ...prevEx, problem: e.target.value }],
                        },
                      });
                    }}
                    placeholder="VD: Tìm GTNN của $x + \frac{1}{x}$ với $x > 0$"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Đáp số ví dụ
                  </label>
                  <input
                    type="text"
                    value={modal.formula.examples[0]?.result ?? ''}
                    onChange={(e) => {
                      const prevEx = modal.formula.examples[0] ?? {
                        title: 'Ví dụ minh họa',
                        problem: '',
                        steps: [''],
                        result: '',
                      };
                      setModal({
                        ...modal,
                        formula: {
                          ...modal.formula,
                          examples: [{ ...prevEx, result: e.target.value }],
                        },
                      });
                    }}
                    placeholder="VD: $2$ khi $x = 1$"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Lỗi sai thường gặp (mỗi dòng 1 ý)
                </label>
                <textarea
                  rows={2}
                  value={modal.formula.commonMistakes.join('\n')}
                  onChange={(e) =>
                    setModal({
                      ...modal,
                      formula: {
                        ...modal.formula,
                        commonMistakes: e.target.value.split('\n'),
                      },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  Lưu công thức
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
