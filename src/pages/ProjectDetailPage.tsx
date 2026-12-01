import { ArrowLeft, ArrowRight, Check, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MATERIAL_BY_ID } from '../data/materials';
import { PROJECT_BY_SLUG, PROJECTS } from '../data/projects';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ProjectDetailPage({ slug, onNavigate }: ProjectDetailPageProps) {
  const project = PROJECT_BY_SLUG[slug] || PROJECTS[0];
  const [plateIdx, setPlateIdx] = useState(0);
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(project.materialIds[0]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const activePlate = project.plates[plateIdx] || project.plates[0];
  const activeMaterial = MATERIAL_BY_ID[selectedMaterialId];

  return (
    <div className="mx-auto max-w-[1440px] px-6 pt-28 pb-24 md:px-10 md:pt-36">
      {/* Back Nav */}
      <div>
        <a
          href="#/projects"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/projects');
          }}
          className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Back to selected works
        </a>
      </div>

      {/* Title & Summary Header */}
      <div className="mt-6 grid grid-cols-1 gap-8 border-b hairline-border pb-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-xs text-[var(--accent-bronze)]">
            {project.typology} · {project.status} · {project.year}
          </p>
          <h1 className="mt-3 font-serif-display text-4xl leading-[1.06] md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--ink-secondary)]">
            {project.subtitle}
          </p>
        </div>

        <div className="flex flex-col justify-end lg:col-span-5 lg:items-end">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
            <MapPin size={14} strokeWidth={1.5} />
            <span>
              {project.location} ({project.coordinates})
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(`/inquire?typology=${encodeURIComponent(project.typology)}`)}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-[4px] border hairline-border bg-[var(--surface-elevated)] px-5 text-sm font-medium transition-colors hover:bg-[var(--surface-sand)]"
          >
            Inquire about {project.typology.toLowerCase()} scope
            <ArrowRight size={15} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Interactive Architectural Plate Gallery */}
      <section aria-label="Architectural photograph plates" className="mt-10">
        <div className="overflow-hidden rounded-[4px] bg-[var(--surface-sand)]">
          <img
            src={activePlate.src}
            alt={activePlate.caption}
            className="h-[420px] w-full object-cover md:h-[620px]"
          />
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 border-b hairline-border pb-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--ink-secondary)]">
            <span className="mr-2 font-mono-tech text-xs text-[var(--ink-muted)]">
              Plate {String(plateIdx + 1).padStart(2, '0')} / {String(project.plates.length).padStart(2, '0')}
            </span>
            {activePlate.caption}
          </p>

          <div className="flex items-center gap-2">
            {project.plates.map((plate, i) => (
              <button
                key={plate.src}
                type="button"
                onClick={() => setPlateIdx(i)}
                aria-label={`View plate ${i + 1}`}
                aria-pressed={i === plateIdx}
                className={`overflow-hidden rounded-[3px] border transition-opacity ${
                  i === plateIdx
                    ? 'border-[var(--accent-bronze)] opacity-100'
                    : 'hairline-border opacity-55 hover:opacity-85'
                }`}
              >
                <img src={plate.src} alt="" className="h-12 w-16 object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Dossier Specs + Narrative */}
      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Technical Specification Sheet */}
        <aside className="lg:col-span-4">
          <div className="rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-6">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Project Specifications</p>
            <dl className="mt-5 divide-y hairline-border text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--ink-muted)]">Location</dt>
                <dd className="text-right font-medium">{project.location}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--ink-muted)]">Gross Area</dt>
                <dd className="text-right font-mono-tech">{project.areaSqm} m²</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--ink-muted)]">Discipline</dt>
                <dd className="text-right font-medium">{project.discipline}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--ink-muted)]">Status</dt>
                <dd className="text-right font-mono-tech">{project.status}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--ink-muted)]">Lead Partner</dt>
                <dd className="text-right font-medium">{project.leadPartner}</dd>
              </div>
              <div className="py-3">
                <dt className="text-[var(--ink-muted)]">Structural System</dt>
                <dd className="mt-1 leading-relaxed text-[var(--ink-primary)]">
                  {project.structuralSystem}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-[var(--ink-muted)]">Collaborators</dt>
                <dd className="mt-1 text-[var(--ink-secondary)]">
                  {project.collaborators.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>
        </aside>

        {/* Architectural Narrative + Interactive Material Palette */}
        <div className="lg:col-span-7 lg:col-start-6">
          <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Architectural Narrative</p>
          <div className="mt-4 space-y-5 text-base leading-relaxed text-[var(--ink-secondary)]">
            {project.narrative.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {/* Tactile Materials Palette */}
          <div className="mt-14 border-t hairline-border pt-10">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
              Specified Materials Palette
            </p>
            <h2 className="mt-2 font-serif-display text-2xl md:text-3xl">
              Inspect tectonic finishes
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.materialIds.map((mId) => {
                const mat = MATERIAL_BY_ID[mId];
                if (!mat) return null;
                const active = mat.id === selectedMaterialId;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setSelectedMaterialId(mat.id)}
                    aria-pressed={active}
                    className={`flex flex-col items-start rounded-[4px] border p-3 text-left transition-colors ${
                      active
                        ? 'border-[var(--accent-bronze)] bg-[var(--surface-elevated)]'
                        : 'hairline-border hover:bg-[var(--surface-elevated)]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className="h-7 w-7 rounded-[2px] border hairline-border"
                        style={{ backgroundColor: mat.swatchHex }}
                      />
                      {active && (
                        <Check size={14} strokeWidth={1.5} className="text-[var(--accent-bronze)]" />
                      )}
                    </div>
                    <span className="mt-2.5 text-xs font-medium text-[var(--ink-primary)]">
                      {mat.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeMaterial && (
              <div className="mt-4 rounded-[4px] border hairline-border bg-[var(--surface-elevated)] p-5 text-sm">
                <p className="font-medium text-[var(--ink-primary)]">
                  {activeMaterial.name} — <span className="text-[var(--ink-muted)]">{activeMaterial.finish}</span>
                </p>
                <p className="mt-2 leading-relaxed text-[var(--ink-secondary)]">
                  {activeMaterial.tactileNote}
                </p>
                <p className="mt-2 font-mono-tech text-xs text-[var(--ink-muted)]">
                  Origin: {activeMaterial.origin}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Prev / Next Case Study Navigation */}
      <nav
        aria-label="Adjacent commissions"
        className="mt-20 grid grid-cols-1 gap-6 border-t hairline-border pt-10 sm:grid-cols-2"
      >
        <a
          href={`#/projects/${prevProject.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/projects/${prevProject.slug}`);
          }}
          className="group flex flex-col rounded-[4px] border hairline-border p-5 transition-colors hover:bg-[var(--surface-elevated)]"
        >
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)]">
            <ArrowLeft size={13} strokeWidth={1.5} />
            Previous Commission
          </span>
          <span className="mt-2 font-serif-display text-2xl group-hover:text-[var(--accent-bronze)]">
            {prevProject.title}
          </span>
        </a>

        <a
          href={`#/projects/${nextProject.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/projects/${nextProject.slug}`);
          }}
          className="group flex flex-col items-end rounded-[4px] border hairline-border p-5 text-right transition-colors hover:bg-[var(--surface-elevated)]"
        >
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)]">
            Next Commission
            <ArrowRight size={13} strokeWidth={1.5} />
          </span>
          <span className="mt-2 font-serif-display text-2xl group-hover:text-[var(--accent-bronze)]">
            {nextProject.title}
          </span>
        </a>
      </nav>
    </div>
  );
}
