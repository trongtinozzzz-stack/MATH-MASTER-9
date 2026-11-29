export type NavTab =
  | 'dashboard'
  | 'roadmap'
  | 'formulas'
  | 'lessons'
  | 'tutor'
  | 'practice'
  | 'exam'
  | 'analytics'
  | 'settings';

export type ThemeMode = 'light' | 'dark';

export type FormulaCategory = 'identity' | 'radical' | 'custom';

export interface FormulaExample {
  title: string;
  problem: string;
  steps: string[];
  result: string;
}

export interface FormulaPractice {
  question: string;
  hint: string;
  answer: string;
  solution: string;
  options?: string[];
  correctOptionIndex?: number;
}

export interface FormulaSymbol {
  symbol: string;
  meaning: string;
}

export interface FormulaItem {
  id: string;
  category: FormulaCategory;
  order: number;
  name: string;
  latex: string;
  conditions?: string;
  symbols?: FormulaSymbol[];
  explanation: string;
  recognition?: string;
  examples: FormulaExample[];
  practice: FormulaPractice;
  commonMistakes: string[];
  isCustom?: boolean;
}

export interface LessonSection {
  heading: string;
  content: string;
  keyFormulaLatex?: string;
  note?: string;
}

export interface LessonExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface LessonQuickCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonItem {
  id: string;
  chapterId: string;
  chapterName: string;
  stage: 1 | 2 | 3 | 4 | 5;
  order: number;
  title: string;
  summary: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Khá' | 'Nâng cao';
  estimatedMinutes: number;
  objectives: string[];
  sections: LessonSection[];
  examples: LessonExample[];
  commonPitfalls: string[];
  quickCheck: LessonQuickCheck;
  relatedFormulaIds: string[];
  isCustom?: boolean;
}

export type ExerciseLevel = 'Dễ' | 'Trung bình' | 'Khá' | 'Nâng cao';

export type ExerciseType =
  | 'Tính toán'
  | 'Phân tích đa thức'
  | 'Rút gọn biểu thức'
  | 'Chứng minh đẳng thức'
  | 'Tìm x'
  | 'Tìm điều kiện xác định'
  | 'Bài toán tổng hợp';

export interface ExerciseItem {
  id: string;
  title: string;
  level: ExerciseLevel;
  type: ExerciseType;
  topic: string;
  question: string;
  hint: string;
  answer: string;
  options?: string[];
  correctOptionIndex?: number;
  solutionSteps: string[];
  formulasUsed: string[];
  isCustom?: boolean;
}

export type ExamTypeId = '45m' | '60m' | '90m' | 'v10';

export interface ExamQuestion {
  id: string;
  kind: 'mcq' | 'essay';
  topic: string;
  points: number;
  question: string;
  options?: string[];
  correctIndex?: number;
  answer: string;
  solutionSteps: string[];
  rubric?: string[];
}

export interface ExamTemplate {
  id: string;
  type: ExamTypeId;
  title: string;
  subtitle: string;
  durationMinutes: number;
  description: string;
  badge: string;
  questions: ExamQuestion[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  examType: ExamTypeId;
  dateIso: string;
  durationSecondsUsed: number;
  totalQuestions: number;
  mcqCorrect: number;
  mcqTotal: number;
  score: number;
  wrongQuestionIds: string[];
}

export interface WrongAnswerRecord {
  id: string;
  source: 'practice' | 'exam';
  question: string;
  userAnswer: string;
  correctAnswer: string;
  topic: string;
  timestamp: string;
  exerciseId?: string;
  resolved?: boolean;
}

export interface DailyStudyRecord {
  date: string;
  minutes: number;
  exercisesCompleted: number;
  correctCount: number;
  lessonsCompleted: number;
}

export interface UserSettings {
  studentName: string;
  targetSchool: string;
  targetScore: number;
  theme: ThemeMode;
  mathScale: 'normal' | 'large';
  lowPowerMode: boolean;
}

export interface TutorKnowledgeRef {
  name: string;
  latex: string;
  reason: string;
}

export interface TutorStepExplanation {
  line: string;
  explanation: string;
}

export interface TutorSolution {
  id: string;
  problemText: string;
  mathType: string;
  difficulty: ExerciseLevel;
  step1Analysis: string;
  step2Knowledge: TutorKnowledgeRef[];
  step3Transformations: string[];
  step4Explanations: TutorStepExplanation[];
  step5Conclusion: string;
  step6QuickTip: string;
  step7SimilarProblem: {
    question: string;
    hint: string;
    answer: string;
    solution: string;
  };
  createdAt: string;
}

export interface AppStateData {
  settings: UserSettings;
  completedLessonIds: string[];
  learnedFormulaIds: string[];
  completedExerciseIds: string[];
  correctExerciseIds: string[];
  wrongAnswers: WrongAnswerRecord[];
  examHistory: ExamAttempt[];
  dailyActivity: DailyStudyRecord[];
  customFormulas: FormulaItem[];
  editedFormulas: Record<string, FormulaItem>;
  customLessons: LessonItem[];
  customExercises: ExerciseItem[];
  tutorHistory: TutorSolution[];
}
