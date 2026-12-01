import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export type RoutePath =
  | '/'
  | '/projects'
  | `/projects/${string}`
  | '/practice'
  | '/journal'
  | '/inquire';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'Projects', path: '/projects' },
  { label: 'Practice', path: '/practice' },
  { label: 'Journal', path: '/journal' },
  { label: 'Inquire', path: '/inquire' },
];

export function Header({ currentPath, onNavigate, isDark, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeTop = currentPath === '/' && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLink = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isHomeTop
            ? 'bg-gradient-to-b from-[#191715]/55 via-[#191715]/25 to-transparent text-[#F5F1E5]'
            : 'border-b hairline-border bg-[var(--surface-paper)]/95 text-[var(--ink-primary)] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-20 md:px-10">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/');
            }}
            className="text-base font-medium tracking-[0.14em] uppercase transition-opacity hover:opacity-75"
          >
            Hald &amp; Vester
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const active =
                currentPath === item.path ||
                (item.path === '/projects' && currentPath.startsWith('/projects/'));
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-opacity hover:opacity-70 ${
                    active
                      ? 'after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-current'
                      : 'opacity-85'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to warm limestone theme' : 'Switch to charcoal monograph theme'}
              title={isDark ? 'Warm Limestone mode' : 'Charcoal Monograph mode'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded border transition-colors ${
                isHomeTop
                  ? 'border-[#F5F1E5]/30 text-[#F5F1E5] hover:bg-[#F5F1E5]/10'
                  : 'hairline-border text-[var(--ink-primary)] hover:bg-[var(--surface-sand)]'
              }`}
            >
              {isDark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex h-9 w-9 items-center justify-center rounded border md:hidden ${
                isHomeTop
                  ? 'border-[#F5F1E5]/30 text-[#F5F1E5] hover:bg-[#F5F1E5]/10'
                  : 'hairline-border text-[var(--ink-primary)] hover:bg-[var(--surface-sand)]'
              }`}
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[var(--surface-paper)] px-6 py-5 text-[var(--ink-primary)] md:hidden"
        >
          <div className="flex items-center justify-between border-b hairline-border pb-4">
            <span className="text-base font-medium tracking-[0.14em] uppercase">
              Hald &amp; Vester
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded border hairline-border hover:bg-[var(--surface-sand)]"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-6" aria-label="Mobile links">
            {[{ label: 'Home', path: '/' }, ...NAV_ITEMS].map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(item.path);
                  }}
                  className={`font-serif-display text-3xl transition-opacity ${
                    active ? 'text-[var(--accent-bronze)]' : 'hover:opacity-70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-auto border-t hairline-border pt-6 text-sm text-[var(--ink-muted)]">
            <p>Copenhagen &amp; Zurich</p>
            <p className="mt-1 font-mono-tech text-xs">studio@haldvester.example</p>
          </div>
        </div>
      )}
    </>
  );
}
