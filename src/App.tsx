import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { InquirePage } from './pages/InquirePage';
import { JournalPage } from './pages/JournalPage';
import { PracticePage } from './pages/PracticePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { readStorage, writeStorage } from './utils/storage';

function parseHashRoute(): { path: string; query: URLSearchParams } {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathname, search] = raw.split('?');
  return {
    path: pathname.startsWith('/') ? pathname : `/${pathname}`,
    query: new URLSearchParams(search || ''),
  };
}

export function App() {
  const [route, setRoute] = useState(parseHashRoute);
  const [isDark, setIsDark] = useState<boolean>(() => readStorage<boolean>('dark_mode', false));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    writeStorage('dark_mode', isDark);
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextPath: string) => {
    const targetHash = `#${nextPath.startsWith('/') ? nextPath : `/${nextPath}`}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    window.location.hash = targetHash;
  };

  const renderPage = () => {
    if (route.path === '/' || route.path === '') {
      return <HomePage onNavigate={navigate} />;
    }
    if (route.path === '/projects') {
      return <ProjectsPage onNavigate={navigate} />;
    }
    if (route.path.startsWith('/projects/')) {
      const slug = route.path.replace('/projects/', '').replace(/\/$/, '');
      return <ProjectDetailPage key={slug} slug={slug} onNavigate={navigate} />;
    }
    if (route.path === '/practice') {
      return <PracticePage onNavigate={navigate} />;
    }
    if (route.path === '/journal') {
      return <JournalPage />;
    }
    if (route.path === '/inquire') {
      return <InquirePage initialTypology={route.query.get('typology') || undefined} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-paper)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[4px] focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--surface-paper)]"
      >
        Skip to content
      </a>

      <Header
        currentPath={route.path}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
