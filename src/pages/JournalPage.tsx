import { Bookmark, BookmarkCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { JOURNAL_DISPATCHES } from '../data/journal';
import type { JournalDispatch } from '../types/architecture';
import { readStorage, writeStorage } from '../utils/storage';

const CATEGORIES: Array<'All' | JournalDispatch['category']> = [
  'All',
  'Monograph',
  'Exhibition',
  'Material Research',
  'Lecture',
];

export function JournalPage() {
  const [category, setCategory] = useState<'All' | JournalDispatch['category']>('All');
  const [activeArticle, setActiveArticle] = useState<JournalDispatch | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>('journal_bookmarks', [])
  );

  useEffect(() => {
    writeStorage('journal_bookmarks', savedIds);
  }, [savedIds]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visible =
    category === 'All'
      ? JOURNAL_DISPATCHES
      : JOURNAL_DISPATCHES.filter((d) => d.category === category);

  return (
    <div className="mx-auto max-w-[1440px] px-6 pt-28 pb-24 md:px-10 md:pt-36">
      <div className="border-b hairline-border pb-8">
        <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Studio Journal</p>
        <div className="mt-3 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif-display text-4xl md:text-5xl">
              Monographs, Essays &amp; Exhibitions
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--ink-secondary)]">
              Notes on thermal mass, reversible timber joinery, and quiet spatial proportions from
              our Copenhagen and Zurich workbenches.
            </p>
          </div>
          <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
            Reading list: {savedIds.length} saved locally
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter journal dispatches">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`h-9 rounded-[4px] border px-4 text-sm transition-colors ${
                category === cat
                  ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--surface-paper)]'
                  : 'hairline-border text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        {visible.map((entry) => {
          const isSaved = savedIds.includes(entry.id);
          return (
            <article
              key={entry.id}
              className="flex flex-col overflow-hidden rounded-[4px] border hairline-border bg-[var(--surface-elevated)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--surface-sand)]">
                <img
                  src={entry.coverImage}
                  alt={entry.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <div className="flex items-center justify-between gap-4 font-mono-tech text-xs text-[var(--ink-muted)]">
                  <span>
                    {entry.category} · {entry.date}
                  </span>
                  <span>{entry.readingTime}</span>
                </div>

                <h2 className="mt-3 font-serif-display text-2xl leading-snug md:text-3xl">
                  {entry.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between border-t hairline-border pt-5 mt-6">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(entry)}
                    className="text-sm font-medium text-[var(--accent-bronze)] hover:underline"
                  >
                    Read full essay
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleSave(entry.id)}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? 'Remove from reading list' : 'Save to reading list'}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck size={15} strokeWidth={1.5} className="text-[var(--accent-bronze)]" />
                        Saved
                      </>
                    ) : (
                      <>
                        <Bookmark size={15} strokeWidth={1.5} />
                        Save
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Accessible Essay Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191715]/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border hairline-border bg-[var(--surface-paper)] p-6 text-[var(--ink-primary)] shadow-xl md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b hairline-border pb-4">
              <div>
                <p className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  {activeArticle.category} · {activeArticle.location} · {activeArticle.date}
                </p>
                <h2 id="journal-modal-title" className="mt-2 font-serif-display text-3xl">
                  {activeArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close essay reader"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border hairline-border hover:bg-[var(--surface-sand)]"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-[4px] bg-[var(--surface-sand)]">
              <img
                src={activeArticle.coverImage}
                alt={activeArticle.title}
                className="h-64 w-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {activeArticle.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t hairline-border pt-5">
              <button
                type="button"
                onClick={() => toggleSave(activeArticle.id)}
                className="inline-flex items-center gap-2 rounded-[4px] border hairline-border px-4 py-2 text-xs font-medium hover:bg-[var(--surface-elevated)]"
              >
                {savedIds.includes(activeArticle.id) ? (
                  <>
                    <BookmarkCheck size={14} strokeWidth={1.5} className="text-[var(--accent-bronze)]" />
                    Saved in reading list
                  </>
                ) : (
                  <>
                    <Bookmark size={14} strokeWidth={1.5} />
                    Bookmark essay
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-[4px] bg-[var(--ink-primary)] px-4 py-2 text-xs font-medium text-[var(--surface-paper)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
