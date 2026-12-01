import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { MATERIALS } from '../data/materials';
import type { MaterialSpecimen } from '../types/architecture';

interface PracticePageProps {
  onNavigate: (path: string) => void;
}

const MATERIAL_FILTERS: Array<'All' | MaterialSpecimen['category']> = [
  'All',
  'Timber',
  'Stone',
  'Mineral',
  'Metal',
];

export function PracticePage({ onNavigate }: PracticePageProps) {
  const [matFilter, setMatFilter] = useState<'All' | MaterialSpecimen['category']>('All');

  const visibleMaterials =
    matFilter === 'All' ? MATERIALS : MATERIALS.filter((m) => m.category === matFilter);

  return (
    <div className="mx-auto max-w-[1440px] px-6 pt-28 pb-24 md:px-10 md:pt-36">
      {/* Header */}
      <div className="grid grid-cols-1 gap-10 border-b hairline-border pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Practice &amp; Studio</p>
          <h1 className="mt-3 font-serif-display text-4xl leading-[1.06] md:text-6xl">
            Quiet permanence rooted in place, joinery, and mineral craft
          </h1>
        </div>
        <div className="flex flex-col justify-end lg:col-span-5">
          <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
            Founded in 2016 in Copenhagen and expanded to Zurich in 2020, Hald &amp; Vester operates
            as a 24-person architectural workshop uniting spatial architecture, custom millwork, and
            curatorial exhibition design.
          </p>
        </div>
      </div>

      {/* Architectural Studio Image + Pillars */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="overflow-hidden rounded-[4px] bg-[var(--surface-sand)] lg:col-span-7">
          <img
            src="/images/arch-13-studio-craft.jpg"
            alt="Custom oak and brushed steel plinth inside Hald & Vester Copenhagen studio"
            className="h-[380px] w-full object-cover md:h-[520px]"
          />
        </div>

        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="space-y-8">
            <div className="border-b hairline-border pb-6">
              <p className="font-mono-tech text-xs text-[var(--accent-bronze)]">01 · Site &amp; Light</p>
              <h2 className="mt-2 font-serif-display text-2xl">Calibrated northern apertures</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Before drawing a facade, we study solar azimuth, prevailing wind, and surrounding
                stone or timber vernacular at 1:100 contour scale.
              </p>
            </div>

            <div className="border-b hairline-border pb-6">
              <p className="font-mono-tech text-xs text-[var(--accent-bronze)]">02 · Tactile Matter</p>
              <h2 className="mt-2 font-serif-display text-2xl">Honest patina over coatings</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                We favor soap-washed pine, honed limestone, slaked lime plaster, and unlacquered
                brass assemblies engineered to weather gracefully over decades.
              </p>
            </div>

            <div>
              <p className="font-mono-tech text-xs text-[var(--accent-bronze)]">03 · Model Workshop</p>
              <h2 className="mt-2 font-serif-display text-2xl">1:20 physical verification</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Every threshold, staircase return, and window reveal is tested in our Copenhagen wood
                shop using full-thickness stone and timber samples.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Partners & Studios */}
      <section className="mt-20 border-t hairline-border pt-14">
        <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Leadership &amp; Workshops</p>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-6">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Founding Partner · Copenhagen</p>
            <h3 className="mt-2 font-serif-display text-2xl">Freja Hald, MAA</h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Educated at the Royal Danish Academy; directs coastal residential commissions,
              hospitality interiors, and bespoke cabinetry research.
            </p>
          </div>

          <div className="rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-6">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Founding Partner · Zurich</p>
            <h3 className="mt-2 font-serif-display text-2xl">Kaspar Vester, SIA</h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Trained at ETH Zurich; leads civic museums, concrete gallery extensions, and Alpine
              stone structures across Switzerland and Germany.
            </p>
          </div>

          <div className="rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-6">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Denmark Studio</p>
            <h3 className="mt-2 font-serif-display text-2xl">Copenhagen</h3>
            <p className="mt-3 text-sm text-[var(--ink-secondary)]">
              Bredgade 45, 2. sal
              <br />
              1260 København K
            </p>
            <p className="mt-3 font-mono-tech text-xs text-[var(--ink-muted)]">
              Model shop &amp; timber archive
            </p>
          </div>

          <div className="rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-6">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Switzerland Studio</p>
            <h3 className="mt-2 font-serif-display text-2xl">Zurich</h3>
            <p className="mt-3 text-sm text-[var(--ink-secondary)]">
              Talstrasse 82
              <br />
              8001 Zürich
            </p>
            <p className="mt-3 font-mono-tech text-xs text-[var(--ink-muted)]">
              Civic architecture &amp; stone lab
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Material Archive */}
      <section className="mt-20 border-t hairline-border pt-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Material Archive</p>
            <h2 className="mt-2 font-serif-display text-3xl md:text-4xl">
              Specified tectonic assemblies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter materials by family">
            {MATERIAL_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setMatFilter(cat)}
                aria-pressed={matFilter === cat}
                className={`h-8 rounded-[4px] border px-3 text-xs font-medium transition-colors ${
                  matFilter === cat
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--surface-paper)]'
                    : 'hairline-border text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleMaterials.map((mat) => (
            <article
              key={mat.id}
              className="flex flex-col rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  {mat.category}
                </span>
                <span
                  className="h-6 w-12 rounded-[2px] border hairline-border"
                  style={{ backgroundColor: mat.swatchHex }}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-3 font-serif-display text-2xl">{mat.name}</h3>
              <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">{mat.origin}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {mat.tactileNote}
              </p>
              <p className="mt-auto border-t hairline-border pt-4 text-xs text-[var(--ink-muted)]">
                <strong className="font-medium text-[var(--ink-primary)]">Use:</strong>{' '}
                {mat.application}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-16 flex justify-end">
        <a
          href="#/inquire"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/inquire');
          }}
          className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[var(--ink-primary)] px-6 text-sm font-medium text-[var(--surface-paper)] transition-opacity hover:opacity-85"
        >
          Discuss a new commission
          <ArrowRight size={16} strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
