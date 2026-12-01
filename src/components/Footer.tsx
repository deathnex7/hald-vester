interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t hairline-border bg-[var(--surface-paper)] text-[var(--ink-primary)]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <p className="text-sm font-medium tracking-[0.14em] uppercase">
              Hald &amp; Vester
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              Architecture, interior spatial craft, and material research grounded in Nordic stone,
              untreated timber, and quiet daylight.
            </p>
            <p className="mt-6 font-mono-tech text-xs text-[var(--ink-muted)]">
              Independent Concept Portfolio — Fictional Studio Showcase
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-medium text-[var(--ink-muted)]">Index</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#/projects" onClick={(e) => go(e, '/projects')} className="hover:opacity-70">
                  Projects
                </a>
              </li>
              <li>
                <a href="#/practice" onClick={(e) => go(e, '/practice')} className="hover:opacity-70">
                  Practice &amp; Materials
                </a>
              </li>
              <li>
                <a href="#/journal" onClick={(e) => go(e, '/journal')} className="hover:opacity-70">
                  Journal
                </a>
              </li>
              <li>
                <a href="#/inquire" onClick={(e) => go(e, '/inquire')} className="hover:opacity-70">
                  Commission Inquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-medium text-[var(--ink-muted)]">Studios</p>
            <div className="mt-4 space-y-4 text-sm text-[var(--ink-secondary)]">
              <div>
                <p className="font-medium text-[var(--ink-primary)]">Copenhagen</p>
                <p>Bredgade 45, 2. sal, 1260 København K</p>
                <p className="font-mono-tech text-xs text-[var(--ink-muted)]">+45 33 14 00 82 (Sample)</p>
              </div>
              <div>
                <p className="font-medium text-[var(--ink-primary)]">Zurich</p>
                <p>Talstrasse 82, 8001 Zürich</p>
                <p className="font-mono-tech text-xs text-[var(--ink-muted)]">+41 44 210 00 40 (Sample)</p>
              </div>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <p className="text-xs font-medium text-[var(--ink-muted)]">Correspondence</p>
            <p className="mt-4 break-words text-sm text-[var(--ink-secondary)]">studio@haldvester.example</p>
            <p className="mt-1 break-words text-sm text-[var(--ink-secondary)]">press@haldvester.example</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t hairline-border pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>© 2026 Hald &amp; Vester Architects (Independent Concept)</p>
          <p className="font-mono-tech">55.6839° N · 12.5902° E — Copenhagen / Zurich</p>
        </div>
      </div>
    </footer>
  );
}
