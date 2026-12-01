import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { JOURNAL_DISPATCHES } from '../data/journal';
import { MATERIALS } from '../data/materials';
import { PROJECTS } from '../data/projects';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const HERO_PLATES = [
  {
    src: '/images/arch-16-nordic-interior.jpg',
    slug: 'skagen-dune-house',
    projectTitle: 'Skagen Dune House',
    meta: 'Residential | North Jutland | 2026',
  },
  {
    src: '/images/arch-03-concrete-interior.jpg',
    slug: 'kunsthalle-aarau-annex',
    projectTitle: 'Kunsthalle Aarau Annex',
    meta: 'Cultural | Aargau | 2025',
  },
  {
    src: '/images/arch-15-nordic-interior.jpg',
    slug: 'hotel-vesterhav-sanctuary',
    projectTitle: 'Hotel Vesterhav',
    meta: 'Hospitality | Bornholm | 2026',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeMaterialId, setActiveMaterialId] = useState(MATERIALS[0].id);

  const activePlate = HERO_PLATES[heroIndex];
  const featured = PROJECTS.slice(0, 4);
  const activeMaterial = MATERIALS.find((m) => m.id === activeMaterialId) || MATERIALS[0];

  const stepPlate = (dir: -1 | 1) => {
    setHeroIndex((prev) => (prev + dir + HERO_PLATES.length) % HERO_PLATES.length);
  };

  return (
    <div>
      {/* Full-bleed Architectural Hero */}
      <section className="relative h-[84vh] min-h-[580px] max-h-[860px] w-full overflow-hidden bg-[#262320]">
        <img
          src={activePlate.src}
          alt={`${activePlate.projectTitle} architectural interior view`}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#191715]/85 via-[#191715]/30 to-[#191715]/40"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-12 md:px-10 md:pb-16">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl text-[#F5F1E5]">
              <h1 className="font-serif-display text-4xl leading-[1.04] font-medium sm:text-5xl md:text-6xl">
                Quiet spaces shaped by stone, timber, and Nordic light
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E7E1D3] md:text-lg">
                Residential pavilions, cultural institutions, and tactile interiors crafted across
                Denmark and Switzerland.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/projects');
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#F5F1E5] px-6 text-sm font-medium text-[#383839] transition-colors hover:bg-[#EAE5D9]"
                >
                  Explore selected works
                  <ArrowRight size={16} strokeWidth={1.5} />
                </a>
                <a
                  href={`#/projects/${activePlate.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects/${activePlate.slug}`);
                  }}
                  className="inline-flex h-11 items-center gap-1.5 border-b border-[#F5F1E5]/60 px-1 text-sm text-[#F5F1E5] transition-opacity hover:opacity-75"
                >
                  View {activePlate.projectTitle}
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Quiet Architectural Plate Switcher */}
            <div className="flex items-center gap-4 self-start rounded-[4px] border border-[#F5F1E5]/25 bg-[#191715]/55 px-4 py-2.5 text-[#F5F1E5] backdrop-blur-sm md:self-end">
              <div className="min-w-[170px]">
                <p className="font-mono-tech text-[11px] text-[#D7D2C8]">
                  Plate {String(heroIndex + 1).padStart(2, '0')} / {String(HERO_PLATES.length).padStart(2, '0')}
                </p>
                <p className="mt-0.5 text-xs font-medium">{activePlate.projectTitle}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepPlate(-1)}
                  aria-label="Previous featured architectural plate"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#F5F1E5]/25 transition-colors hover:bg-[#F5F1E5]/15"
                >
                  <ArrowLeft size={15} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => stepPlate(1)}
                  aria-label="Next featured architectural plate"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#F5F1E5]/25 transition-colors hover:bg-[#F5F1E5]/15"
                >
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Monograph Works Spread */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-col justify-between gap-4 border-b hairline-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">01 · Selected Works</p>
            <h2 className="mt-2 font-serif-display text-3xl md:text-4xl">
              Recent commissions &amp; spatial monographs
            </h2>
          </div>
          <a
            href="#/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-bronze)]"
          >
            All 6 works in archive
            <ArrowRight size={15} strokeWidth={1.5} />
          </a>
        </div>

        {/* Row 1: Wide 3:2 + Vertical 3:4 asymmetric monograph pairing */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ProjectCard
              project={featured[0]}
              aspect="landscape"
              onSelect={(slug) => onNavigate(`/projects/${slug}`)}
            />
          </div>
          <div className="lg:col-span-5">
            <ProjectCard
              project={PROJECTS[4]}
              aspect="portrait"
              onSelect={(slug) => onNavigate(`/projects/${slug}`)}
            />
          </div>
        </div>

        {/* Row 2: Three balanced 3:2 architectural studies */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <ProjectCard
            project={featured[1]}
            aspect="landscape"
            onSelect={(slug) => onNavigate(`/projects/${slug}`)}
          />
          <ProjectCard
            project={featured[2]}
            aspect="landscape"
            onSelect={(slug) => onNavigate(`/projects/${slug}`)}
          />
          <ProjectCard
            project={featured[3]}
            aspect="landscape"
            onSelect={(slug) => onNavigate(`/projects/${slug}`)}
          />
        </div>
      </section>

      {/* Studio Ethos & Practice Split */}
      <section className="border-y hairline-border bg-[var(--surface-elevated)]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <div className="md:col-span-5">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">02 · Architectural Ethos</p>
            <h2 className="mt-3 font-serif-display text-3xl leading-[1.12] md:text-4xl">
              Architecture begins where material honesty meets northern daylight
            </h2>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t hairline-border pt-6">
              <div>
                <p className="font-serif-display text-3xl">2016</p>
                <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">Founded</p>
              </div>
              <div>
                <p className="font-serif-display text-3xl">18</p>
                <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">Built Works</p>
              </div>
              <div>
                <p className="font-serif-display text-3xl">02</p>
                <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">Studios</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 md:col-span-6 md:col-start-7">
            <div className="space-y-5 text-base leading-relaxed text-[var(--ink-secondary)]">
              <p>
                Led by partners Freja Hald and Kaspar Vester between Copenhagen and Zurich, our
                practice treats building envelope, interior joinery, and tactile furniture as one
                continuous tectonic thought.
              </p>
              <p>
                Every project is developed at 1:20 physical model scale alongside full-size timber,
                limestone, and mineral plaster mockups—ensuring thresholds age with quiet gravity
                rather than decorative excess.
              </p>
            </div>
            <div>
              <a
                href="#/practice"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/practice');
                }}
                className="inline-flex h-10 items-center gap-2 rounded-[4px] border hairline-border px-5 text-sm font-medium transition-colors hover:bg-[var(--surface-sand)]"
              >
                Read about the practice
                <ArrowRight size={15} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tactile Material Library Sampler */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">03 · Material Library</p>
            <h2 className="mt-2 font-serif-display text-3xl md:text-4xl">
              Primary mineral &amp; timber palette
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-secondary)]">
            Select a specimen below to inspect origin, surface treatment, and typical architectural
            application.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
            {MATERIALS.map((mat) => {
              const selected = mat.id === activeMaterial.id;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setActiveMaterialId(mat.id)}
                  className={`flex flex-col items-start rounded-[4px] border p-4 text-left transition-colors ${
                    selected
                      ? 'border-[var(--accent-bronze)] bg-[var(--surface-elevated)]'
                      : 'hairline-border bg-transparent hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  <span
                    className="h-12 w-full rounded-[2px] border hairline-border"
                    style={{ backgroundColor: mat.swatchHex }}
                    aria-hidden="true"
                  />
                  <span className="mt-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {mat.category}
                  </span>
                  <span className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                    {mat.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-6 md:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4 border-b hairline-border pb-4">
                <div>
                  <p className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                    Specimen · {activeMaterial.category}
                  </p>
                  <h3 className="mt-1 font-serif-display text-2xl">{activeMaterial.name}</h3>
                </div>
                <span
                  className="h-10 w-10 shrink-0 rounded-[2px] border hairline-border"
                  style={{ backgroundColor: activeMaterial.swatchHex }}
                  aria-hidden="true"
                />
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-mono-tech text-xs text-[var(--ink-muted)]">Origin</dt>
                  <dd className="mt-0.5 text-[var(--ink-primary)]">{activeMaterial.origin}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-xs text-[var(--ink-muted)]">Surface Finish</dt>
                  <dd className="mt-0.5 text-[var(--ink-primary)]">{activeMaterial.finish}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-xs text-[var(--ink-muted)]">Tactile Behavior</dt>
                  <dd className="mt-0.5 leading-relaxed text-[var(--ink-secondary)]">
                    {activeMaterial.tactileNote}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-xs text-[var(--ink-muted)]">Application</dt>
                  <dd className="mt-0.5 text-[var(--ink-primary)]">{activeMaterial.application}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t hairline-border pt-4">
              <a
                href="#/practice"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/practice');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-bronze)]"
              >
                Explore full material methodology
                <ArrowRight size={15} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Journal Preview Strip */}
      <section className="border-t hairline-border bg-[var(--surface-paper)]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10">
          <div className="flex flex-col justify-between gap-4 border-b hairline-border pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">04 · Journal &amp; Notes</p>
              <h2 className="mt-2 font-serif-display text-3xl md:text-4xl">
                Essays, lectures &amp; studio dispatches
              </h2>
            </div>
            <a
              href="#/journal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/journal');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-[var(--accent-bronze)]"
            >
              Read journal archive
              <ArrowRight size={15} strokeWidth={1.5} />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {JOURNAL_DISPATCHES.slice(0, 3).map((entry) => (
              <article key={entry.id} className="flex flex-col justify-between border-b hairline-border pb-6 md:border-b-0 md:pb-0">
                <div>
                  <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {entry.category} · {entry.date}
                  </p>
                  <h3 className="mt-2 font-serif-display text-2xl leading-snug">{entry.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {entry.excerpt}
                  </p>
                </div>
                <div className="mt-5">
                  <a
                    href="#/journal"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/journal');
                    }}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-bronze)] hover:underline"
                  >
                    Read dispatch
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Commission CTA Band */}
      <section className="border-t hairline-border bg-[var(--surface-elevated)]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:px-10 md:py-20">
          <div className="max-w-xl">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">05 · New Commissions</p>
            <h2 className="mt-2 font-serif-display text-3xl md:text-4xl">
              Planning a private residence, cultural space, or hospitality interior
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              We take on six to eight full-scope commissions annually across Northern Europe and the
              Alpine region. Share initial site context and scope to schedule an introductory studio
              review.
            </p>
          </div>
          <a
            href="#/inquire"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/inquire');
            }}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[4px] bg-[var(--ink-primary)] px-6 text-sm font-medium text-[var(--surface-paper)] transition-opacity hover:opacity-85"
          >
            Initiate project inquiry
            <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </div>
      </section>
    </div>
  );
}
