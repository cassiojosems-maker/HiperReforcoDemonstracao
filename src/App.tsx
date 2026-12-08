import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { applyRouteMeta } from './utils/seo';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FirebaseProvider } from './contexts/FirebaseContext';
import { ChoicePage } from './pages/ChoicePage';
import { LandingPage } from './pages/LandingPage';

function RouteSync() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    applyRouteMeta(pathname);
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <BrowserRouter>
          <RouteSync />
          <Routes>
            <Route path="/" element={<ChoicePage />} />
            <Route
              path="/professores"
              element={<LandingPage audience="professores" />}
            />
            <Route
              path="/especialistas"
              element={<LandingPage audience="especialistas" />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
