import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AppStateData,
  ExamAttempt,
  ExerciseItem,
  FormulaItem,
  LessonItem,
  NavTab,
  TutorSolution,
  UserSettings,
  WrongAnswerRecord,
} from '../types';
import {
  createEmptyAppState,
  createSampleAppState,
  formatLocalDate,
} from '../data/sampleState';

const STORAGE_KEY = 'mm9_app_state_v1';
const THEME_KEY = 'mm9_theme';

function loadInitialState(): AppStateData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppStateData>;
      const fallback = createSampleAppState();
      return {
        ...fallback,
        ...parsed,
        settings: {
          ...fallback.settings,
          ...(parsed.settings || {}),
        },
        completedLessonIds: parsed.completedLessonIds ?? fallback.completedLessonIds,
        learnedFormulaIds: parsed.learnedFormulaIds ?? fallback.learnedFormulaIds,
        completedExerciseIds: parsed.completedExerciseIds ?? fallback.completedExerciseIds,
        correctExerciseIds: parsed.correctExerciseIds ?? fallback.correctExerciseIds,
        wrongAnswers: parsed.wrongAnswers ?? fallback.wrongAnswers,
        examHistory: parsed.examHistory ?? fallback.examHistory,
        dailyActivity: parsed.dailyActivity ?? fallback.dailyActivity,
        customFormulas: parsed.customFormulas ?? [],
        editedFormulas: parsed.editedFormulas ?? {},
        customLessons: parsed.customLessons ?? [],
        customExercises: parsed.customExercises ?? [],
        tutorHistory: parsed.tutorHistory ?? [],
      };
    }
  } catch {
    // Fallback to clean sample data if localStorage is corrupted
  }
  return createSampleAppState();
}

interface AppContextValue {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  selectedLessonId: string | null;
  setSelectedLessonId: (id: string | null) => void;
  selectedFormulaId: string | null;
  setSelectedFormulaId: (id: string | null) => void;
  openLesson: (lessonId: string) => void;
  openFormula: (formulaId: string) => void;
  state: AppStateData;
  updateSettings: (partial: Partial<UserSettings>) => void;
  toggleTheme: () => void;
  toggleLessonComplete: (lessonId: string) => void;
  toggleFormulaLearned: (formulaId: string) => void;
  recordExerciseResult: (
    exercise: ExerciseItem,
    isCorrect: boolean,
    userAnswer: string
  ) => void;
  resolveWrongAnswer: (wrongId: string) => void;
  addExamAttempt: (attempt: ExamAttempt, wrongItems: WrongAnswerRecord[]) => void;
  addCustomFormula: (formula: FormulaItem) => void;
  updateFormula: (formula: FormulaItem) => void;
  resetEditedFormula: (formulaId: string) => void;
  deleteCustomFormula: (formulaId: string) => void;
  addCustomLesson: (lesson: LessonItem) => void;
  addCustomExercise: (exercise: ExerciseItem) => void;
  addTutorSolution: (solution: TutorSolution) => void;
  exportAllData: () => string;
  importAllData: (jsonText: string) => { ok: boolean; message: string };
  resetToSampleData: () => void;
  clearAllProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function bumpTodayActivity(
  records: AppStateData['dailyActivity'],
  delta: { minutes?: number; exercisesCompleted?: number; correctCount?: number; lessonsCompleted?: number }
) {
  const today = formatLocalDate(new Date());
  const idx = records.findIndex((r) => r.date === today);
  if (idx === -1) {
    return [
      ...records,
      {
        date: today,
        minutes: delta.minutes ?? 0,
        exercisesCompleted: delta.exercisesCompleted ?? 0,
        correctCount: delta.correctCount ?? 0,
        lessonsCompleted: delta.lessonsCompleted ?? 0,
      },
    ];
  }
  return records.map((r, i) =>
    i === idx
      ? {
          ...r,
          minutes: Math.max(0, r.minutes + (delta.minutes ?? 0)),
          exercisesCompleted: Math.max(0, r.exercisesCompleted + (delta.exercisesCompleted ?? 0)),
          correctCount: Math.max(0, r.correctCount + (delta.correctCount ?? 0)),
          lessonsCompleted: Math.max(0, r.lessonsCompleted + (delta.lessonsCompleted ?? 0)),
        }
      : r
  );
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppStateData>(loadInitialState);
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [selectedFormulaId, setSelectedFormulaId] = useState<string | null>(null);

  // Persist state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(THEME_KEY, state.settings.theme);
    } catch {
      // Ignore quota exceeded gracefully
    }
  }, [state]);

  // Apply theme & preferences to root document
  useEffect(() => {
    const root = document.documentElement;
    if (state.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    if (state.settings.mathScale === 'large') {
      root.classList.add('math-scale-large');
    } else {
      root.classList.remove('math-scale-large');
    }

    if (state.settings.lowPowerMode) {
      root.classList.add('perf-lite');
    } else {
      root.classList.remove('perf-lite');
    }
  }, [state.settings.theme, state.settings.mathScale, state.settings.lowPowerMode]);

  // Track active study time every 60 seconds while page is visible
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setState((prev) => ({
          ...prev,
          dailyActivity: bumpTodayActivity(prev.dailyActivity, { minutes: 1 }),
        }));
      }
    }, 60000);

    return () => window.clearInterval(timer);
  }, []);

  const updateSettings = useCallback((partial: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  }, []);

  const openLesson = useCallback((lessonId: string) => {
    setSelectedLessonId(lessonId);
    setActiveTab('lessons');
  }, []);

  const openFormula = useCallback((formulaId: string) => {
    setSelectedFormulaId(formulaId);
    setActiveTab('formulas');
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      return {
        ...prev,
        completedLessonIds,
        dailyActivity: bumpTodayActivity(prev.dailyActivity, {
          lessonsCompleted: exists ? 0 : 1,
        }),
      };
    });
  }, []);

  const toggleFormulaLearned = useCallback((formulaId: string) => {
    setState((prev) => {
      const exists = prev.learnedFormulaIds.includes(formulaId);
      const learnedFormulaIds = exists
        ? prev.learnedFormulaIds.filter((id) => id !== formulaId)
        : [...prev.learnedFormulaIds, formulaId];
      return { ...prev, learnedFormulaIds };
    });
  }, []);

  const recordExerciseResult = useCallback(
    (exercise: ExerciseItem, isCorrect: boolean, userAnswer: string) => {
      setState((prev) => {
        const completedExerciseIds = prev.completedExerciseIds.includes(exercise.id)
          ? prev.completedExerciseIds
          : [...prev.completedExerciseIds, exercise.id];

        let correctExerciseIds = prev.correctExerciseIds;
        let wrongAnswers = prev.wrongAnswers;

        if (isCorrect) {
          if (!correctExerciseIds.includes(exercise.id)) {
            correctExerciseIds = [...correctExerciseIds, exercise.id];
          }
          wrongAnswers = wrongAnswers.map((w) =>
            w.exerciseId === exercise.id ? { ...w, resolved: true } : w
          );
        } else {
          const newWrong: WrongAnswerRecord = {
            id: `wrong-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            source: 'practice',
            exerciseId: exercise.id,
            topic: exercise.topic,
            question: exercise.question,
            userAnswer: userAnswer || 'Chưa trả lời đúng',
            correctAnswer: exercise.answer,
            timestamp: new Date().toISOString(),
            resolved: false,
          };
          wrongAnswers = [newWrong, ...wrongAnswers].slice(0, 100);
        }

        return {
          ...prev,
          completedExerciseIds,
          correctExerciseIds,
          wrongAnswers,
          dailyActivity: bumpTodayActivity(prev.dailyActivity, {
            exercisesCompleted: 1,
            correctCount: isCorrect ? 1 : 0,
          }),
        };
      });
    },
    []
  );

  const resolveWrongAnswer = useCallback((wrongId: string) => {
    setState((prev) => ({
      ...prev,
      wrongAnswers: prev.wrongAnswers.map((w) =>
        w.id === wrongId ? { ...w, resolved: true } : w
      ),
    }));
  }, []);

  const addExamAttempt = useCallback(
    (attempt: ExamAttempt, wrongItems: WrongAnswerRecord[]) => {
      setState((prev) => ({
        ...prev,
        examHistory: [attempt, ...prev.examHistory].slice(0, 50),
        wrongAnswers: [...wrongItems, ...prev.wrongAnswers].slice(0, 100),
        dailyActivity: bumpTodayActivity(prev.dailyActivity, {
          exercisesCompleted: attempt.totalQuestions,
          correctCount: attempt.mcqCorrect,
        }),
      }));
    },
    []
  );

  const addCustomFormula = useCallback((formula: FormulaItem) => {
    setState((prev) => ({
      ...prev,
      customFormulas: [...prev.customFormulas, { ...formula, isCustom: true }],
    }));
  }, []);

  const updateFormula = useCallback((formula: FormulaItem) => {
    setState((prev) => {
      const isInCustom = prev.customFormulas.some((f) => f.id === formula.id);
      if (isInCustom) {
        return {
          ...prev,
          customFormulas: prev.customFormulas.map((f) =>
            f.id === formula.id ? formula : f
          ),
        };
      }
      return {
        ...prev,
        editedFormulas: {
          ...prev.editedFormulas,
          [formula.id]: formula,
        },
      };
    });
  }, []);

  const resetEditedFormula = useCallback((formulaId: string) => {
    setState((prev) => {
      const nextEdited = { ...prev.editedFormulas };
      delete nextEdited[formulaId];
      return {
        ...prev,
        editedFormulas: nextEdited,
      };
    });
  }, []);

  const deleteCustomFormula = useCallback((formulaId: string) => {
    setState((prev) => ({
      ...prev,
      customFormulas: prev.customFormulas.filter((f) => f.id !== formulaId),
      learnedFormulaIds: prev.learnedFormulaIds.filter((id) => id !== formulaId),
    }));
  }, []);

  const addCustomLesson = useCallback((lesson: LessonItem) => {
    setState((prev) => ({
      ...prev,
      customLessons: [...prev.customLessons, { ...lesson, isCustom: true }],
    }));
  }, []);

  const addCustomExercise = useCallback((exercise: ExerciseItem) => {
    setState((prev) => ({
      ...prev,
      customExercises: [{ ...exercise, isCustom: true }, ...prev.customExercises],
    }));
  }, []);

  const addTutorSolution = useCallback((solution: TutorSolution) => {
    setState((prev) => ({
      ...prev,
      tutorHistory: [solution, ...prev.tutorHistory].slice(0, 25),
    }));
  }, []);

  const exportAllData = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importAllData = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<AppStateData>;
      if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
        return { ok: false, message: 'Tệp JSON không đúng định dạng dữ liệu MATH MASTER 9.' };
      }
      const fallback = createEmptyAppState();
      setState({
        ...fallback,
        ...parsed,
        settings: { ...fallback.settings, ...parsed.settings },
      });
      return { ok: true, message: 'Khôi phục dữ liệu học tập thành công!' };
    } catch {
      return { ok: false, message: 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại.' };
    }
  }, []);

  const resetToSampleData = useCallback(() => {
    setState(createSampleAppState());
  }, []);

  const clearAllProgress = useCallback(() => {
    setState((prev) => createEmptyAppState(prev.settings));
  }, []);

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedLessonId,
        setSelectedLessonId,
        selectedFormulaId,
        setSelectedFormulaId,
        openLesson,
        openFormula,
        state,
        updateSettings,
        toggleTheme,
        toggleLessonComplete,
        toggleFormulaLearned,
        recordExerciseResult,
        resolveWrongAnswer,
        addExamAttempt,
        addCustomFormula,
        updateFormula,
        resetEditedFormula,
        deleteCustomFormula,
        addCustomLesson,
        addCustomExercise,
        addTutorSolution,
        exportAllData,
        importAllData,
        resetToSampleData,
        clearAllProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
