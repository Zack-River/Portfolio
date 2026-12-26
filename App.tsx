import React, { Suspense, lazy, useEffect } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout';

const ArabicLayout = lazy(() => import('./components/ArabicLayout'));
const Home = lazy(() => import('./pages/Home'));
const Work = lazy(() => import('./pages/Work'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const NotFound = lazy(() => import('./pages/ProjectPage').then((m) => ({ default: m.NotFound })));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const Story = lazy(() => import('./pages/Story'));
const StoryStop = lazy(() => import('./pages/StoryStop'));
const StoryLast = lazy(() => import('./pages/StoryLast'));
const Cv = lazy(() => import('./pages/Cv'));

const page = (node: React.ReactNode) => <Suspense fallback={<div className="wait" />}>{node}</Suspense>;

/** Case studies used to have their Arabic at /projects/<id>/ar. */
const OldArabic: React.FC = () => <Navigate to={`/ar/projects/${useParams().id}`} replace />;

const pages = (
  <>
    <Route index element={page(<Home />)} />
    <Route path="projects" element={page(<Work />)} />
    <Route path="projects/:id" element={page(<ProjectPage />)} />
    <Route path="projects/:id/ar" element={<OldArabic />} />
    <Route path="story" element={page(<Story />)} />
    <Route path="story/last" element={page(<StoryLast />)} />
    <Route path="story/:id" element={page(<StoryStop />)} />
    <Route path="about" element={page(<About />)} />
    <Route path="services" element={page(<Services />)} />
    <Route path="contact" element={page(<Contact />)} />
    <Route path="cv" element={page(<Cv />)} />
    <Route path="work" element={<Navigate to="../projects" replace />} />
    <Route path="*" element={page(<NotFound />)} />
  </>
);

/** Carried over from the previous site: no context menu and no inspector shortcuts. */
function useGuards() {
  useEffect(() => {
    const menu = (e: MouseEvent) => e.preventDefault();
    const keys = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      const combo = e.ctrlKey || e.metaKey;
      if (key === 'F12' || (combo && e.shiftKey && 'ICJ'.includes(key)) || (combo && key === 'U')) e.preventDefault();
    };
    document.addEventListener('contextmenu', menu);
    document.addEventListener('keydown', keys);
    return () => {
      document.removeEventListener('contextmenu', menu);
      document.removeEventListener('keydown', keys);
    };
  }, []);
}

/** Every address. index.tsx puts it in the browser, entry-server.tsx draws it while building. */
const App: React.FC = () => {
  useGuards();
  return (
    <Routes>
      <Route element={<Layout />}>{pages}</Route>
      <Route path="ar" element={page(<ArabicLayout />)}>{pages}</Route>
    </Routes>
  );
};

export default App;
