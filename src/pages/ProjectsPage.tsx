import { ArrowUpRight, LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';
import type { ProjectStatus, ProjectTypology } from '../types/architecture';
import { readStorage, writeStorage } from '../utils/storage';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

interface StoredFilters {
  typology: 'All' | ProjectTypology;
  status: 'All' | ProjectStatus;
  year: string;
  query: string;
  viewMode: 'grid' | 'index';
}

const DEFAULT_FILTERS: StoredFilters = {
  typology: 'All',
  status: 'All',
  year: 'All',
  query: '',
  viewMode: 'grid',
};

const TYPOLOGIES: Array<'All' | ProjectTypology> = [
  'All',
  'Residential',
  'Cultural',
  'Hospitality',
  'Workspace',
];

const STATUSES: Array<'All' | ProjectStatus> = ['All', 'Built', 'In Construction', 'Concept'];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filters, setFilters] = useState<StoredFilters>(() =>
    readStorage<StoredFilters>('projects_filters', DEFAULT_FILTERS)
  );

  useEffect(() => {
    writeStorage('projects_filters', filters);
  }, [filters]);

  const years = useMemo(() => {
    const uniq = Array.from(new Set(PROJECTS.map((p) => String(p.year)))).sort((a, b) =>
      b.localeCompare(a)
    );
    return ['All', ...uniq];
  }, []);

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (filters.typology !== 'All' && p.typology !== filters.typology) return false;
      if (filters.status !== 'All' && p.status !== filters.status) return false;
      if (filters.year !== 'All' && String(p.year) !== filters.year) return false;
      if (q) {
        const hay = `${p.title} ${p.subtitle} ${p.location} ${p.typology} ${p.structuralSystem}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filters]);

  const hasActiveFilter =
    filters.typology !== 'All' ||
    filters.status !== 'All' ||
    filters.year !== 'All' ||
    filters.query.trim() !== '';

  const resetFilters = () => setFilters((prev) => ({ ...DEFAULT_FILTERS, viewMode: prev.viewMode }));

  return (
    <div className="mx-auto max-w-[1440px] px-6 pt-28 pb-24 md:px-10 md:pt-36">
      {/* Header */}
      <div className="border-b hairline-border pb-8">
        <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Selected Works Archive</p>
        <div className="mt-3 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif-display text-4xl md:text-5xl">Projects &amp; Monographs</h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--ink-secondary)]">
              Built commissions, ongoing constructions, and architectural studies across residential,
              cultural, hospitality, and studio environments.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex self-start rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-1">
            <button
              type="button"
              onClick={() => setFilters((f) => ({ ...f, viewMode: 'grid' }))}
              aria-pressed={filters.viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-[3px] px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.viewMode === 'grid'
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-paper)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <LayoutGrid size={14} strokeWidth={1.5} />
              Editorial Grid
            </button>
            <button
              type="button"
              onClick={() => setFilters((f) => ({ ...f, viewMode: 'index' }))}
              aria-pressed={filters.viewMode === 'index'}
              className={`inline-flex items-center gap-1.5 rounded-[3px] px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.viewMode === 'index'
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-paper)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <List size={14} strokeWidth={1.5} />
              Specification Index
            </button>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-5 border-b hairline-border pb-8">
        {/* Typology Tabs */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by typology">
          {TYPOLOGIES.map((typ) => {
            const active = filters.typology === typ;
            return (
              <button
                key={typ}
                type="button"
                onClick={() => setFilters((f) => ({ ...f, typology: typ }))}
                aria-pressed={active}
                className={`h-9 rounded-[4px] border px-4 text-sm transition-colors ${
                  active
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--surface-paper)]'
                    : 'hairline-border bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {typ}
              </button>
            );
          })}
        </div>

        {/* Status, Year, Search Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <div className="relative">
              <Search
                size={16}
                strokeWidth={1.5}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--ink-muted)]"
              />
              <input
                id="project-search"
                type="search"
                value={filters.query}
                onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
                placeholder="Search by project, city, or material system"
                className="h-10 w-full rounded-[4px] border hairline-border bg-[var(--surface-elevated)] pr-4 pl-10 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="filter-status" className="sr-only">
              Completion status
            </label>
            <select
              id="filter-status"
              value={filters.status}
              onChange={(e) =>
                setFilters((f) => ({ ...f, status: e.target.value as StoredFilters['status'] }))
              }
              className="h-10 w-full rounded-[4px] border hairline-border bg-[var(--surface-elevated)] px-3 text-sm text-[var(--ink-primary)]"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All statuses' : s}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="filter-year" className="sr-only">
              Completion year
            </label>
            <select
              id="filter-year"
              value={filters.year}
              onChange={(e) => setFilters((f) => ({ ...f, year: e.target.value }))}
              className="h-10 w-full rounded-[4px] border hairline-border bg-[var(--surface-elevated)] px-3 text-sm text-[var(--ink-primary)]"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All years' : y}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-3 lg:col-span-2 lg:justify-end">
            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
              {filtered.length} {filtered.length === 1 ? 'work' : 'works'}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border hairline-border px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-sand)]"
              >
                <RotateCcw size={13} strokeWidth={1.5} />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Area */}
      {filtered.length === 0 ? (
        <div className="mt-16 rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-12 text-center">
          <p className="font-serif-display text-2xl">No matching commissions found</p>
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            Adjust your typology, year, or keyword criteria to view the studio archive.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-[4px] bg-[var(--ink-primary)] px-5 text-sm font-medium text-[var(--surface-paper)]"
          >
            <RotateCcw size={14} strokeWidth={1.5} />
            Reset all filters
          </button>
        </div>
      ) : filters.viewMode === 'grid' ? (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              aspect={idx % 4 === 1 ? 'portrait' : 'landscape'}
              onSelect={(slug) => onNavigate(`/projects/${slug}`)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b hairline-border font-mono-tech text-xs text-[var(--ink-muted)]">
                <th className="py-3 pr-4 font-normal">Project</th>
                <th className="py-3 pr-4 font-normal">Typology</th>
                <th className="py-3 pr-4 font-normal">Location</th>
                <th className="py-3 pr-4 font-normal">Area</th>
                <th className="py-3 pr-4 font-normal">Status</th>
                <th className="py-3 pr-4 font-normal">Year</th>
                <th className="py-3 text-right font-normal">Dossier</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => onNavigate(`/projects/${p.slug}`)}
                  className="cursor-pointer border-b hairline-border transition-colors hover:bg-[var(--surface-elevated)]"
                >
                  <td className="py-4 pr-4 font-serif-display text-xl text-[var(--ink-primary)]">
                    {p.title}
                  </td>
                  <td className="py-4 pr-4 text-[var(--ink-secondary)]">{p.typology}</td>
                  <td className="py-4 pr-4 text-[var(--ink-secondary)]">{p.location}</td>
                  <td className="py-4 pr-4 font-mono-tech text-xs text-[var(--ink-secondary)]">
                    {p.areaSqm} m²
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-secondary)]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          p.status === 'Built'
                            ? 'bg-[var(--accent-bronze)]'
                            : 'bg-[var(--ink-muted)]'
                        }`}
                      />
                      {p.status}
                    </span>
                  </td>
                  <td className="py-4 pr-4 font-mono-tech text-xs text-[var(--ink-muted)]">
                    {p.year}
                  </td>
                  <td className="py-4 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(`/projects/${p.slug}`);
                      }}
                      className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent-bronze)] hover:underline"
                    >
                      Open
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
