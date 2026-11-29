import React, { Suspense, lazy } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { DEFAULT_FORMULAS } from './data/formulas';
import { DEFAULT_LESSONS } from './data/lessons';
import { DEFAULT_EXERCISES } from './data/exercises';

const RoadmapPage = lazy(() =>
  import('./pages/RoadmapPage').then((m) => ({ default: m.RoadmapPage }))
);
const FormulasPage = lazy(() =>
  import('./pages/FormulasPage').then((m) => ({ default: m.FormulasPage }))
);
const LessonsPage = lazy(() =>
  import('./pages/LessonsPage').then((m) => ({ default: m.LessonsPage }))
);
const TutorPage = lazy(() =>
  import('./pages/TutorPage').then((m) => ({ default: m.TutorPage }))
);
const PracticePage = lazy(() =>
  import('./pages/PracticePage').then((m) => ({ default: m.PracticePage }))
);
const ExamPage = lazy(() =>
  import('./pages/ExamPage').then((m) => ({ default: m.ExamPage }))
);
const AnalyticsPage = lazy(() =>
  import('./pages/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage }))
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);

const PageLoader: React.FC = () => (
  <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
    <div className="flex items-center gap-3 text-sm font-semibold text-blue-600 dark:text-blue-400">
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
      Đang tải nội dung học tập...
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const { activeTab, state } = useApp();
  const totalFormulas = DEFAULT_FORMULAS.length + state.customFormulas.length;
  const allLessons = [...DEFAULT_LESSONS, ...state.customLessons];
  const totalExercises = DEFAULT_EXERCISES.length + state.customExercises.length;
  const nextLesson =
    allLessons.find((l) => !state.completedLessonIds.includes(l.id)) ??
    allLessons[0];

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardPage
            totalFormulas={totalFormulas}
            totalLessons={allLessons.length}
            totalExercises={totalExercises}
            nextLessonTitle={nextLesson?.title ?? 'Căn bậc hai'}
            nextLessonId={nextLesson?.id ?? 'lesson-1-can-bac-hai'}
          />
        );
      case 'roadmap':
        return <RoadmapPage />;
      case 'formulas':
        return <FormulasPage />;
      case 'lessons':
        return <LessonsPage />;
      case 'tutor':
        return <TutorPage />;
      case 'practice':
        return <PracticePage />;
      case 'exam':
        return <ExamPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return (
          <DashboardPage
            totalFormulas={totalFormulas}
            totalLessons={allLessons.length}
            totalExercises={totalExercises}
            nextLessonTitle={nextLesson?.title ?? 'Căn bậc hai'}
            nextLessonId={nextLesson?.id ?? 'lesson-1-can-bac-hai'}
          />
        );
    }
  };

  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>{renderPage()}</Suspense>
    </Layout>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
