import { AppStateData, DailyStudyRecord } from '../types';

export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getOffsetDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return formatLocalDate(d);
}

export function createSampleDailyActivity(): DailyStudyRecord[] {
  const presets = [
    { daysAgo: 6, minutes: 35, exercisesCompleted: 6, correctCount: 5, lessonsCompleted: 1 },
    { daysAgo: 5, minutes: 42, exercisesCompleted: 8, correctCount: 7, lessonsCompleted: 1 },
    { daysAgo: 4, minutes: 25, exercisesCompleted: 4, correctCount: 3, lessonsCompleted: 0 },
    { daysAgo: 3, minutes: 55, exercisesCompleted: 10, correctCount: 9, lessonsCompleted: 1 },
    { daysAgo: 2, minutes: 48, exercisesCompleted: 7, correctCount: 6, lessonsCompleted: 1 },
    { daysAgo: 1, minutes: 60, exercisesCompleted: 11, correctCount: 9, lessonsCompleted: 1 },
    { daysAgo: 0, minutes: 20, exercisesCompleted: 3, correctCount: 3, lessonsCompleted: 0 },
  ];

  return presets.map((p) => ({
    date: getOffsetDate(p.daysAgo),
    minutes: p.minutes,
    exercisesCompleted: p.exercisesCompleted,
    correctCount: p.correctCount,
    lessonsCompleted: p.lessonsCompleted,
  }));
}

export function createSampleAppState(): AppStateData {
  return {
    settings: {
      studentName: 'Học sinh Lớp 9',
      targetSchool: 'THPT Chuyên / Công lập Top đầu',
      targetScore: 9.0,
      theme: 'light',
      mathScale: 'normal',
      lowPowerMode: false,
    },
    completedLessonIds: [
      'lesson-1-can-bac-hai',
      'lesson-2-can-thuc-bac-hai',
      'lesson-3-dkxd-can-thuc',
      'lesson-4-hang-dang-thuc',
    ],
    learnedFormulaIds: [
      'hdt-1',
      'hdt-2',
      'hdt-3',
      'rad-1',
      'rad-2',
      'rad-4',
      'rad-6',
    ],
    completedExerciseIds: [
      'ex-01',
      'ex-02',
      'ex-03',
      'ex-04',
      'ex-07',
      'ex-11',
      'ex-14',
      'ex-19',
    ],
    correctExerciseIds: [
      'ex-01',
      'ex-02',
      'ex-03',
      'ex-07',
      'ex-11',
      'ex-14',
    ],
    wrongAnswers: [
      {
        id: 'wrong-sample-1',
        source: 'practice',
        exerciseId: 'ex-04',
        topic: 'Hằng đẳng thức căn bậc hai',
        question: 'Rút gọn biểu thức $\\sqrt{(2 - \\sqrt{5})^2}$',
        userAnswer: '$2 - \\sqrt{5}$',
        correctAnswer: '$\\sqrt{5} - 2$',
        timestamp: new Date(Date.now() - 86400 * 1000).toISOString(),
        resolved: false,
      },
      {
        id: 'wrong-sample-2',
        source: 'practice',
        exerciseId: 'ex-19',
        topic: 'Đưa thừa số ra ngoài dấu căn',
        question: 'Với $x < 0$, đưa thừa số ra ngoài dấu căn của $\\sqrt{9x^2y}$ ($y \\ge 0$)',
        userAnswer: '$3x\\sqrt{y}$',
        correctAnswer: '$-3x\\sqrt{y}$',
        timestamp: new Date(Date.now() - 2 * 86400 * 1000).toISOString(),
        resolved: false,
      },
    ],
    examHistory: [
      {
        id: 'attempt-sample-1',
        examId: 'exam-45m-1',
        examTitle: 'Đề kiểm tra 45 phút – Chương I: Căn bậc hai',
        examType: '45m',
        dateIso: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
        durationSecondsUsed: 2140,
        totalQuestions: 10,
        mcqCorrect: 8,
        mcqTotal: 10,
        score: 8.0,
        wrongQuestionIds: ['q45-5', 'q45-9'],
      },
      {
        id: 'attempt-sample-2',
        examId: 'exam-60m-1',
        examTitle: 'Đề kiểm tra 60 phút – Đại số & Hình học giữa kỳ I',
        examType: '60m',
        dateIso: new Date(Date.now() - 1 * 86400 * 1000).toISOString(),
        durationSecondsUsed: 3020,
        totalQuestions: 12,
        mcqCorrect: 10,
        mcqTotal: 12,
        score: 8.3,
        wrongQuestionIds: ['q60-7', 'q60-11'],
      },
    ],
    dailyActivity: createSampleDailyActivity(),
    customFormulas: [],
    editedFormulas: {},
    customLessons: [],
    customExercises: [],
    tutorHistory: [],
  };
}

export function createEmptyAppState(existingSettings?: AppStateData['settings']): AppStateData {
  return {
    settings: existingSettings ?? {
      studentName: 'Học sinh Lớp 9',
      targetSchool: 'THPT Công lập / Chuyên',
      targetScore: 9.0,
      theme: 'light',
      mathScale: 'normal',
      lowPowerMode: false,
    },
    completedLessonIds: [],
    learnedFormulaIds: [],
    completedExerciseIds: [],
    correctExerciseIds: [],
    wrongAnswers: [],
    examHistory: [],
    dailyActivity: [
      {
        date: formatLocalDate(new Date()),
        minutes: 0,
        exercisesCompleted: 0,
        correctCount: 0,
        lessonsCompleted: 0,
      },
    ],
    customFormulas: [],
    editedFormulas: {},
    customLessons: [],
    customExercises: [],
    tutorHistory: [],
  };
}
